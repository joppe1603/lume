import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

export async function ogCard(kicker: string, title: string, accent: string) {
  const [type, image] = await Promise.all([
    readFile(path.join(process.cwd(), 'lib/og/instrument-serif.ttf')),
    readFile(path.join(process.cwd(), 'public/editorial-texture.jpg')),
  ])
  const label = [title, accent].filter(Boolean).join(' ')
  const size = label.length > 56 ? 63 : label.length > 39 ? 73 : label.length > 22 ? 83 : 108
  return new ImageResponse(
    <div style={{ display: 'flex', background: '#edf5f8', color: '#122831', height: '100%', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '46px 54px',
          width: 650,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            fontSize: 37,
            letterSpacing: 8,
            fontFamily: 'Instrument',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 32,
              background: '#c9a96e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
            }}
          >
            <div style={{ width: 23, height: 23, borderRadius: 23, background: '#edf5f8' }} />
          </div>
          MAUYI
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, color: '#4a606a', fontFamily: 'sans-serif', marginBottom: 15 }}>
            {kicker}
          </div>
          <div
            style={{ fontFamily: 'Instrument', fontSize: size, lineHeight: 1.04, letterSpacing: '-0.02em' }}
          >
            {label}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, fontFamily: 'sans-serif', color: '#4a606a' }}>
          mauyi.nl
        </div>
      </div>
      <img
        src={'data:image/jpeg;base64,' + image.toString('base64')}
        width="550"
        height="630"
        style={{ objectFit: 'cover' }}
        alt=""
      />
    </div>,
    { ...ogSize, fonts: [{ name: 'Instrument', data: type, weight: 400, style: 'normal' }] },
  )
}
