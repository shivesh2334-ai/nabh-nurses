'use client';

import { useState, useMemo } from 'react';
import {
  topics,
  categories,
  categoryColors,
  priorityColors,
  type Topic,
  type Category,
} from './data/topics';

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function VideoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  );
}
function ReadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}
function ExternalLinkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}
function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function TopicCard({ topic }: { topic: Topic }) {
  const [open, setOpen] = useState(false);
  const catColor = categoryColors[topic.category];
  const priColor = priorityColors[topic.priority];

  return (
    <div className="topic-card rounded-2xl overflow-hidden" style={{ background: 'var(--surface)' }}>
      <button className="w-full text-left p-5 flex items-start gap-4" onClick={() => setOpen(!open)}>
        <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
          style={{ background: `${catColor}18`, border: `1px solid ${catColor}30` }}>
          {topic.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-full"
              style={{ background: `${catColor}20`, color: catColor }}>
              {topic.nabh_standard}
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{ background: `${priColor}20`, color: priColor }}>
              ● {topic.priority}
            </span>
          </div>
          <h3 style={{ fontFamily: 'Crimson Pro, serif', fontSize: '1.05rem', fontWeight: 600, lineHeight: 1.3 }}>
            {topic.title}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: catColor, fontWeight: 500 }}>{topic.category}</p>
        </div>
        <div style={{ color: 'var(--text-muted)', flexShrink: 0 }}><ChevronIcon open={open} /></div>
      </button>

      {open && (
        <div className="px-5 pb-5" style={{ borderTop: '1px solid var(--border)', paddingTop: '1.25rem' }}>
          <h4 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>
            Key Learning Points
          </h4>
          <ul className="space-y-2 mb-5">
            {topic.keyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: `${catColor}20`, color: catColor }}>
                  <CheckIcon />
                </span>
                <span style={{ color: 'var(--text-primary)', opacity: 0.85 }}>{pt}</span>
              </li>
            ))}
          </ul>
          <h4 className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: 'var(--text-muted)' }}>
            Trusted Resources
          </h4>
          <div className="space-y-2">
            {topic.resources.map((res, i) => (
              <a key={i} href={res.url} target="_blank" rel="noopener noreferrer"
                className="resource-link flex items-center gap-3 p-3 rounded-xl border"
                style={{ borderColor: 'var(--border)', background: 'var(--surface-2)', textDecoration: 'none' }}>
                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: res.type === 'video' ? 'rgba(239,68,68,0.15)' : 'rgba(59,130,246,0.15)',
                    color: res.type === 'video' ? '#ef4444' : '#3b82f6',
                  }}>
                  {res.type === 'video' ? <VideoIcon /> : <ReadIcon />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>{res.title}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {res.source} · {res.type === 'video' ? '▶ Video' : '📖 Reading'}
                  </div>
                </div>
                <div style={{ color: 'var(--text-muted)', flexShrink: 0 }}><ExternalLinkIcon /></div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function StatsBar() {
  const critCount = topics.filter(t => t.priority === 'Critical').length;
  const highCount = topics.filter(t => t.priority === 'High').length;
  const modCount  = topics.filter(t => t.priority === 'Moderate').length;
  return (
    <div className="grid grid-cols-3 gap-3 mb-8">
      {[
        { label: 'Critical Topics', value: critCount, color: '#ef4444' },
        { label: 'High Priority', value: highCount, color: '#f59e0b' },
        { label: 'Moderate', value: modCount, color: '#10b981' },
      ].map(s => (
        <div key={s.label} className="rounded-xl p-4 text-center"
          style={{ background: 'var(--surface)', border: `1px solid ${s.color}30` }}>
          <div className="text-2xl font-bold" style={{ color: s.color, fontFamily: 'Crimson Pro, serif' }}>{s.value}</div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  const filtered = useMemo(() => {
    return topics.filter(t => {
      const matchCat = activeCategory === 'All' || t.category === activeCategory;
      const q = search.toLowerCase();
      const matchSearch = !q || t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.nabh_standard.toLowerCase().includes(q) ||
        t.keyPoints.some(p => p.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [search, activeCategory]);

  return (
    <div style={{ minHeight: '100vh' }}>
      <header className="relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1a2e 50%, #071218 100%)', borderBottom: '1px solid var(--border)' }}>
        <div className="absolute" style={{ top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,201,167,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="relative max-w-4xl mx-auto px-5 py-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-xs font-mono font-semibold px-3 py-1 rounded-full animate-pulse-glow"
              style={{ background: 'rgba(0,201,167,0.1)', border: '1px solid rgba(0,201,167,0.3)', color: 'var(--teal)' }}>
              🏥 NABH ACCREDITATION COMPLIANCE
            </div>
          </div>
          <h1 className="text-4xl font-bold leading-tight mb-3"
            style={{ fontFamily: 'Crimson Pro, serif',
              background: 'linear-gradient(135deg, #e8edf7 0%, #00c9a7 100%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            NurseEdu India
          </h1>
          <p className="text-base mb-1" style={{ color: 'var(--text-muted)' }}>
            Nursing Staff Training Platform · Multi-speciality Hospital
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)', opacity: 0.7 }}>
            {topics.length} NABH-aligned modules · WHO · CDC · AHA · ISMP · NABH India
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-8">
        <StatsBar />

        <div className="relative mb-5">
          <div className="absolute left-4 top-1/2" style={{ transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <SearchIcon />
          </div>
          <input className="search-input w-full rounded-xl py-3 pl-11 pr-4 text-sm"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
            placeholder="Search topics, NABH standards, keywords…"
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {(['All', ...categories] as const).map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat as Category | 'All')}
              className="text-xs font-medium px-3 py-1.5 rounded-full border transition-all"
              style={{
                borderColor: activeCategory === cat ? (cat === 'All' ? 'var(--teal)' : categoryColors[cat as Category]) : 'var(--border)',
                background: activeCategory === cat ? (cat === 'All' ? 'var(--teal)' : categoryColors[cat as Category]) : 'var(--surface)',
                color: activeCategory === cat ? 'var(--navy)' : 'var(--text-muted)',
                fontWeight: activeCategory === cat ? 600 : 400,
              }}>
              {cat === 'All' ? `All (${topics.length})` : cat}
            </button>
          ))}
        </div>

        <div className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
          Showing {filtered.length} of {topics.length} modules{search && ` for "${search}"`}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-16" style={{ color: 'var(--text-muted)' }}>
              <div className="text-4xl mb-3">🔍</div>
              <div className="text-sm">No topics found. Try a different search term.</div>
            </div>
          ) : (
            filtered.map((topic, i) => (
              <div key={topic.id} style={{ animation: `fadeUp 0.4s ease ${i * 0.04}s both` }}>
                <TopicCard topic={topic} />
              </div>
            ))
          )}
        </div>
      </main>

      <footer className="mt-12 py-8 text-center" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)', fontSize: '0.75rem' }}>
        <div className="mb-1" style={{ color: 'var(--teal)', fontWeight: 600 }}>NurseEdu India</div>
        <div>Built for NABH accreditation compliance · Resources from WHO, CDC, AHA, ISMP & NABH India</div>
        <div className="mt-1 opacity-50">For training purposes only. Always follow your institution&apos;s protocols.</div>
      </footer>
    </div>
  );
}
