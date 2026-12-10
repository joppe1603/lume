import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

/** Branded social preview: warm paper, kicker, large title, price line. */
export function ogCard(kicker: string, title: string, accent: string) {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: 'linear-gradient(135deg, #faf6ef 0%, #efe4d3 100%)', color: '#2a211a', fontFamily: 'serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, letterSpacing: 8 }}>
        <div style={{ width: 30, height: 30, borderRadius: 30, border: '3px solid #7a5139' }}/>MAUYI
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 24, letterSpacing: 5, textTransform: 'uppercase', color: '#7a5139', fontFamily: 'sans-serif' }}>{kicker}</div>
        <div style={{ fontSize: 78, lineHeight: 1.02, marginTop: 18, maxWidth: 1000 }}>{title}</div>
        <div style={{ fontSize: 78, lineHeight: 1.02, fontStyle: 'italic', color: '#7a5139', maxWidth: 1000 }}>{accent}</div>
      </div>
      <div style={{ display: 'flex', fontSize: 26, fontFamily: 'sans-serif', color: '#5a4d40' }}>Jelly Serum · 30 ml · €52 inclusief bezorging · mauyi.nl</div>
    </div>,
    ogSize,
  )
}
