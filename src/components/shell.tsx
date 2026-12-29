'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { ArrowUpRight, Sun, Moon, Search, Menu, X, ArrowRight } from 'lucide-react';
import { Mark } from './mark';
import { projects, profile } from '@/content/projects';

export const navigation = [
  { href: '/work', label: 'Work' },
  { href: '/explore', label: 'Explore' },
  { href: '/connections', label: 'Atlas' },
  { href: '/decisions', label: 'Journal' },
  { href: '/about', label: 'About' },
  { href: '/recruiter', label: 'Recruiter View' },
  { href: '/resume', label: 'Résumé' },
  { href: '/contact', label: 'Let’s talk' },
];
const searchPages = [
  { href: '/', label: 'Home', detail: 'The digital mind' },
  ...projects.map((p) => ({ href: `/work/${p.id}`, label: p.name, detail: p.summary })),
  {
    href: '/connections',
    label: 'Connections',
    detail: 'Engineering graph, technology evidence and relationships',
  },
  { href: '/evolution', label: 'Evolution', detail: 'Verified project publication milestones' },
  {
    href: '/compare',
    label: 'Project Comparison',
    detail: 'Shared capabilities, architecture, evidence and role-based comparison',
  },
  {
    href: '/notes',
    label: 'Engineering Notes',
    detail: 'Implementation studies: safety, ownership, evaluation and confidence',
  },
  { href: '/resume', label: 'Résumé', detail: 'Download the public professional résumé' },
  ...navigation.map((n) => ({ ...n, detail: n.label })),
].filter((page, index, all) => all.findIndex((other) => other.href === page.href) === index);
function subscribeTheme(notify: () => void) {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const readTheme = () => document.documentElement.dataset.theme === 'dark';
export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const dark = useSyncExternalStore(subscribeTheme, readTheme, () => false);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = searchPages.filter((p) =>
    `${p.label} ${p.detail} ${p.href}`
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .includes(
        query
          .normalize('NFD')
          .replace(/\p{Diacritic}/gu, '')
          .toLowerCase(),
      ),
  );
  const toggleTheme = () => {
    const next = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };
  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#111416' : '#f5f2e9');
  }, [dark]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else dialog.current?.showModal();
      }
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <Link href="/" className="wordmark" aria-label="Prakalya home">
          <Mark />
          prakalya<span>.</span>
        </Link>
        <nav className={menu ? 'primary-nav open' : 'primary-nav'} aria-label="Main navigation">
          {navigation.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`${n.href === '/contact' ? 'nav-contact' : ''} ${path.startsWith(n.href) ? 'current' : ''}`}
              onClick={() => setMenu(false)}
              aria-current={path.startsWith(n.href) ? 'page' : undefined}
            >
              {n.label}
              {n.href === '/contact' && <ArrowUpRight size={15} />}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <button
            className="icon-button search-trigger"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={() => dialog.current?.showModal()}
          >
            <Search size={16} />
            <span className="sr-only">Search portfolio</span>
            <kbd>⌘ K</kbd>
          </button>
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle color theme">
            {dark ? (
              <Sun data-theme-icon="sun" size={17} />
            ) : (
              <Moon data-theme-icon="moon" size={17} />
            )}
          </button>
          <button
            className="icon-button menu-toggle"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
      <dialog
        className="command-dialog"
        ref={dialog}
        aria-labelledby="search-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="dialog-top">
          <h2 id="search-title">Find your way.</h2>
          <button
            className="icon-button"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        <label className="search-input">
          <Search size={18} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Projects, technologies, résumé…"
            aria-label="Search portfolio"
            maxLength={120}
          />
          <kbd>ESC</kbd>
        </label>
        <div className="command-results">
          {results.length ? (
            results.map((p) => (
              <Link key={p.href} href={p.href} onClick={() => dialog.current?.close()}>
                <span>
                  {p.label}
                  <small>{p.detail}</small>
                </span>
                <ArrowUpRight size={18} />
              </Link>
            ))
          ) : (
            <p className="empty-state">No matching pages. Try a project name or “résumé”.</p>
          )}
        </div>
        <p className="dialog-hint">Tab to navigate · Enter to open · Escape to close</p>
      </dialog>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <span className="eyebrow">THE NEXT CONNECTION</span>
          <h2>
            Let’s make
            <br />
            <em>something matter.</em>
          </h2>
          <a className="text-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={19} />
          </a>
        </div>
        <div className="footer-links">
          <Link href="/work">Selected work</Link>
          <Link href="/connections">Connections</Link>
          <Link href="/evolution">Evolution</Link>
          <Link href="/decisions">Decision Journal</Link>
          <Link href="/compare">Project Comparison</Link>
          <Link href="/notes">Engineering Notes</Link>
          <Link href="/resume">Résumé</Link>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <Link href="/" className="wordmark">
          <Mark />
          prakalya<span>.</span>
        </Link>
        <span>A living engineering fingerprint.</span>
        <span>© {new Date().getFullYear()} Prakalya K R</span>
        <a href="#top" className="back-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
export function CopyButton({ text, label = 'Copy email' }: { text: string; label?: string }) {
  const [status, setStatus] = useState('');
  return (
    <button
      className="button button-secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setStatus('Copied');
        } catch {
          setStatus('Select and copy the text above');
        }
      }}
    >
      <span aria-live="polite">{status || label}</span>
      <ArrowRight size={15} />
    </button>
  );
}
