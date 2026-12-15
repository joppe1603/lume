import { NextRequest, NextResponse } from 'next/server'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://www.mauyi.nl'

function taskMessage(task: string, count: number): string {
  if (task === 'tracking')
    return count > 0 ? `${count} track & trace-e-mail(s) verstuurd.` : 'Geen nieuwe tracking codes.'
  if (task === 'lowstock')
    return count > 0 ? `${count} product(en) onder drempel — melding verstuurd.` : 'Voorraad is op peil.'
  return 'Klaar.'
}

export async function POST(req: NextRequest) {
  const password = req.headers.get('x-admin-password')
  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { task } = (await req.json()) as { task: string }

  if (!['tracking', 'lowstock'].includes(task)) {
    return NextResponse.json({ error: 'De eerdere campagnes voor Reset zijn afgesloten.' }, { status: 410 })
  }

  // All other tasks proxy through the cron with ?task= filter
  const url = new URL('/api/cron/daily-tasks', BASE_URL)
  url.searchParams.set('task', task)

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` },
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Cron fout.' }, { status: 500 })
  }

  const data = await res.json()
  const countKey = task === 'lowstock' ? 'lowStock' : task
  const count: number = data[countKey] ?? 0

  return NextResponse.json({ message: taskMessage(task, count) })
}
