import { projects, sourceUrl } from '@/content/projects';
import { ecoWalkthrough } from '@/content/walkthrough';

export function ProjectWalkthrough({ project }: { project: string }) {
  if (project !== 'eco-loop-building-agents') return null;
  const p = projects[0];
  return (
    <section className="project-walkthrough" aria-labelledby="walkthrough-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">RECORDED APPLICATION WALKTHROUGH / 53 SECONDS</span>
          <h2 id="walkthrough-title">
            A closer look
            <br />
            <em>at the control loop.</em>
          </h2>
        </div>
      </div>
      <p id="walkthrough-context" className="walkthrough-context">
        Genuine source recording, cropped above the original caption strip and recaptioned against
        the reviewed evidence. This is a silent, recorded simulation. The stored run predates
        current provider defaults; its comfort-budget flag is false.{' '}
        <a
          className="source-link"
          href={sourceUrl(p, 'web/demo-run.json')}
          target="_blank"
          rel="noreferrer"
        >
          Exact recorded results ↗
        </a>
      </p>
      <video
        controls
        playsInline
        preload="none"
        poster="/media/eco-loop-walkthrough.webp"
        aria-label="Eco-Loop recorded application walkthrough"
        aria-describedby="walkthrough-context"
      >
        <source src="/media/eco-loop-walkthrough.webm" type='video/webm; codecs="vp9"' />
        <source src="/media/eco-loop-walkthrough.mp4" type="video/mp4" />
        <track
          kind="captions"
          src="/media/eco-loop-walkthrough.vtt"
          srcLang="en"
          label="English descriptive captions"
          default
        />
        Your browser cannot play this recording. Read the transcript below.
      </video>
      <details>
        <summary>Read the descriptive transcript</summary>
        {ecoWalkthrough.map((line) => (
          <p className="transcript-line" key={line.time}>
            <time>{line.time}</time>
            <span>{line.text}</span>
          </p>
        ))}
        <a className="text-link" href={p.demoVideo} target="_blank" rel="noreferrer">
          Original source recording · Google Drive ↗
        </a>
      </details>
    </section>
  );
}
