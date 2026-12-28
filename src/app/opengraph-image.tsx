import { ImageResponse } from 'next/og';
import { fingerprintPaths } from '@/lib/fingerprint';
export const alt = 'Prakalya K R — Always curious. Always creating. The Digital Mind.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraph() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#f5f2e9',
        color: '#17191c',
        display: 'flex',
        padding: '60px 70px',
        position: 'relative',
        fontFamily: 'serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: '60%', zIndex: 2 }}>
        <div style={{ fontSize: 22, fontFamily: 'sans-serif', fontWeight: 700, letterSpacing: -1 }}>
          prakalya.
        </div>
        <div style={{ fontSize: 12, fontFamily: 'monospace', marginTop: 70 }}>
          THE DIGITAL MIND / PRAKALYA K R
        </div>
        <div
          style={{
            fontSize: 82,
            letterSpacing: -5,
            lineHeight: 1.05,
            marginTop: 28,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <span>Always curious.</span>
          <span style={{ color: '#315cea', fontStyle: 'italic' }}>Always creating.</span>
        </div>
        <div style={{ fontSize: 17, fontFamily: 'sans-serif', marginTop: 32 }}>
          Intelligence. Security. Software.
        </div>
        <div style={{ fontSize: 12, fontFamily: 'monospace', marginTop: 50 }}>
          SASTRA UNIVERSITY / CLASS OF 2027 / PRAKALYA.DEV
        </div>
      </div>
      <svg
        width="570"
        height="570"
        viewBox="0 0 600 600"
        style={{ position: 'absolute', right: -35, top: 35, transform: 'rotate(-15deg)' }}
      >
        {fingerprintPaths()
          .filter((_, i) => i % 2 === 0)
          .map((p, i) => (
            <path key={i} d={p.d} fill="none" stroke="#315cea" strokeWidth="1" opacity=".5" />
          ))}
      </svg>
    </div>,
    size,
  );
}
