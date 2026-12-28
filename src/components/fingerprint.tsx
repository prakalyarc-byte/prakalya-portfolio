'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Pause, Play, RotateCcw, RotateCw, MoveUpRight } from 'lucide-react';
import { artUrl, makeFilaments, type Form } from '@/lib/fingerprint';
import { projects, techName } from '@/content/projects';
import { graphNodes, matchingProjects } from '@/lib/graph';
import { useInterest } from './providers';

export function Fingerprint({
  compact = false,
  initialForm = 'fingerprint',
  externalForm,
  onFormChange,
}: {
  compact?: boolean;
  initialForm?: Form;
  externalForm?: Form;
  onFormChange?: (form: Form) => void;
}) {
  const mount = useRef<HTMLDivElement>(null);
  const state = useRef({
    form: initialForm,
    paused: false,
    rotation: 0,
    active: projects.map((p) => p.id) as string[],
  });
  const [form, setForm] = useState<Form>(initialForm);
  const currentForm = externalForm ?? form;
  const selectForm = (value: Form) => {
    setForm(value);
    onFormChange?.(value);
  };
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [ready, setReady] = useState(false);
  const [inspect, setInspect] = useState(false);
  const { interest } = useInterest();
  const active = matchingProjects(interest);
  useEffect(() => {
    state.current.form = currentForm;
    state.current.paused = paused;
    state.current.rotation = rotation;
    state.current.active = active.map((p) => p.id);
    mount.current?.dispatchEvent(new Event('fingerprint-change'));
  }, [currentForm, paused, active, rotation]);

  useEffect(() => {
    const element = mount.current;
    if (!element || new URLSearchParams(location.search).has('static')) return;
    let disposed = false;
    let initializing = false;
    let stop: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const initialize = async () => {
      try {
        const THREE = await import('@/lib/three-runtime');
        if (disposed) return;
        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: window.innerWidth > 700,
          powerPreference: 'low-power',
          preserveDrawingBuffer: true,
        });
        renderer.setPixelRatio(
          Math.min(window.devicePixelRatio, window.innerWidth < 700 ? 1.25 : 1.6),
        );
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.setAttribute('aria-hidden', 'true');
        element.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        camera.position.set(0, 0, 5.7);
        const group = new THREE.Group();
        group.rotation.set(0.2, -0.32, -0.27);
        scene.add(group);
        const filaments = makeFilaments('fingerprint', window.innerWidth < 700 ? 64 : 112);
        const detail = filaments[0].points.length - 1;
        const lines: {
          line: import('three').Line<
            import('three').BufferGeometry,
            import('three').LineBasicMaterial
          >;
          project: string;
        }[] = [];
        for (const [index, f] of filaments.entries()) {
          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute('position', new THREE.Float32BufferAttribute(f.points.flat(), 3));
          const material = new THREE.LineBasicMaterial({
            color: index % 5 === 0 ? '#7092e5' : '#315cea',
            transparent: true,
            opacity: 0.55,
          });
          const line = new THREE.Line(geometry, material);
          group.add(line);
          lines.push({ line, project: f.project });
          if (index % 12 === 11) await new Promise<void>((resolve) => setTimeout(resolve, 0));
          if (disposed) {
            lines.forEach(({ line }) => {
              line.geometry.dispose();
              line.material.dispose();
            });
            renderer.dispose();
            renderer.domElement.remove();
            return;
          }
        }
        const forms = new Map<Form, ReturnType<typeof makeFilaments>>([['fingerprint', filaments]]);
        let target = filaments;
        let lastForm: Form = 'fingerprint';
        let frame = 0;
        let inView = true;
        let dragging = false;
        let lastX = 0;
        let lastY = 0;
        let yaw = -0.32;
        let pitch = 0.2;
        let lastTime = 0;
        let lastDraw = 0;
        let morphFrames = 0;
        let scheduleDraw = () => {};
        const reduced = matchMedia('(prefers-reduced-motion: reduce)');
        const resize = () => {
          const { width, height } = element.getBoundingClientRect();
          renderer.setSize(width, height);
          camera.aspect = width / Math.max(height, 1);
          camera.updateProjectionMatrix();
          scheduleDraw();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(element);
        resize();
        const draw = (time: number) => {
          frame = 0;
          if (disposed || !inView || document.hidden) return;
          if (time - lastDraw < 33) {
            frame = requestAnimationFrame(draw);
            return;
          }
          lastDraw = time;
          const dt = Math.min((time - lastTime) / 1000, 0.05);
          lastTime = time;
          if (lastForm !== state.current.form) {
            lastForm = state.current.form;
            if (!forms.has(lastForm)) forms.set(lastForm, makeFilaments(lastForm, detail));
            target = forms.get(lastForm)!;
            morphFrames = reduced.matches ? 1 : 100;
          }
          lines.forEach(({ line, project }, index) => {
            const attr = line.geometry.attributes.position;
            const array = attr.array as Float32Array;
            const points = target[index].points;
            if (morphFrames > 0)
              for (let j = 0; j < points.length; j++)
                for (let k = 0; k < 3; k++) {
                  const at = j * 3 + k;
                  array[at] += (points[j][k] - array[at]) * (reduced.matches ? 1 : 0.07);
                }
            if (morphFrames > 0) attr.needsUpdate = true;
            const selected = state.current.form === 'fingerprint' || state.current.form === project;
            line.material.opacity =
              selected && state.current.active.includes(project) ? 0.62 : 0.09;
          });
          if (morphFrames > 0) morphFrames--;
          if (!state.current.paused && !reduced.matches && !dragging) yaw += dt * 0.065;
          group.rotation.y += (yaw + state.current.rotation - group.rotation.y) * 0.08;
          group.rotation.x += (pitch - group.rotation.x) * 0.08;
          renderer.render(scene, camera);
          // Low-power cadence, with no work scheduled when offscreen or hidden.
          if (morphFrames > 0 || dragging || (!state.current.paused && !reduced.matches))
            frame = requestAnimationFrame(draw);
        };
        const start = () => {
          if (!frame && inView && !document.hidden) {
            lastTime = performance.now();
            frame = requestAnimationFrame(draw);
          }
        };
        const repaint = () => {
          morphFrames = Math.max(morphFrames, reduced.matches ? 1 : 30);
          start();
        };
        scheduleDraw = repaint;
        element.addEventListener('fingerprint-change', repaint);
        reduced.addEventListener('change', repaint);
        const visibility = () => {
          if (document.hidden) {
            cancelAnimationFrame(frame);
            frame = 0;
          } else start();
        };
        const intersection = new IntersectionObserver((entries) => {
          inView = entries[0].isIntersecting;
          if (inView) start();
          else {
            cancelAnimationFrame(frame);
            frame = 0;
          }
        });
        intersection.observe(element);
        const down = (event: PointerEvent) => {
          dragging = true;
          lastX = event.clientX;
          lastY = event.clientY;
          element.setPointerCapture(event.pointerId);
          start();
        };
        const move = (event: PointerEvent) => {
          if (dragging) {
            yaw += (event.clientX - lastX) * 0.006;
            pitch += (event.clientY - lastY) * 0.004;
            lastX = event.clientX;
            lastY = event.clientY;
            start();
          }
        };
        const up = () => {
          dragging = false;
        };
        element.addEventListener('pointerdown', down);
        element.addEventListener('pointermove', move);
        element.addEventListener('pointerup', up);
        element.addEventListener('pointercancel', up);
        document.addEventListener('visibilitychange', visibility);
        const lost = (event: Event) => {
          event.preventDefault();
          cancelAnimationFrame(frame);
          frame = 0;
          inView = false;
          setReady(false);
        };
        renderer.domElement.addEventListener('webglcontextlost', lost);
        setReady(true);
        start();
        stop = () => {
          cancelAnimationFrame(frame);
          observer.disconnect();
          intersection.disconnect();
          element.removeEventListener('fingerprint-change', repaint);
          reduced.removeEventListener('change', repaint);
          element.removeEventListener('pointerdown', down);
          element.removeEventListener('pointermove', move);
          element.removeEventListener('pointerup', up);
          element.removeEventListener('pointercancel', up);
          document.removeEventListener('visibilitychange', visibility);
          renderer.domElement.removeEventListener('webglcontextlost', lost);
          lines.forEach(({ line }) => {
            line.geometry.dispose();
            line.material.dispose();
          });
          renderer.dispose();
          renderer.domElement.remove();
          forms.clear();
        };
      } catch {
        /* The server-rendered SVG remains available. */
      }
    };
    const begin = () => {
      if (initializing || disposed) return;
      initializing = true;
      initializationObserver.disconnect();
      timer = setTimeout(initialize, window.innerWidth < 700 ? 0 : 700);
    };
    const initializationObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && window.innerWidth >= 700) begin();
      },
      { rootMargin: '150px' },
    );
    initializationObserver.observe(element);
    element.addEventListener('fingerprint-enable', begin);
    return () => {
      disposed = true;
      clearTimeout(timer);
      initializationObserver.disconnect();
      element.removeEventListener('fingerprint-enable', begin);
      stop?.();
    };
  }, []);

  const selected = projects.find((p) => p.id === currentForm);
  return (
    <div
      className={`fingerprint ${compact ? 'fingerprint-compact' : ''}`}
      data-form={currentForm}
      data-renderer={ready ? 'webgl' : 'svg'}
    >
      <div
        className="fingerprint-art"
        role="img"
        aria-label={`Engineering fingerprint: ${graphNodes.length} verified project and technology nodes. ${selected ? `Focused on ${selected.name}.` : 'Four project bundles joined through shared technologies.'}`}
      >
        <Image
          src={artUrl(currentForm)}
          width={600}
          height={600}
          unoptimized
          priority={!compact}
          alt=""
          className={`fingerprint-fallback ${ready ? 'is-ready' : ''}`}
          style={{ transform: `rotate(${(rotation * 180) / Math.PI - 16}deg)` }}
          aria-hidden="true"
        />
        <div className="fingerprint-canvas" ref={mount} />
        <span className="art-coordinate art-coordinate-a">
          FIG. 01
          <br />
          THE ENGINEERING FINGERPRINT
        </span>
        <span className="art-coordinate art-coordinate-b">
          <span className="status-dot" /> GRAPH-DERIVED / DETERMINISTIC
        </span>
        <span className="art-cross art-cross-a">+</span>
        <span className="art-cross art-cross-b">+</span>
      </div>
      <div className="fingerprint-toolbar">
        <button onClick={() => setInspect(!inspect)} aria-expanded={inspect}>
          <MoveUpRight size={13} />
          {inspect ? 'Close inspector' : 'Explore the fingerprint'}
        </button>
        <div>
          {!ready && (
            <button
              className="fingerprint-enable"
              aria-label="Enable 3D fingerprint"
              onClick={() => mount.current?.dispatchEvent(new Event('fingerprint-enable'))}
            >
              3D
            </button>
          )}
          <button
            onClick={() => setRotation((value) => value + Math.PI / 8)}
            aria-label="Rotate fingerprint view"
          >
            <RotateCw size={13} />
          </button>
          <button
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play fingerprint motion' : 'Pause fingerprint motion'}
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
          <button
            onClick={() => {
              selectForm('fingerprint');
              setPaused(false);
              setRotation(0);
            }}
            aria-label="Reset fingerprint"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
      {inspect && (
        <div className="fingerprint-inspector">
          <p className="eyebrow">FOUR PROJECTS. A SHARED ENGINEERING DNA.</p>
          <div className="filter-chips">
            <button
              className={currentForm === 'fingerprint' ? 'active' : ''}
              onClick={() => selectForm('fingerprint')}
            >
              Complete view
            </button>
            {projects.map((p) => (
              <button
                key={p.id}
                className={currentForm === p.id ? 'active' : ''}
                onClick={() => selectForm(p.id)}
              >
                {p.name}
              </button>
            ))}
          </div>
          {selected ? (
            <>
              <p>{selected.summary}</p>
              <p className="muted">
                {Object.keys(selected.technologies).map(techName).join(' · ')}
              </p>
              <Link className="text-link" href={`/work/${selected.id}`}>
                Explore the case study <ArrowUpRight size={15} />
              </Link>
            </>
          ) : (
            <p>
              Each bundle is a project. Each ridge is an evidenced technology relationship. Shared
              technologies connect the work. Structure describes relationships, not proficiency.
            </p>
          )}
          <Link href="/connections" className="text-link">
            See every connection and its source <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}
