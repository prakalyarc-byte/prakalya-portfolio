import { fingerprintPaths } from '@/lib/fingerprint';
import type { Project } from '@/lib/types';
export function SocialArt({ project }: { project?: Project }) {
  const accent = project?.accent ?? '#5451ce';
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#f5f2ed',
        color: '#17191c',
        display: 'flex',
        padding: 60,
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', width: 650 }}>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: 2, color: accent }}>
          PRAKALYA.DEV / THE DIGITAL MIND
        </div>
        <div
          style={{
            fontSize: project ? 28 : 86,
            fontWeight: 700,
            letterSpacing: -4,
            marginTop: project ? 40 : 55,
          }}
        >
          Prakalya K R.
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: project ? 64 : 38,
            lineHeight: 1.15,
            fontWeight: 600,
            letterSpacing: -2,
            marginTop: 20,
          }}
        >
          {project ? (
            <span style={{ color: accent }}>{project.name}</span>
          ) : (
            <>
              <span>Engineering intelligent,</span>
              <span style={{ color: accent }}>secure systems.</span>
            </>
          )}
        </div>
        <div style={{ fontSize: 20, lineHeight: 1.6, marginTop: 30, maxWidth: 590 }}>
          {project ? project.summary : 'Software engineering · AI & ML · Cybersecurity'}
        </div>
        {project && (
          <div style={{ fontSize: 15, lineHeight: 1.6, marginTop: 24, color: '#555b63' }}>
            {project.id === 'aarta'
              ? 'Educational simulated research · no operational assessment'
              : project.id === 'pcos-detection'
                ? 'Academic evaluation · no clinical validation'
                : project.id === 'eco-loop-building-agents'
                  ? 'Recorded simulation · comfort trade-off disclosed'
                  : 'Source-backed full-stack architecture'}
          </div>
        )}
        <div style={{ fontSize: 15, color: '#555b63', marginTop: 'auto' }}>
          SOURCE-BACKED ENGINEERING / SASTRA / CLASS OF 2027
        </div>
      </div>
      <svg
        width="490"
        height="530"
        viewBox="0 0 600 600"
        style={{ position: 'absolute', right: 25, top: 50 }}
      >
        {fingerprintPaths(project?.id ?? 'fingerprint')
          .filter((_, i) => i % 2 === 0)
          .map((p, i) => (
            <path
              key={i}
              d={p.d}
              fill="none"
              stroke={accent}
              strokeWidth="1.1"
              opacity={project && p.project !== project.id ? '.08' : '.65'}
            />
          ))}
      </svg>
    </div>
  );
}
