import { ImageResponse } from 'next/og'

export const alt = 'Saheel Sarker · Full-stack developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #fafaf7 0%, #e8effd 60%, #d4e2fc 100%)',
          color: '#151a23',
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700 }}>Saheel Sarker</div>
        <div style={{ fontSize: 40, marginTop: 16, color: '#1d4ed8' }}>Full-stack developer</div>
        <div style={{ fontSize: 30, marginTop: 28, color: '#4a5160', maxWidth: 950 }}>
          React · React Native · Node.js · Laravel · PostgreSQL · AWS. MCS student at Queen&apos;s researching the
          quality of AI-generated code.
        </div>
      </div>
    ),
    size,
  )
}
