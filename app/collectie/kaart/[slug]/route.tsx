import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { bySlug, departments, previews } from '@/lib/collectie'
import sharp from 'sharp'
import { studioViews } from '@/lib/collectie/atelier'
import { designFile } from '@/lib/collectie/beeld'
import { detailLabel } from '@/lib/collectie/advies'

export const dynamicParams = false
export function generateStaticParams() {
  return previews.map((p) => ({ slug: p.slug }))
}

// Pre-render these cards so messaging apps always see the same page-specific image.
export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  const { slug } = await params
  const p = bySlug.get(slug)
  if (!p || !previews.includes(p)) return new Response(null, { status: 404 })
  const printed = p.options.flatMap(o => o.incomplete ? [] : studioViews(designFile(p, o.id), p.name))[0]
  if (printed && /^(frisse-oogpatches|hydrogel-oogpatches|oogpatches-cafeine-vitamine-c|lipmasker-hyaluronzuur)$/.test(slug))
    return Response.redirect('https://mauyi.nl' + printed.src, 302)
  const [font, photo] = await Promise.all([
    readFile(path.join(process.cwd(), 'lib/og/instrument-serif.ttf')),
    sharp(path.join(process.cwd(), 'public', designFile(p)))
      .resize(518, 630)
      .jpeg({ quality: 91 })
      .toBuffer(),
  ])
  const group = departments.find((g) => g.slug === p.group)!
  const size = p.name.length > 32 ? 61 : p.name.length > 21 ? 72 : 86
  return new ImageResponse(
    <div style={{ display: 'flex', width: 1200, height: 630, background: '#f7f6f1', color: '#122831' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 50px',
          width: 682,
        }}
      >
        <div style={{ fontFamily: 'Instrument', fontSize: 43, letterSpacing: 10 }}>MAUYI</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 23, color: '#46616b', marginBottom: 15 }}>{group.title}</div>
          <div style={{ fontFamily: 'Instrument', fontSize: size, letterSpacing: -1.1, lineHeight: 1.04 }}>
            {p.name}
          </div>
        </div>
        <div style={{ fontSize: 24, color: '#40575f' }}>
          {[detailLabel(p), 'Ontwerpvoorbeeld'].filter(Boolean).join('   ·   ')}
        </div>
      </div>
      <div style={{ display: 'flex', width: 518, height: 630, overflow: 'hidden', position: 'relative' }}>
        <img alt="" src={'data:image/jpeg;base64,' + photo.toString('base64')} width={518} height={630} />
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Instrument', data: font, weight: 400, style: 'normal' }] },
  )
}
