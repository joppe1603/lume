import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { Resend } from 'resend'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.mauyi.nl'

function db() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}

async function getMyParcelBarcode(shipmentId: string): Promise<string | null> {
  try {
    const res = await fetch(`https://api.myparcel.nl/shipments/${shipmentId}`, {
      headers: {
        Authorization: `basic ${Buffer.from(process.env.MYPARCEL_API_KEY!).toString('base64')}`,
        Accept: 'application/json',
      },
    })
    if (!res.ok) return null
    const data = await res.json()
    return data?.data?.shipments?.[0]?.barcode ?? null
  } catch {
    return null
  }
}

export async function GET(req: NextRequest) {
  if (!process.env.CRON_SECRET || req.headers.get('Authorization') !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const taskFilter = req.nextUrl.searchParams.get('task') // null = run all
  const shouldRun = (t: string) => !taskFilter || taskFilter === t

  const supabase = db()
  const resend = new Resend(process.env.RESEND_API_KEY!)
  const results = { tips: 0, tracking: 0, reviews: 0, winback: 0, lowStock: 0 }

  // Legacy orders can still need fulfilment. Marketing for the previous range
  // is retired. Jelly reminder requests live exclusively in WooCommerce.
  if (taskFilter && !['tracking', 'lowstock'].includes(taskFilter)) {
    return NextResponse.json({ error: 'Deze eerdere campagne is afgesloten.' }, { status: 410 })
  }

  // ── 1. Tracking emails ─────────────────────────────────────────────────
  if (shouldRun('tracking')) {
    const { data: toShip } = await supabase
      .from('orders')
      .select('id, email, name, myparcel_shipment_id, address')
      .eq('status', 'paid')
      .eq('tracking_email_sent', false)
      .not('myparcel_shipment_id', 'is', null)

    for (const order of toShip ?? []) {
      const barcode = await getMyParcelBarcode(order.myparcel_shipment_id)
      if (!barcode) continue

      await supabase
        .from('orders')
        .update({ tracking_code: barcode, tracking_email_sent: true })
        .eq('id', order.id)

      const trackingUrl = `https://track.postnl.nl/trace/${barcode}`
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: order.email,
        subject: 'Je MAUYI bestelling is onderweg',
        html: `
        <!DOCTYPE html><html lang="nl"><head><meta charset="UTF-8"></head>
        <body style="margin:0;padding:0;background:#FAF8F5;font-family:-apple-system,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#FAF8F5;padding:40px 20px;">
            <tr><td align="center">
              <table width="560" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;border:1px solid #E8E4DF;">
                <tr><td style="background:#0F0E0C;padding:32px 40px;text-align:center;">
                  <p style="margin:0;font-size:26px;font-weight:600;letter-spacing:0.1em;color:#FAF8F5;font-family:Georgia,serif;">MAUYI</p>
                  <p style="margin:8px 0 0;font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#C9A96E;">Je pakket is onderweg</p>
                </td></tr>
                <tr><td style="padding:40px;">
                  <p style="margin:0 0 8px;font-size:22px;font-weight:600;color:#1A1A1A;font-family:Georgia,serif;">Op weg naar jou, ${order.name.split(' ')[0]}.</p>
                  <p style="margin:0 0 32px;font-size:14px;color:#9A9590;line-height:1.6;">Je bestelling is verzonden via PostNL. Trackingcode: <strong>${barcode}</strong></p>
                  <a href="${trackingUrl}" style="display:inline-block;background:#C9A96E;color:#fff;padding:14px 28px;border-radius:12px;text-decoration:none;font-weight:600;font-size:14px;">
                    Volg je pakket →
                  </a>
                  <p style="margin:32px 0 0;font-size:12px;color:#9A9590;">
                    ${order.address?.street} ${order.address?.houseNumber}, ${order.address?.zipCode} ${order.address?.city}
                  </p>
                </td></tr>
                <tr><td style="background:#FAF8F5;padding:24px 40px;text-align:center;border-top:1px solid #E8E4DF;">
                  <p style="margin:0;font-size:11px;color:#9A9590;">MAUYI Skincare · mauyi.nl</p>
                </td></tr>
              </table>
            </td></tr>
          </table>
        </body></html>
      `,
      })
      results.tracking++
    }
  } // end shouldRun('tracking')

  // ── 4. Lage voorraad check ─────────────────────────────────────────────
  if (shouldRun('lowstock')) {
    const { data: inventory } = await supabase
      .from('inventory')
      .select('product_slug, name, quantity, low_stock_threshold')

    const lowStock = (inventory ?? []).filter((i) => i.quantity <= i.low_stock_threshold)

    if (lowStock.length > 0) {
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: process.env.RESEND_FROM_EMAIL!,
        subject: `⚠️ Lage voorraad — ${lowStock.length} product(en)`,
        html: `
        <div style="font-family:sans-serif;padding:32px;background:#FAF8F5;">
          <h2 style="color:#1A1A1A;">Lage voorraad melding</h2>
          <table style="border-collapse:collapse;width:100%;max-width:500px;">
            <tr style="background:#E8E4DF;">
              <th style="padding:8px 12px;text-align:left;font-size:12px;">Product</th>
              <th style="padding:8px 12px;text-align:left;font-size:12px;">Voorraad</th>
              <th style="padding:8px 12px;text-align:left;font-size:12px;">Drempel</th>
            </tr>
            ${lowStock
              .map(
                (i) => `
              <tr style="border-bottom:1px solid #E8E4DF;">
                <td style="padding:8px 12px;font-size:13px;">${i.name}</td>
                <td style="padding:8px 12px;font-size:13px;color:${i.quantity === 0 ? '#dc2626' : '#d97706'};font-weight:600;">${i.quantity}</td>
                <td style="padding:8px 12px;font-size:13px;color:#9A9590;">${i.low_stock_threshold}</td>
              </tr>
            `,
              )
              .join('')}
          </table>
          <p style="margin-top:24px;font-size:12px;color:#9A9590;">
            Ga naar <a href="${BASE_URL}/admin/inventory?key=${process.env.ADMIN_KEY}">admin/inventory</a> om de voorraad bij te werken.
          </p>
        </div>
      `,
      })
      results.lowStock = lowStock.length
    }
  } // end shouldRun('lowstock')

  return NextResponse.json({ ok: true, ...results })
}
