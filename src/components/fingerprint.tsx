'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Pause, Play, RotateCcw, RotateCw, MoveUpRight } from 'lucide-react';
import { artUrl, makeFilaments, type Form } from '@/lib/fingerprint';
import { projects, techName, technologies } from '@/content/projects';
import { matchingProjects } from '@/lib/graph';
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
    technology: '',
    resetKey: 0,
  });
  const [form, setForm] = useState<Form>(initialForm);
  const currentForm = externalForm ?? form;
  const selectForm = (value: Form) => {
    setForm(value);
    setTechnology('');
    onFormChange?.(value);
  };
  const [paused, setPaused] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [resetKey, setResetKey] = useState(0);
  const [ready, setReady] = useState(false);
  const [inspect, setInspect] = useState(false);
  const [technology, setTechnology] = useState('');
  const [hovered, setHovered] = useState('');
  const tooltipId = useId();
  const onFormChangeRef = useRef(onFormChange);
  useEffect(() => {
    onFormChangeRef.current = onFormChange;
  }, [onFormChange]);
  const { interest } = useInterest();
  const active = matchingProjects(interest);
  useEffect(() => {
    state.current.form = currentForm;
    state.current.paused = paused;
    state.current.rotation = rotation;
    state.current.active = active.map((p) => p.id);
    state.current.technology = technology;
    state.current.resetKey = resetKey;
    mount.current?.dispatchEvent(new Event('fingerprint-change'));
  }, [currentForm, paused, active, rotation, technology, resetKey]);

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
        const smallDevice = window.innerWidth < 700 || matchMedia('(pointer: coarse)').matches;
        const renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: !smallDevice,
          powerPreference: 'low-power',
          preserveDrawingBuffer: true,
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, smallDevice ? 1.25 : 1.6));
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.setAttribute('aria-hidden', 'true');
        element.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
        camera.position.set(0, 0, 5.7);
        const group = new THREE.Group();
        group.rotation.set(0.2, -0.32, -0.27);
        scene.add(group);
        const filaments = makeFilaments('fingerprint', smallDevice ? 64 : 112);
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
        const beaconGeometry = new THREE.BufferGeometry();
        const beaconPositions = new Float32Array(projects.length * 3);
        beaconGeometry.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(beaconPositions, 3),
        );
        const beaconMaterial = new THREE.PointsMaterial({
          color: '#a9b3ff',
          size: 0.075,
          transparent: true,
          opacity: 0.9,
        });
        const beacons = new THREE.Points(beaconGeometry, beaconMaterial);
        group.add(beacons);
        const flowGeometry = new THREE.BufferGeometry();
        const flowPositions = new Float32Array(24 * 3);
        flowGeometry.setAttribute('position', new THREE.Float32BufferAttribute(flowPositions, 3));
        const flowMaterial = new THREE.PointsMaterial({
          size: 0.025,
          transparent: true,
          opacity: 0.8,
          depthWrite: false,
          color: '#6660dc',
        });
        const flow = new THREE.Points(flowGeometry, flowMaterial);
        group.add(flow);
        const projected = new THREE.Vector3();
        const liftColor = lines[0].line.material.color.clone().set('#ffffff');
        const assemblyStart = performance.now();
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
        let yawVelocity = 0,
          pitchVelocity = 0;
        let hoverX = 0,
          hoverY = 0,
          interactionFrames = 0;
        let lastTime = 0;
        let flowTime = 0;
        let lastDraw = 0;
        let morphFrames = 0;
        let lastReset = state.current.resetKey;
        let lastAppearance = '';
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
          if (lastReset !== state.current.resetKey) {
            lastReset = state.current.resetKey;
            yaw = -0.32;
            pitch = 0.2;
            yawVelocity = 0;
            pitchVelocity = 0;
            hoverX = 0;
            hoverY = 0;
            group.rotation.set(0.2, -0.32, -0.27);
          }
          if (lastForm !== state.current.form) {
            lastForm = state.current.form;
            if (!forms.has(lastForm)) forms.set(lastForm, makeFilaments(lastForm, detail));
            target = forms.get(lastForm)!;
            morphFrames = reduced.matches || state.current.paused ? 1 : 48;
          }
          const assembly =
            reduced.matches || state.current.paused
              ? 1
              : Math.min(1, (time - assemblyStart) / 2600);
          element.dataset.assembly = assembly < 1 ? 'forming' : 'settled';
          const darkTheme = document.documentElement.dataset.theme === 'dark';
          const appearance = `${state.current.form}:${state.current.technology}:${state.current.active.join(',')}:${darkTheme}`;
          const appearanceChanged = appearance !== lastAppearance;
          lastAppearance = appearance;
          if (appearanceChanged) {
            flowMaterial.color.set(
              projects.find((p) => p.id === state.current.form)?.accent ?? '#6660dc',
            );
            if (darkTheme) flowMaterial.color.lerp(liftColor, 0.35);
          }
          lines.forEach(({ line, project }, index) => {
            const attr = line.geometry.attributes.position;
            const array = attr.array as Float32Array;
            const points = target[index].points;
            if (assembly < 1) {
              const projectIndex = projects.findIndex((p) => p.id === project);
              const phase = Math.max(0, Math.min(1, (assembly - projectIndex * 0.055) / 0.78));
              const settle = phase * phase * (3 - 2 * phase);
              const separation = (1 - settle) * 0.7;
              for (let j = 0; j < points.length; j++) {
                array[j * 3] = points[j][0] + Math.cos((projectIndex * Math.PI) / 2) * separation;
                array[j * 3 + 1] =
                  points[j][1] * (0.6 + settle * 0.4) +
                  Math.sin((projectIndex * Math.PI) / 2) * separation;
                array[j * 3 + 2] = points[j][2] + Math.sin(index * 0.37) * (1 - settle) * 0.65;
              }
              attr.needsUpdate = true;
            } else if (morphFrames > 0)
              for (let j = 0; j < points.length; j++)
                for (let k = 0; k < 3; k++) {
                  const at = j * 3 + k;
                  array[at] +=
                    (points[j][k] - array[at]) *
                    (reduced.matches || state.current.paused ? 1 : 0.12);
                }
            if (morphFrames > 0) attr.needsUpdate = true;
            line.geometry.setDrawRange(
              0,
              Math.max(
                0,
                Math.round(
                  points.length *
                    Math.min(1, Math.max(0, assembly * 1.2 - (index / lines.length) * 0.2)),
                ),
              ),
            );
            if (!appearanceChanged) return;
            const selected =
              (state.current.form === 'fingerprint' || state.current.form === project) &&
              (!state.current.technology || target[index].technology === state.current.technology);
            line.material.opacity =
              selected && state.current.active.includes(project) ? 0.72 : 0.055;
            line.material.color.set(
              state.current.form === 'fingerprint'
                ? index % 7 === 0
                  ? projects.find((p) => p.id === project)!.accent
                  : '#6660dc'
                : (projects.find((p) => p.id === state.current.form)?.accent ?? '#6660dc'),
            );
            if (darkTheme) line.material.color.lerp(liftColor, 0.35);
          });
          projects.forEach((project, index) => {
            const filament = target.find((f) => f.project === project.id)!;
            const point = filament.points[Math.floor(detail * 0.3)];
            for (let k = 0; k < 3; k++)
              beaconPositions[index * 3 + k] += (point[k] - beaconPositions[index * 3 + k]) * 0.12;
          });
          beaconGeometry.attributes.position.needsUpdate = true;
          beaconMaterial.opacity = assembly * 0.9;
          if (!state.current.paused && !reduced.matches) flowTime += dt;
          flow.visible = state.current.form !== 'fingerprint' && assembly >= 1;
          if (flow.visible) {
            const paths = lines
              .filter((f) => f.project === state.current.form)
              .map((f) => f.line.geometry.attributes.position.array);
            if (paths.length)
              for (let i = 0; i < 24; i++) {
                const position =
                  ((flowTime / 14 + i / 24) % 1) * (paths[i % paths.length].length / 3 - 1);
                const first = Math.floor(position),
                  second = Math.min(first + 1, paths[i % paths.length].length / 3 - 1),
                  mix = position - first;
                const points = paths[i % paths.length];
                for (let k = 0; k < 3; k++)
                  flowPositions[i * 3 + k] =
                    points[first * 3 + k] * (1 - mix) + points[second * 3 + k] * mix;
              }
            flowGeometry.attributes.position.needsUpdate = true;
          }
          if (morphFrames > 0) morphFrames--;
          if (!state.current.paused && !reduced.matches && !dragging) yaw += dt * 0.065;
          if (reduced.matches) {
            group.rotation.y = yaw + state.current.rotation;
            group.rotation.x = pitch;
          } else {
            yawVelocity +=
              ((yaw + state.current.rotation + hoverX - group.rotation.y) * 65 - yawVelocity * 15) *
              dt;
            pitchVelocity += ((pitch + hoverY - group.rotation.x) * 65 - pitchVelocity * 15) * dt;
            group.rotation.y += yawVelocity * dt;
            group.rotation.x += pitchVelocity * dt;
          }
          if (interactionFrames > 0) interactionFrames--;
          renderer.render(scene, camera);
          // Low-power cadence, with no work scheduled when offscreen or hidden.
          if (
            assembly < 1 ||
            interactionFrames > 0 ||
            morphFrames > 0 ||
            dragging ||
            (!state.current.paused && !reduced.matches)
          )
            frame = requestAnimationFrame(draw);
        };
        const start = () => {
          if (!frame && inView && !document.hidden) {
            lastTime = performance.now();
            frame = requestAnimationFrame(draw);
          }
        };
        let hoveredNode = '';
        const identify = (event: PointerEvent) => {
          const box = element.getBoundingClientRect();
          let nearest = '',
            distance = 26;
          projects.forEach((project, index) => {
            projected
              .set(
                beaconPositions[index * 3],
                beaconPositions[index * 3 + 1],
                beaconPositions[index * 3 + 2],
              )
              .applyMatrix4(group.matrixWorld)
              .project(camera);
            const x = box.left + (projected.x * 0.5 + 0.5) * box.width,
              y = box.top + (-projected.y * 0.5 + 0.5) * box.height;
            const d = Math.hypot(event.clientX - x, event.clientY - y);
            if (d < distance) {
              nearest = project.id;
              distance = d;
            }
          });
          return nearest;
        };
        const leave = () => {
          hoverX = 0;
          hoverY = 0;
          interactionFrames = 18;
          hoveredNode = '';
          setHovered('');
          element.style.cursor = 'grab';
          start();
        };
        const repaint = () => {
          morphFrames = Math.max(morphFrames, reduced.matches || state.current.paused ? 1 : 30);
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
        let dragTravel = 0;
        const down = (event: PointerEvent) => {
          dragging = true;
          dragTravel = 0;
          lastX = event.clientX;
          lastY = event.clientY;
          element.setPointerCapture(event.pointerId);
          start();
        };
        const move = (event: PointerEvent) => {
          if (dragging) {
            dragTravel += Math.abs(event.clientX - lastX) + Math.abs(event.clientY - lastY);
            yaw += (event.clientX - lastX) * 0.006;
            pitch += (event.clientY - lastY) * 0.004;
            lastX = event.clientX;
            lastY = event.clientY;
            start();
          } else if (!reduced.matches && event.pointerType === 'mouse') {
            const identified = identify(event);
            if (identified !== hoveredNode) {
              hoveredNode = identified;
              setHovered(identified);
              element.style.cursor = identified ? 'pointer' : 'grab';
            }
            const box = element.getBoundingClientRect();
            hoverX = ((event.clientX - box.left) / box.width - 0.5) * 0.22;
            hoverY = ((event.clientY - box.top) / box.height - 0.5) * 0.12;
            interactionFrames = 18;
            start();
          }
        };
        const up = (event: PointerEvent) => {
          if (dragging && dragTravel < 7) {
            const identified = identify(event);
            if (identified) {
              const project = projects.find((p) => p.id === identified)!;
              setForm(project.id);
              setTechnology('');
              onFormChangeRef.current?.(project.id);
            }
          }
          dragging = false;
        };
        element.addEventListener('pointerdown', down);
        element.addEventListener('pointermove', move);
        element.addEventListener('pointerup', up);
        element.addEventListener('pointercancel', up);
        element.addEventListener('pointerleave', leave);
        const themeObserver = new MutationObserver(start);
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-theme'],
        });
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
          themeObserver.disconnect();
          element.removeEventListener('fingerprint-change', repaint);
          reduced.removeEventListener('change', repaint);
          element.removeEventListener('pointerdown', down);
          element.removeEventListener('pointermove', move);
          element.removeEventListener('pointerup', up);
          element.removeEventListener('pointercancel', up);
          element.removeEventListener('pointerleave', leave);
          document.removeEventListener('visibilitychange', visibility);
          renderer.domElement.removeEventListener('webglcontextlost', lost);
          lines.forEach(({ line }) => {
            line.geometry.dispose();
            line.material.dispose();
          });
          renderer.dispose();
          renderer.domElement.remove();
          forms.clear();
          beaconGeometry.dispose();
          beaconMaterial.dispose();
          flowGeometry.dispose();
          flowMaterial.dispose();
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
        if (
          entries[0].isIntersecting &&
          window.innerWidth >= 700 &&
          !matchMedia('(pointer: coarse)').matches &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches
        )
          begin();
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
        aria-label={`Engineering fingerprint: ${projects.length} project bundles and ${technologies.length} verified technology and capability nodes. ${selected ? `Focused on ${selected.name}.` : 'Project bundles joined through shared technologies.'}`}
      >
        <Image
          src={artUrl(currentForm, technology)}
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
        {hovered && (
          <div className="fingerprint-tooltip" id={tooltipId} role="tooltip">
            <strong>{projects.find((p) => p.id === hovered)?.name}</strong>
            <span>{projects.find((p) => p.id === hovered)?.summary}</span>
          </div>
        )}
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
              setResetKey((value) => value + 1);
              setTechnology('');
            }}
            aria-label="Reset fingerprint"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
      {!compact && (
        <div className="fingerprint-projects" role="group" aria-label="Select a project cluster">
          {projects.map((p) => (
            <button
              key={p.id}
              aria-pressed={currentForm === p.id}
              aria-describedby={hovered === p.id ? tooltipId : undefined}
              onFocus={() => setHovered(p.id)}
              onBlur={() => setHovered('')}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setHovered('');
              }}
              onClick={() => selectForm(currentForm === p.id ? 'fingerprint' : p.id)}
              title={p.summary}
            >
              <span style={{ background: p.accent }} />
              {p.name}
            </button>
          ))}
        </div>
      )}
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
          <label className="select-label">
            Skill spotlight
            <select
              aria-label="Highlight a fingerprint technology"
              value={technology}
              onChange={(e) => {
                selectForm('fingerprint');
                setTechnology(e.target.value);
              }}
            >
              <option value="">All verified technologies</option>
              {technologies.map((t) => (
                <option value={t.id} key={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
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
