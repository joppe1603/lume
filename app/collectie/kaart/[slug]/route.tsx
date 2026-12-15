import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { bySlug, departments, previews } from '@/lib/collectie'
import { editorialImage, detailLabel } from '@/lib/collectie/advies'

export const dynamicParams = false
export function generateStaticParams() {
  return previews.map((p) => ({ slug: p.slug }))
}

// Pre-render these cards so messaging apps always see the same page-specific image.
export async function GET(_request: Request, { params }: { params: { slug: string } }) {
  const { slug } = await params
  const p = bySlug.get(slug)
  if (!p || !previews.includes(p)) return new Response(null, { status: 404 })
  const [font, photo] = await Promise.all(
    ['instrument-serif.ttf', 'ritueel.jpg'].map((file) => readFile(path.join(process.cwd(), 'lib/og', file))),
  )
  const index = editorialImage(p)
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
        <img
          alt=""
          src={'data:image/jpeg;base64,' + photo.toString('base64')}
          width={1920}
          height={1920}
          style={{
            position: 'absolute',
            top: -5 - Math.floor(index / 3) * 640,
            left: -61 - (index % 3) * 640,
          }}
        />
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Instrument', data: font, weight: 400, style: 'normal' }] },
  )
}
