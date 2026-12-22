import { ImageResponse } from 'next/og';
import { profile } from '@/lib/data';

export const alt = 'Amal Krishna A S — Full-Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#050505',
          color: '#f2f0eb',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 20,
            letterSpacing: '0.2em',
            color: '#a8a8a8',
            textTransform: 'uppercase',
          }}
        >
          <span>{profile.eyebrow}</span>
          <span style={{ color: '#e10600' }}>{profile.badge}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 180, fontWeight: 900, lineHeight: 0.86, display: 'flex' }}>
            <span>{profile.name}</span>
            <span style={{ color: '#e10600' }}>.</span>
          </div>
          <div style={{ display: 'flex', fontSize: 40, color: '#a8a8a8', marginTop: 24 }}>
            {`${profile.fullName} — ${profile.role}`}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 20, color: '#a8a8a8', letterSpacing: '0.1em' }}>
          {`${profile.location} · ${profile.college}`}
        </div>
      </div>
    ),
    { ...size }
  );
}
