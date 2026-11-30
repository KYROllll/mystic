// app.jsx — Mystical Tarot landing page
// Hebrew RTL, full single-page site. Sections: Hero, About, Services,
// Card of the Day (interactive), Testimonials, Contact, Footer.

const { useState, useEffect, useMemo, useRef } = React;

// All copy lives in i18n.jsx; the brand mark itself (אור ודרך) is constant.

// ── Google Ads contact conversion ────────────────────────────────────────────
// The send_to value Google Ads shows for the contact conversion
// (Goals → Conversions → the contact action → Tag setup → Use Google tag).
// The same AW-18003737156 account is loaded by gtag.js in index.html.
const ADS_CONTACT_SEND_TO = 'AW-18003737156/502RCMewwcIaEMSA-qZF';

// Fired by every contact action: the WhatsApp buttons and the booking form.
// The gtag.js library for the Ads ID is loaded in index.html next to GTM.
function trackContactConversion(source) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  // Also surfaced in the GTM-5RCMRZ5P dataLayer for reporting. Do not fire the
  // same Google Ads conversion from GTM as well, or it will be counted twice.
  window.dataLayer.push({ event: 'contact_conversion', contact_source: source });
  if (typeof window.gtag === 'function' && /^AW-\d+\/.+/.test(ADS_CONTACT_SEND_TO)) {
    window.gtag('event', 'conversion', {
      send_to: ADS_CONTACT_SEND_TO,
      event_category: 'contact',
      event_label: source,
      // Beacon keeps the hit alive when the click opens WhatsApp.
      transport_type: 'beacon',
    });
  }
}

// ── Tweak defaults (persisted by the host on disk) ───────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#0d0a1a", "#d4af6f", "#f0e6d2"],
  "displayFont": "Frank Ruhl Libre",
  "starDensity": 70,
  "showMoon": true,
  "animatedStars": true,
  "heroLayout": "centered"
}/*EDITMODE-END*/;

// Palette options — first is bg, second is gold accent, third is ink
const PALETTES = [
  ["#0d0a1a", "#d4af6f", "#f0e6d2"], // Cosmic night (default)
  ["#1a0d1f", "#c89aa8", "#f5e6ec"], // Twilight rose
  ["#0a1420", "#b8c7d9", "#e8eef5"], // Moonlit silver
  ["#1b1208", "#e0b566", "#f3e7d0"], // Amber dusk
];

const DISPLAY_FONTS = [
  { value: "Frank Ruhl Libre", label: "Frank Ruhl" },
  { value: "Cormorant Garamond", label: "Cormorant" },
  { value: "Assistant",         label: "Assistant" },
];

// ── Decorative SVG glyphs ────────────────────────────────────────────────────
function Divider({ width = 220 }) {
  return (
    <svg viewBox="0 0 220 18" width={width} height={18} aria-hidden="true"
         style={{ display: 'block', margin: '0 auto', opacity: 0.85 }}>
      <line x1="0"   y1="9" x2="92" y2="9" stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.5" />
      <line x1="128" y1="9" x2="220" y2="9" stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.5" />
      <g transform="translate(110 9)" fill="none" stroke="var(--gold)" strokeWidth="0.7">
        <path d="M 0 -7 L 5 0 L 0 7 L -5 0 Z" />
        <circle r="1.6" fill="var(--gold)" />
      </g>
      <circle cx="100" cy="9" r="1" fill="var(--gold)" fillOpacity="0.6" />
      <circle cx="120" cy="9" r="1" fill="var(--gold)" fillOpacity="0.6" />
    </svg>
  );
}

function SmallStar({ size = 12, opacity = 0.7 }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true"
         style={{ opacity }}>
      <path d="M6 0 L7.2 4.8 L12 6 L7.2 7.2 L6 12 L4.8 7.2 L0 6 L4.8 4.8 Z"
            fill="var(--gold)" />
    </svg>
  );
}

function Moon() {
  return (
    <svg viewBox="0 0 120 120" width="180" height="180" aria-hidden="true"
         style={{ filter: 'drop-shadow(0 0 40px rgba(212,175,111,0.25))' }}>
      <defs>
        <radialGradient id="moon-grad" cx="60%" cy="40%" r="55%">
          <stop offset="0%"  stopColor="#fff6e0" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#e8d2a0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#d4af6f" stopOpacity="0.2" />
        </radialGradient>
        <radialGradient id="moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="40%" stopColor="rgba(212,175,111,0.18)" />
          <stop offset="100%" stopColor="rgba(212,175,111,0)" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill="url(#moon-halo)" />
      <path d="M 78 22 A 42 42 0 1 0 78 98 A 30 30 0 1 1 78 22 Z"
            fill="url(#moon-grad)" />
      {/* Subtle craters */}
      <circle cx="40" cy="50" r="3" fill="#000" fillOpacity="0.08" />
      <circle cx="48" cy="72" r="2" fill="#000" fillOpacity="0.06" />
      <circle cx="32" cy="65" r="1.5" fill="#000" fillOpacity="0.07" />
    </svg>
  );
}

// Hero ornament — crescent, candlelight, crystal and a fan of tarot cards.
// Drawn in SVG so there is no external image to break or watermark.
function HeroArt() {
  const star = (x, y, r, o) => (
    <path
      key={`${x}-${y}`}
      d={`M ${x} ${y - r} L ${x + r * 0.28} ${y - r * 0.28} L ${x + r} ${y} L ${x + r * 0.28} ${y + r * 0.28} L ${x} ${y + r} L ${x - r * 0.28} ${y + r * 0.28} L ${x - r} ${y} L ${x - r * 0.28} ${y - r * 0.28} Z`}
      fill="var(--gold)"
      opacity={o}
    />
  );

  return (
    <div className="hero-art" aria-hidden="true">
      {/* Extra padding around the drawing so the tilted outermost card and the
          moon halo stay fully inside the frame at every size. */}
      <svg viewBox="-20 -14 360 452" className="hero-art-svg">
        <defs>
          <radialGradient id="hero-moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4d6" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#d4af6f" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#d4af6f" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="hero-card-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#241a45" />
            <stop offset="100%" stopColor="#100c22" />
          </linearGradient>
          <radialGradient id="hero-flame" cx="50%" cy="70%" r="50%">
            <stop offset="0%" stopColor="#fff2c4" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#f0c674" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e0a85a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Halo */}
        <circle cx="160" cy="150" r="132" fill="url(#hero-moon-glow)" />
        <circle cx="160" cy="150" r="112" fill="none" stroke="var(--gold)"
                strokeWidth="0.5" strokeOpacity="0.28" strokeDasharray="1 6" />
        <circle cx="160" cy="150" r="92" fill="none" stroke="var(--gold)"
                strokeWidth="0.4" strokeOpacity="0.18" />

        {/* Crescent moon */}
        <path d="M 186 78 A 62 62 0 1 0 186 222 A 44 44 0 1 1 186 78 Z"
              fill="#f2dda8" fillOpacity="0.9" />
        <path d="M 186 78 A 62 62 0 1 0 186 222 A 44 44 0 1 1 186 78 Z"
              fill="none" stroke="var(--gold)" strokeWidth="0.6" strokeOpacity="0.5" />

        {/* Starlight */}
        {star(96, 96, 6, 0.85)}
        {star(236, 132, 4.5, 0.7)}
        {star(112, 200, 4, 0.6)}
        {star(220, 216, 7, 0.55)}
        {star(148, 58, 3.5, 0.7)}

        {/* Crystal */}
        <g transform="translate(160 300)" stroke="var(--gold)" strokeWidth="0.7" fill="none">
          <path d="M 0 -34 L 20 -8 L 12 30 L -12 30 L -20 -8 Z" fill="var(--gold)" fillOpacity="0.14" />
          <path d="M 0 -34 L 0 30" strokeOpacity="0.45" />
          <path d="M -20 -8 L 20 -8" strokeOpacity="0.45" />
          <path d="M 0 -34 L 12 30" strokeOpacity="0.25" />
          <path d="M 0 -34 L -12 30" strokeOpacity="0.25" />
        </g>

        {/* Candle */}
        <g transform="translate(232 300)">
          <ellipse cx="0" cy="-26" rx="16" ry="18" fill="url(#hero-flame)" />
          <path d="M 0 -40 C -5 -30 -7 -24 0 -18 C 7 -24 5 -30 0 -40 Z" fill="#ffe9ad" fillOpacity="0.9" />
          <rect x="-7" y="-16" width="14" height="34" rx="2" fill="#2a2046" stroke="var(--gold)" strokeWidth="0.6" strokeOpacity="0.6" />
          <path d="M -7 -12 Q 0 -9 7 -12" fill="none" stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.45" />
        </g>

        {/* Fanned tarot cards */}
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${86 + k * 58} 352) rotate(${k * 11})`}>
            <rect x="-26" y="-40" width="52" height="84" rx="5"
                  fill="url(#hero-card-grad)" stroke="var(--gold)" strokeWidth="0.6" strokeOpacity="0.55" />
            <rect x="-21" y="-35" width="42" height="74" rx="3"
                  fill="none" stroke="var(--gold)" strokeWidth="0.4" strokeOpacity="0.22" />
            <path d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z"
                  fill="var(--gold)" fillOpacity="0.55" />
            <circle cx="0" cy="0" r="19" fill="none" stroke="var(--gold)" strokeWidth="0.4" strokeOpacity="0.35" />
            <circle cx="0" cy="-22" r="1.4" fill="var(--gold)" fillOpacity="0.8" />
            <circle cx="0" cy="22" r="1.4" fill="var(--gold)" fillOpacity="0.8" />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Eye-of-Horus-style glyph for section accents — abstract, original
function EyeGlyph() {
  return (
    <svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"
         style={{ opacity: 0.85 }}>
      <g fill="none" stroke="var(--gold)" strokeWidth="0.8">
        <circle cx="30" cy="30" r="22" strokeOpacity="0.4" />
        <circle cx="30" cy="30" r="14" strokeOpacity="0.6" />
        <circle cx="30" cy="30" r="6"  strokeOpacity="0.9" />
        <circle cx="30" cy="30" r="2"  fill="var(--gold)" stroke="none" />
        <path d="M 30 4 L 30 12 M 30 48 L 30 56 M 4 30 L 12 30 M 48 30 L 56 30"
              strokeOpacity="0.7" />
      </g>
    </svg>
  );
}

// ── Language switcher ────────────────────────────────────────────────────────
// Clean SVG flags (no image files, no emoji font dependency).
function Flag({ code }) {
  const raw = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clip = `flag-${raw}`;
  return (
    <svg className="lang-flag" viewBox="0 0 20 14" width="20" height="14"
         aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clip}><rect width="20" height="14" rx="2.4" /></clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {code === 'he' && (
          <>
            <rect width="20" height="14" fill="#fff" />
            <rect y="1.5" width="20" height="1.7" fill="#0038b8" />
            <rect y="10.8" width="20" height="1.7" fill="#0038b8" />
            <path d="M10 4.1 L12.6 8.7 L7.4 8.7 Z" fill="none" stroke="#0038b8" strokeWidth="0.55" />
            <path d="M10 9.3 L7.4 4.7 L12.6 4.7 Z" fill="none" stroke="#0038b8" strokeWidth="0.55" />
          </>
        )}
        {code === 'ru' && (
          <>
            <rect width="20" height="4.67" fill="#fff" />
            <rect y="4.67" width="20" height="4.67" fill="#0039a6" />
            <rect y="9.34" width="20" height="4.66" fill="#d52b1e" />
          </>
        )}
        {code === 'az' && (
          <>
            <rect width="20" height="4.67" fill="#00b5e2" />
            <rect y="4.67" width="20" height="4.67" fill="#ef3340" />
            <rect y="9.34" width="20" height="4.66" fill="#509e2f" />
            {/* White crescent opening to the right */}
            <circle cx="6.3" cy="7" r="2.7" fill="#fff" />
            <circle cx="7.45" cy="7" r="2.25" fill="#ef3340" />
            {/* Eight-pointed star */}
            <path
              d="M11.1 5.5 L11.34 6.43 L12.16 5.94 L11.67 6.76 L12.6 7 L11.67 7.24 L12.16 8.06 L11.34 7.57 L11.1 8.5 L10.86 7.57 L10.04 8.06 L10.53 7.24 L9.6 7 L10.53 6.76 L10.04 5.94 L10.86 6.43 Z"
              fill="#fff" />
          </>
        )}
        {code === 'tr' && (
          <>
            <rect width="20" height="14" fill="#e30a17" />
            <circle cx="7.7" cy="7" r="3.1" fill="#fff" />
            <circle cx="8.9" cy="7" r="2.5" fill="#e30a17" />
            <path d="M13.1 5.15 l0.55 1.68 1.77 0.01 -1.43 1.05 0.54 1.68 -1.43-1.04 -1.43 1.04 0.54-1.68 -1.43-1.05 1.77-0.01 Z"
                  fill="#fff" />
          </>
        )}
      </g>
      <rect width="20" height="14" rx="2.4" fill="none"
            stroke="rgba(240,230,210,0.3)" strokeWidth="0.6" />
    </svg>
  );
}

function LanguageSwitcher() {
  const { lang, setLang, meta } = useI18n();
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDocDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDocDown);
    document.addEventListener('touchstart', onDocDown, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      document.removeEventListener('touchstart', onDocDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code) => { setLang(code); setOpen(false); };

  return (
    <div className={`lang ${open ? 'is-open' : ''}`} ref={boxRef}>
      <button
        type="button"
        className="lang-btn"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${meta.langLabel}: ${meta.name}`}
      >
        <Flag code={lang} />
        <span className="lang-btn-name">{meta.name}</span>
        <svg className="lang-caret" viewBox="0 0 10 6" width="10" height="6" aria-hidden="true">
          <path d="M1 1 L5 5 L9 1" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </button>

      <ul className="lang-menu" role="listbox" aria-label={meta.langLabel}>
        {LANG_ORDER.map((code) => (
          <li key={code}>
            <button
              type="button"
              role="option"
              aria-selected={code === lang}
              className={`lang-option ${code === lang ? 'is-active' : ''}`}
              onClick={() => choose(code)}
            >
              <Flag code={code} />
              <span className="lang-option-name" dir={LANGS[code].dir}>{LANGS[code].name}</span>
              <span className="lang-option-en">{LANGS[code].english}</span>
              <svg className="lang-tick" viewBox="0 0 12 10" width="11" height="9" aria-hidden="true">
                <path d="M1 5 L4.4 8.4 L11 1.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Starfield background ─────────────────────────────────────────────────────

// Each sighting is freshly randomised — direction, entry point, tilt, length,
// speed, aura hue and the quiet gap before the next one — so the sky never
// falls into a recognisable rhythm.
function makeMeteor() {
  const rightward = Math.random() < 0.6;
  const tilt = 14 + Math.random() * 30;            // degrees below horizontal
  // Slow, small and faint on purpose: a meteor should read as a distant
  // glimmer, not a bright streak crossing the whole sky.
  const duration = 2400 + Math.random() * 2200;
  const violet = Math.random() < 0.32;
  return {
    id: `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
    life: duration + 250,
    style: {
      top: `${4 + Math.random() * 44}%`,
      left: `${rightward ? Math.random() * 55 : 45 + Math.random() * 52}%`,
      // Rightward meteors travel down-right; leftward ones are turned about
      // so their head still leads and their tail still trails.
      '--ang': `${rightward ? tilt : 180 - tilt}deg`,
      '--dist': `${22 + Math.random() * 22}vmax`,
      '--len': `${6 + Math.random() * 6}vmin`,
      '--dur': `${Math.round(duration)}ms`,
      '--aura': violet ? '150, 126, 214' : '240, 206, 146',
      '--aura-soft': violet ? '208, 178, 252' : '255, 243, 214',
    },
  };
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    if (mq.addEventListener) mq.addEventListener('change', update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update);
      else mq.removeListener(update);
    };
  }, []);
  return reduced;
}

function StarField({ density, animated, showMoon }) {
  const reducedMotion = useReducedMotion();
  const [meteors, setMeteors] = useState([]);

  const stars = useMemo(() => {
    return Array.from({ length: density }, (_, i) => {
      const lo = 0.1 + Math.random() * 0.34;
      const bright = i % 13 === 0;
      return {
        id: i,
        cx: Math.random() * 100,
        cy: Math.random() * 100,
        r: bright ? 1.3 + Math.random() * 0.5 : Math.random() * 0.9 + 0.3,
        opacity: Math.random() * 0.55 + 0.22,
        lo,
        hi: Math.min(1, lo + 0.35 + Math.random() * 0.45),
        delay: Math.random() * 9,
        duration: 2.4 + Math.random() * 6.5,
        variant: i % 3 === 1,   // off-phase twinkle shape
        gold: i % 9 === 0,
        bright,
      };
    });
  }, [density]);

  useEffect(() => {
    if (reducedMotion) {
      setMeteors([]);
      return;
    }
    let alive = true;
    const timers = [];
    const spawn = () => {
      if (!alive) return;
      const meteor = makeMeteor();
      setMeteors((list) => [...list.slice(-1), meteor]);
      timers.push(setTimeout(() => {
        if (alive) setMeteors((list) => list.filter((m) => m.id !== meteor.id));
      }, meteor.life));
      // A quiet sky: long, irregular pauses with only an occasional second
      // streak, so a meteor never feels like it was fired on a schedule.
      const gap = Math.random() < 0.14
        ? 4500 + Math.random() * 3000
        : 9000 + Math.random() * 14000;
      timers.push(setTimeout(spawn, gap));
    };
    timers.push(setTimeout(spawn, 3000 + Math.random() * 4000));
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion]);

  return (
    <div className="starfield" aria-hidden="true">
      <div className="cosmic-glow" />
      {/* Meteors live only for one pass across the sky; JS retires each one and
          schedules the next with a randomised delay. */}
      <div className="shooting-stars">
        {meteors.map((m) => (
          <span className="shoot" key={m.id} style={m.style}>
            <span className="shoot-track">
              <span className="shoot-aura" />
              <span className="shoot-mid" />
              <span className="shoot-core" />
              <span className="shoot-halo" />
              <span className="shoot-head" />
            </span>
          </span>
        ))}
      </div>
      <svg className="stars-svg" preserveAspectRatio="none">
        <defs>
          <radialGradient id="star-halo">
            <stop offset="0%" style={{ stopColor: '#fff6df', stopOpacity: 0.55 }} />
            <stop offset="45%" style={{ stopColor: 'var(--gold)', stopOpacity: 0.16 }} />
            <stop offset="100%" style={{ stopColor: 'var(--gold)', stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        {stars.map((s) => {
          const twinkle = animated ? {
            '--tw-lo': s.lo.toFixed(2),
            '--tw-hi': s.hi.toFixed(2),
            animation: `${s.variant ? 'twinkleSoft' : 'twinkle'} ${s.duration}s ease-in-out ${s.delay}s infinite`,
          } : undefined;
          return (
            <g key={s.id}>
              {s.bright && (
                <circle
                  cx={`${s.cx}%`} cy={`${s.cy}%`} r={s.r * 8}
                  fill="url(#star-halo)"
                  opacity={0.55}
                  style={animated ? {
                    animation: `twinkle ${s.duration * 1.4}s ease-in-out ${s.delay}s infinite`,
                    '--tw-lo': '0.2',
                    '--tw-hi': '0.75',
                  } : undefined}
                />
              )}
              <circle
                cx={`${s.cx}%`} cy={`${s.cy}%`} r={s.r}
                opacity={s.opacity}
                style={{ fill: s.gold ? 'var(--gold)' : 'var(--ink)', ...twinkle }}
              />
            </g>
          );
        })}
      </svg>
      {showMoon && (
        <div className="moon-wrap" style={{ animation: 'float 9s ease-in-out infinite' }}>
          <Moon />
        </div>
      )}
      {/* Cosmic rings, very subtle */}
      <div className="ring ring-1" />
      <div className="ring ring-2" />
    </div>
  );
}

// ── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile sheet on Escape, on viewport growth, and lock body scroll
  // while it is open so the page behind it doesn't drift.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 960) setMenuOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const { t, lang, dir } = useI18n();
  const items = [
    { id: 'about',    label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'oracle',   label: t.nav.oracle },
    { id: 'voices',   label: t.nav.voices },
    { id: 'contact',  label: t.nav.contact },
  ];
  const close = () => setMenuOpen(false);

  return (
    <nav className={`nav ${scrolled || menuOpen ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-brand display" onClick={close}
           aria-label={t.brand.name}>
          <SmallStar size={14} opacity={0.85} />
          <span className={lang !== 'he' ? 'latin' : ''} dir={dir}>{t.brand.name}</span>
        </a>
        <ul className="nav-links">
          {items.map((it) => (
            <li key={it.id}><a href={`#${it.id}`}>{it.label}</a></li>
          ))}
        </ul>
        <div className="nav-tools">
          <a href="#booking" className="nav-cta">
            <span>{t.nav.cta}</span>
          </a>
          <LanguageSwitcher />
          <button
            type="button"
            className={`nav-burger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`nav-mobile ${menuOpen ? 'is-open' : ''}`} hidden={!menuOpen}>
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} onClick={close}>{it.label}</a>
            </li>
          ))}
        </ul>
        <a href="#booking" className="btn btn-primary btn-block" onClick={close}>
          {t.nav.book}
        </a>
        <p className={`nav-mobile-fine ${lang !== 'he' ? 'latin' : ''}`}
           dir={dir}>{t.brand.focusShort}</p>
      </div>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────────
function Hero({ layout }) {
  const { t, lang, dir } = useI18n();
  const latin = lang !== 'he';
  return (
    <header id="top" className={`hero hero-${layout}`}>
      <HeroArt />
      <div className="hero-content">
        <div className="hero-eyebrow reveal">
          <SmallStar size={10} opacity={0.7} />
          <span className={latin ? 'latin' : ''} dir={dir}>{t.hero.eyebrow}</span>
          <SmallStar size={10} opacity={0.7} />
        </div>

        <h1 className="hero-title display reveal reveal-delay-1">
          <span className={`hero-title-emph ${latin ? 'latin' : ''}`} dir={dir}>{t.brand.name}</span>
        </h1>

        <p className="hero-name display reveal reveal-delay-2" dir={dir}>{t.hero.name}</p>

        <div className="hero-divider reveal reveal-delay-2">
          <Divider />
        </div>

        <p className="hero-sub reveal reveal-delay-3" dir={dir}>{t.hero.tagline}</p>

        <div className="hero-note reveal reveal-delay-3" dir={dir}>
          <span className="hero-note-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M12 3a9 9 0 1 0 9 9" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <path d="M15 3.5h5.5V9" fill="none" stroke="currentColor" strokeWidth="1.1" />
              <path d="M20.2 3.8 12.5 11.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
            </svg>
          </span>
          <span className="hero-note-body">
            <span className="hero-note-label">{t.hero.remoteLabel}</span>
            <span>{t.hero.remoteNote}</span>
          </span>
        </div>

        <div className="hero-cta reveal reveal-delay-4">
          <a href="#booking" className="btn btn-primary">
            <span>{t.hero.ctaPrimary}</span>
            <svg viewBox="0 0 14 10" width="14" height="10" aria-hidden="true"
                 style={{ marginInlineStart: 8 }}>
              <path d="M 14 5 L 8 0 M 14 5 L 8 10 M 14 5 L 0 5" fill="none"
                    stroke="currentColor" strokeWidth="1" />
            </svg>
          </a>
          <a href="#oracle" className="btn btn-ghost">{t.hero.ctaSecondary}</a>
        </div>

        <div className="hero-meta reveal reveal-delay-4" dir={dir}>
          <span>{t.hero.meta[0]}</span>
          <i className="dot" />
          <span>{t.hero.meta[1]}</span>
          <i className="dot" />
          <span>{t.hero.meta[2]}</span>
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label={t.hero.scroll}>
        <span>{t.hero.scroll}</span>
        <svg viewBox="0 0 10 16" width="10" height="16">
          <path d="M5 0 L5 14 M1 10 L5 14 L9 10" fill="none"
                stroke="currentColor" strokeWidth="1" />
        </svg>
      </a>
    </header>
  );
}

// ── Mystic 3D Orb — rotating sacred geometry, floating particles ─────────────
function MysticOrb() {
  // Orbiting particles — fixed positions/angles, randomized once
  const particles = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    id: i,
    radius: 110 + Math.random() * 60,
    angle: (i * 360) / 14 + Math.random() * 20,
    size: 1.4 + Math.random() * 2.2,
    duration: 18 + Math.random() * 16,
    delay: -Math.random() * 30,
    direction: i % 2 === 0 ? 1 : -1,
  })), []);

  return (
    <div className="mystic-orb">
      {/* Outer aura */}
      <div className="orb-aura" />

      {/* Rotating sacred-geometry rings (3D tilted) */}
      <div className="orb-stage">
        <div className="orb-ring orb-ring-1">
          <svg viewBox="-100 -100 200 200" aria-hidden="true">
            <circle cx="0" cy="0" r="92" fill="none" stroke="var(--gold)"
                    strokeWidth="0.4" strokeOpacity="0.55"
                    strokeDasharray="2 6" />
            {/* Zodiac-like ticks */}
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i * 30) * Math.PI / 180;
              return (
                <line key={i}
                      x1={Math.cos(a) * 86}  y1={Math.sin(a) * 86}
                      x2={Math.cos(a) * 96}  y2={Math.sin(a) * 96}
                      stroke="var(--gold)" strokeWidth="0.6" strokeOpacity="0.8" />
              );
            })}
            {/* Symbols at cardinals */}
            {[0, 90, 180, 270].map((deg) => {
              const a = deg * Math.PI / 180;
              return (
                <g key={deg} transform={`translate(${Math.cos(a) * 78} ${Math.sin(a) * 78})`}>
                  <circle r="2.4" fill="var(--gold)" fillOpacity="0.85" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="orb-ring orb-ring-2">
          <svg viewBox="-100 -100 200 200" aria-hidden="true">
            <circle cx="0" cy="0" r="74" fill="none" stroke="var(--gold)"
                    strokeWidth="0.5" strokeOpacity="0.45" />
            {/* Six-petal flower of life fragment */}
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const a = deg * Math.PI / 180;
              return (
                <circle key={deg}
                        cx={Math.cos(a) * 26} cy={Math.sin(a) * 26}
                        r="26" fill="none"
                        stroke="var(--gold)" strokeWidth="0.4"
                        strokeOpacity="0.45" />
              );
            })}
          </svg>
        </div>

        <div className="orb-ring orb-ring-3">
          <svg viewBox="-100 -100 200 200" aria-hidden="true">
            <circle cx="0" cy="0" r="58" fill="none" stroke="var(--gold)"
                    strokeWidth="0.5" strokeOpacity="0.7"
                    strokeDasharray="1 4" />
            {/* 8-pointed star */}
            <g stroke="var(--gold)" strokeWidth="0.5" strokeOpacity="0.55" fill="none">
              {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => {
                const a = deg * Math.PI / 180;
                return <line key={deg}
                             x1={Math.cos(a) * -50} y1={Math.sin(a) * -50}
                             x2={Math.cos(a) * 50}  y2={Math.sin(a) * 50} />;
              })}
            </g>
          </svg>
        </div>

        {/* Central glowing sigil */}
        <div className="orb-core">
          <svg viewBox="-50 -50 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="core-grad" cx="50%" cy="50%" r="50%">
                <stop offset="0%"  stopColor="#fff6e0" stopOpacity="0.95" />
                <stop offset="40%" stopColor="var(--gold)" stopOpacity="0.7" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="core-inner" cx="50%" cy="50%" r="50%">
                <stop offset="0%"  stopColor="#fff" stopOpacity="1" />
                <stop offset="100%" stopColor="#fff6e0" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle r="44" fill="url(#core-grad)" />
            <circle r="18" fill="url(#core-inner)" />
            {/* Crescent moon */}
            <path d="M -8 -2 A 10 10 0 1 0 -8 -2.5 A 7 7 0 1 1 -8 -2 Z"
                  fill="var(--bg)" fillOpacity="0.35" />
            {/* Tiny inner star */}
            <g transform="translate(6 -2)">
              <path d="M0 -3 L0.8 -0.8 L3 0 L0.8 0.8 L0 3 L-0.8 0.8 L-3 0 L-0.8 -0.8 Z"
                    fill="var(--gold)" />
            </g>
          </svg>
        </div>
      </div>

      {/* Orbiting particles */}
      <div className="orb-particles">
        {particles.map((p) => (
          <div
            key={p.id}
            className="orbit-track"
            style={{
              width: p.radius * 2,
              height: p.radius * 2,
              marginLeft: -p.radius,
              marginTop:  -p.radius,
              animation: `orbitSpin ${p.duration}s linear ${p.delay}s infinite ${p.direction < 0 ? 'reverse' : 'normal'}`,
              transform: `rotate(${p.angle}deg)`,
            }}
          >
            <span
              className="orbit-dot"
              style={{
                width: p.size, height: p.size,
                animation: `orbitPulse ${4 + (p.id % 4)}s ease-in-out infinite`,
                animationDelay: `${p.id * 0.3}s`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Mystical caption */}
      <div className="orb-caption latin">— Aperi Cor Tuum —</div>
    </div>
  );
}

// ── About ────────────────────────────────────────────────────────────────────
function About() {
  const { t, lang, dir } = useI18n();
  return (
    <section id="about" className="section section-about">
      <div className="section-head">
        <div className="section-eyebrow latin">— I —</div>
        <h2 className="section-title display">{t.about.title}</h2>
        <Divider />
      </div>
      <div className="about-grid">
        <div className="about-portrait">
          <div className="portrait-frame">
            <MysticOrb />
            <div className="portrait-glow" />
          </div>
          <div className="portrait-caption display">
            <span className={lang !== 'he' ? 'latin' : ''} dir={dir}>{t.about.name}</span>
            <span className="latin caption-sub" dir="ltr">{t.about.caption}</span>
          </div>
        </div>
        <div className="about-text">
          <p className="lede">{t.about.lede}</p>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
          <ul className="credentials">
            {t.about.creds.map(([num, label], i) => (
              <li key={i}>
                <span className="cred-num display">{num}</span>
                <span className="cred-lbl">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// ── Services ─────────────────────────────────────────────────────────────────
// Nine areas of guidance. Icons are positional and drawn as line art, so the
// cards stay symmetrical and nothing depends on an external image.
const SERVICE_ICONS = [
  'eye', 'tarot', 'path', 'flame', 'shield', 'rings', 'coin', 'scales', 'candle',
];

function ServiceIcon({ type }) {
  const common = {
    viewBox: '0 0 60 60', width: 44, height: 44,
    fill: 'none', stroke: 'var(--gold)', strokeWidth: 0.9,
  };

  if (type === 'eye') return (
    <svg {...common} aria-hidden="true">
      <path d="M 8 30 Q 30 8 52 30 Q 30 52 8 30 Z" />
      <circle cx="30" cy="30" r="9" />
      <circle cx="30" cy="30" r="3.4" fill="var(--gold)" stroke="none" />
      <path d="M 30 8 v 5 M 30 47 v 5 M 8 30 h 5 M 47 30 h 5" strokeOpacity="0.55" />
    </svg>
  );

  if (type === 'tarot') return (
    <svg {...common} aria-hidden="true">
      <rect x="17" y="9" width="26" height="42" rx="3" transform="rotate(-8 30 30)" strokeOpacity="0.55" />
      <rect x="19" y="8" width="26" height="42" rx="3" transform="rotate(7 30 30)" />
      <path d="M 30 20 l 3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 Z" fill="var(--gold)" fillOpacity="0.3" />
    </svg>
  );

  if (type === 'path') return (
    <svg {...common} aria-hidden="true">
      <path d="M 16 50 C 24 38 36 34 44 10" strokeDasharray="2 4" />
      <path d="M 44 10 l -2 9 M 44 10 l -9 2" />
      <circle cx="16" cy="50" r="2.6" fill="var(--gold)" stroke="none" />
      <path d="M 12 16 l 2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="var(--gold)" fillOpacity="0.5" />
    </svg>
  );

  if (type === 'flame') return (
    <svg {...common} aria-hidden="true">
      <path d="M 30 12 C 22 24 18 30 18 37 a 12 12 0 0 0 24 0 c 0 -7 -4 -13 -12 -25 Z" />
      <path d="M 30 32 c -4 5 -6 8 -6 11 a 6 6 0 0 0 12 0 c 0 -3 -2 -6 -6 -11 Z"
            fill="var(--gold)" fillOpacity="0.3" />
      <path d="M 14 52 h 32" strokeOpacity="0.5" />
    </svg>
  );

  if (type === 'shield') return (
    <svg {...common} aria-hidden="true">
      <path d="M 30 9 L 48 16 v 14 c 0 11 -8 18 -18 22 -10 -4 -18 -11 -18 -22 V 16 Z" />
      <path d="M 30 22 l 2.6 6.4 6.4 2.6 -6.4 2.6 -2.6 6.4 -2.6 -6.4 -6.4 -2.6 6.4 -2.6 Z"
            fill="var(--gold)" fillOpacity="0.35" />
    </svg>
  );

  if (type === 'rings') return (
    <svg {...common} aria-hidden="true">
      <circle cx="23" cy="30" r="12" />
      <circle cx="37" cy="30" r="12" />
      <path d="M 30 22 a 9 9 0 0 1 0 16" strokeOpacity="0.5" />
    </svg>
  );

  if (type === 'coin') return (
    <svg {...common} aria-hidden="true">
      <circle cx="30" cy="30" r="20" />
      <circle cx="30" cy="30" r="15" strokeOpacity="0.45" strokeDasharray="2 3" />
      <path d="M 30 19 l 3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" fill="var(--gold)" fillOpacity="0.3" />
    </svg>
  );

  if (type === 'scales') return (
    <svg {...common} aria-hidden="true">
      <path d="M 30 11 v 38 M 18 49 h 24" />
      <path d="M 12 22 h 36" strokeOpacity="0.7" />
      <path d="M 12 22 l -6 12 h 12 Z" />
      <path d="M 48 22 l -6 12 h 12 Z" />
      <circle cx="30" cy="11" r="2.4" fill="var(--gold)" stroke="none" />
    </svg>
  );

  // candle — personal, discreet consultation
  return (
    <svg {...common} aria-hidden="true">
      <path d="M 30 8 c -4 6 -6 9 -6 12 a 6 6 0 0 0 12 0 c 0 -3 -2 -6 -6 -12 Z" />
      <rect x="23" y="26" width="14" height="24" rx="2" />
      <path d="M 23 34 q 7 3 14 0" strokeOpacity="0.45" />
      <path d="M 18 52 h 24" strokeOpacity="0.5" />
    </svg>
  );
}

function Services({ onSelectService }) {
  const { t } = useI18n();
  return (
    <section id="services" className="section section-services">
      <div className="section-head">
        <div className="section-eyebrow latin">— II —</div>
        <h2 className="section-title display">{t.services.title}</h2>
        <Divider />
        <p className="section-sub">{t.services.sub}</p>
      </div>
      <div className="services-grid">
        {t.services.items.map((s, i) => (
          <article key={i} className={`service-card ${i === 1 ? 'service-featured' : ''}`}>
            <span className="service-index display" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="service-icon"><ServiceIcon type={SERVICE_ICONS[i]} /></div>
            {s.tag && <div className="service-tag display">{s.tag}</div>}
            <h3 className="service-title display">{s.title}</h3>
            <p className="service-desc">{s.desc}</p>
            <ul className="service-features">
              {s.features.map((f, j) => (
                <li key={j}>
                  <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                    <path d="M 6 0 L 7 5 L 12 6 L 7 7 L 6 12 L 5 7 L 0 6 L 5 5 Z"
                          fill="var(--gold)" />
                  </svg>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#booking"
              className="service-cta"
              onClick={(e) => {
                if (onSelectService) {
                  e.preventDefault();
                  onSelectService(i);
                }
              }}
            >
              {s.cta || t.services.cta}
            </a>
          </article>
        ))}
      </div>
      <p className="services-note">{t.services.note}</p>
    </section>
  );
}

// ── Oracle: Card of the Day ──────────────────────────────────────────────────
function Oracle() {
  const { t, lang } = useI18n();
  // Three face-down cards; user picks one, it flips
  const [picked, setPicked]   = useState(null);  // index 0/1/2
  const [card, setCard]       = useState(null);  // TAROT_DECK entry
  const [flipping, setFlipping] = useState(false);
  const flipTimer = useRef(null);
  const lastCard = useRef(null);

  // Never leave a pending flip timer running after unmount / reset
  useEffect(() => () => clearTimeout(flipTimer.current), []);

  const drawCard = (idx) => {
    if (picked !== null) return;
    // Draw a different card than the previous reading so a repeat never
    // looks like the deck didn't shuffle.
    let c;
    do {
      c = TAROT_DECK[Math.floor(Math.random() * TAROT_DECK.length)];
    } while (TAROT_DECK.length > 1 && c === lastCard.current);
    lastCard.current = c;

    setPicked(idx);
    setFlipping(true);
    setCard(c);
    clearTimeout(flipTimer.current);
    flipTimer.current = setTimeout(() => setFlipping(false), 900);
  };
  const reset = () => {
    clearTimeout(flipTimer.current);
    setFlipping(false);
    setPicked(null);
    setCard(null);
  };

  return (
    <section id="oracle" className="section section-oracle">
      <div className="section-head">
        <div className="section-eyebrow latin">— III —</div>
        <h2 className="section-title display">{t.oracle.title}</h2>
        <Divider />
        <p className="section-sub">{t.oracle.sub}</p>
      </div>

      <div className="oracle-stage">
        <div className="cards-row">
          {[0, 1, 2].map((i) => {
            const isPicked = picked === i;
            const isFaded  = picked !== null && !isPicked;
            return (
              <button
                key={i}
                className={`tarot-card ${isPicked ? 'card-picked' : ''} ${isFaded ? 'card-faded' : ''} ${flipping && isPicked ? 'card-flipping' : ''}`}
                onClick={() => drawCard(i)}
                disabled={picked !== null}
                aria-label={t.oracle.drawAria(t.oracle.cardNames[i])}
                aria-pressed={isPicked}
              >
                <div className="card-inner">
                  <div className="card-face card-face-back">
                    <CardBackArt />
                  </div>
                  <div className="card-face card-face-front">
                    {isPicked && card && <CardFaceArt num={card.num} name={card.name[lang]} />}
                  </div>
                </div>
                {!isPicked && (
                  <div className="card-hint display">
                    <span>{t.oracle.cardNames[i]}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="oracle-live" aria-live="polite" aria-atomic="true">
          {card && !flipping && (
            <div className="oracle-reveal reveal">
              <div className="reveal-eyebrow latin">{t.oracle.eyebrow}</div>
              <h3 className="reveal-title display">
                <span className="latin reveal-num">{card.num}</span>
                <span> · </span>
                <span>{card.name[lang]}</span>
              </h3>
              <div className="reveal-keys">{card.keywords[lang]}</div>
              <p className="reveal-text">{card.reading[lang]}</p>
              <button onClick={reset} className="btn btn-ghost btn-sm">
                {t.oracle.again}
              </button>
            </div>
          )}

          {!card && (
            <div className="oracle-prompt">
              <EyeGlyph />
              <p>{t.oracle.prompt}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { t, lang, dir } = useI18n();
  const items = t.voices.items;
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);
  const item = items[i % items.length];

  // Auto-advance
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % items.length), 8000);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <section id="voices" className="section section-voices">
      <div className="section-head">
        <div className="section-eyebrow latin">— IV —</div>
        <h2 className="section-title display">{t.voices.title}</h2>
        <Divider />
      </div>
      <div className="voices-stage">
        <div className="quote-mark display" aria-hidden="true">{lang === 'he' ? '״' : '“'}</div>
        <blockquote key={`${i}-${item.name}`} className="voice-quote reveal">
          <p className="voice-text">{item.text}</p>
          <footer className="voice-cite">
            <span className="voice-name display">{item.name}</span>
            <span className="voice-city">{item.city}</span>
          </footer>
        </blockquote>
        <div className="voice-controls">
          <button onClick={prev} className="voice-arrow" aria-label={t.voices.prev}>{dir === 'rtl' ? '›' : '‹'}</button>
          <div className="voice-dots">
            {items.map((_, k) => (
              <button key={k} className={`dot-btn ${k === i ? 'on' : ''}`}
                      onClick={() => setI(k)} aria-label={t.voices.dot(k + 1)} />
            ))}
          </div>
          <button onClick={next} className="voice-arrow" aria-label={t.voices.next}>{dir === 'rtl' ? '‹' : '›'}</button>
        </div>
      </div>
    </section>
  );
}

// ── Contact ──────────────────────────────────────────────────────────────────
function Contact({ phone, topicIndex }) {
  const { t, dir } = useI18n();
  // Topic options follow the language, so the select stores the option index
  const options = [...t.services.items.map((s) => s.topic), t.contact.topicOther];
  const [form, setForm] = useState({
    name: '',
    topic: String(topicIndex || 0),
    message: '',
  });

  // Automatically sync form topic when user selects a package from services
  useEffect(() => {
    setForm((prev) => ({ ...prev, topic: String(topicIndex || 0) }));
  }, [topicIndex]);
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!form.name || sent) return;

    const messageLines = [
      t.contact.waIntro,
      `${t.contact.waName}${form.name}`,
      `${t.contact.waService}${options[Number(form.topic)] || form.topic}`,
    ];
    if (form.message && form.message.trim()) {
      messageLines.push(`${t.contact.waDetails}${form.message.trim()}`);
    }

    const fullMessage = messageLines.join('\n');
    const targetPhone = (phone || '053-964-6269').replace(/[^\d]/g, '').replace(/^0/, '972');
    const waUrl = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodeURIComponent(fullMessage)}`;

    setSent(true);
    trackContactConversion('booking_form');
    // Direct navigation bypasses browser popup blockers on mobile and desktop.
    // The short delay lets the conversion beacon leave before the page unloads.
    setTimeout(() => { window.location.href = waUrl; }, 300);
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="contact" className="section section-contact">
      <div className="section-head">
        <div className="section-eyebrow latin">— V —</div>
        <h2 className="section-title display">{t.contact.title}</h2>
        <Divider />
        <p className="section-sub">{t.contact.sub}</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <div className="contact-card">
            <div className="contact-card-glow" />
            <div className="contact-row">
              <div className="contact-label latin">{t.contact.telephone}</div>
              {phone ? (
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="contact-value display">
                  {phone}
                </a>
              ) : (
                <span className="contact-value display contact-pending">{t.contact.pending}</span>
              )}
            </div>

            {phone && (
              <a href={`https://wa.me/${phone.replace(/[^\d]/g, '').replace(/^0/, '972')}`}
                 target="_blank" rel="noopener"
                 className="whatsapp-cta"
                 onClick={() => trackContactConversion('contact_card')}
                 aria-label={t.contact.waAria}>
                <span className="whatsapp-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32" width="22" height="22">
                    <path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-2c1.8 1 3.9 1.5 6.3 1.5 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-2 0-3.9-.5-5.5-1.5l-.4-.2-4.6 1.2 1.2-4.5-.3-.4C5.4 18 5 16.5 5 15c0-6.1 4.9-11 11-11s11 4.9 11 11-4.9 11-11 11zm6.1-8.2c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.5s1 2.9 1.1 3.1c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.1-.3-.2-.6-.4z" />
                  </svg>
                </span>
                <span className="whatsapp-text">
                  <span className="whatsapp-title display">{t.contact.waTitle}</span>
                  <span className="whatsapp-sub">{t.contact.waSub}</span>
                </span>
                <span className="whatsapp-arrow" aria-hidden="true">{dir === 'rtl' ? '←' : '→'}</span>
              </a>
            )}

            <div className="contact-note" dir={dir}>
              <span className="contact-note-label">{t.contact.remoteLabel}</span>
              <p>{t.contact.remoteNote}</p>
            </div>
          </div>
        </div>

        <form id="booking" className="contact-form" onSubmit={submit}>
          <label className="form-field">
            <span className="form-label">{t.contact.name}</span>
            <input
              type="text" required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder={t.contact.namePh} />
          </label>
          <label className="form-field">
            <span className="form-label">{t.contact.topic}</span>
            <select value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })}>
              {options.map((opt, k) => (
                <option key={k} value={String(k)}>{opt}</option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span className="form-label">{t.contact.message}</span>
            <textarea
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder={t.contact.messagePh} />
          </label>
          <button type="submit" className="btn btn-primary btn-block">
            {sent ? t.contact.submitting : t.contact.submit}
          </button>
          <p className="form-fine">{t.contact.fine}</p>
        </form>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const { t, lang, dir } = useI18n();
  const latin = lang !== 'he';
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className={`footer-brand display ${latin ? 'latin' : ''}`} dir={dir}>
          <SmallStar size={12} />
          <span>{t.brand.name}</span>
          <SmallStar size={12} />
        </div>
        <p className="footer-tag">{t.footer.tag}</p>
        <Divider width={180} />
        <p className="footer-disclaimer">
          <span className="footer-disclaimer-label">{t.footer.disclaimerLabel}</span>
          {t.footer.disclaimer}
        </p>
        <p className="footer-fine">
          © {new Date().getFullYear()} · {t.footer.fine}
        </p>
      </div>
    </footer>
  );
}

// ── App ──────────────────────────────────────────────────────────────────────
function App() {
  const [tw, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = useState(getInitialLang);
  const [topicIndex, setTopicIndex] = useState(0);

  const meta = LANGS[lang];
  const dict = I18N[lang];
  const ctx = useMemo(() => ({ lang, dir: meta.dir, t: dict, setLang, meta }), [lang]);

  // Mirror the language onto <html> (direction + lang), the document title and
  // the meta description, and remember the choice in localStorage.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', meta.dir);
    root.setAttribute('data-lang', lang);
    document.title = dict.meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', dict.meta.description);
    try { window.localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }, [lang, meta.dir, dict]);

  const handleSelectService = (index) => {
    setTopicIndex(index);
    // Land on the booking form itself, not the section heading above it, so the
    // package selector and inputs are already on screen when the scroll ends.
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Persistent placeholder content the user will fill — kept in tweaks so it
  // can be edited from the panel and survives reload
  const [details, setDetails] = useState({
    name: 'מרים',
    phone: '053-964-6269',
  });

  // Apply palette to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const [bg, gold, ink] = tw.palette;
    root.style.setProperty('--bg', bg);
    root.style.setProperty('--bg-2', shade(bg, 0.08));
    root.style.setProperty('--ink', ink);
    root.style.setProperty('--ink-soft', hexA(ink, 0.72));
    root.style.setProperty('--ink-faint', hexA(ink, 0.45));
    root.style.setProperty('--gold', gold);
    root.style.setProperty('--gold-soft', hexA(gold, 0.4));
    root.style.setProperty('--gold-faint', hexA(gold, 0.15));
    root.style.setProperty('--line', hexA(gold, 0.22));
    root.style.setProperty('--display-font', `'${tw.displayFont}', serif`);
  }, [tw.palette, tw.displayFont]);

  return (
    <LangContext.Provider value={ctx}>
    <div className="site">
      <StarField density={tw.starDensity} animated={tw.animatedStars} showMoon={tw.showMoon} />
      <Nav />
      <Hero layout={tw.heroLayout} />
      <About />
      <Services onSelectService={handleSelectService} />
      <Oracle />
      <Testimonials />
      <Contact phone={details.phone} topicIndex={topicIndex} />
      <Footer />

      {details.phone && (
        <a
          href={`https://wa.me/${details.phone.replace(/[^\d]/g, '').replace(/^0/, '972')}`}
          target="_blank"
          rel="noopener"
          className="whatsapp-float"
          onClick={() => trackContactConversion('floating_button')}
          aria-label={dict.contact.waAria}
          title={dict.contact.waTitle}
        >
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <path fill="currentColor" d="M16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.6 1.9 6.5L4 29l7.7-2c1.8 1 3.9 1.5 6.3 1.5 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-2 0-3.9-.5-5.5-1.5l-.4-.2-4.6 1.2 1.2-4.5-.3-.4C5.4 18 5 16.5 5 15c0-6.1 4.9-11 11-11s11 4.9 11 11-4.9 11-11 11zm6.1-8.2c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-2-1.8-2.3-.2-.3 0-.5.1-.6.1-.1.3-.4.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.7-1-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.5s1 2.9 1.1 3.1c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4 0-.1-.3-.2-.6-.4z" />
          </svg>
          <span className="whatsapp-float-pulse" aria-hidden="true" />
          <span className="whatsapp-float-label">{dict.wa.float}</span>
        </a>
      )}

      <TweaksPanel title="התאמה אישית">
        <TweakSection label="עיצוב">
          <TweakColor label="פלטה" value={tw.palette} options={PALETTES}
                      onChange={(v) => setTweak('palette', v)} />
          <TweakRadio label="פונט כותרת" value={tw.displayFont}
                      options={DISPLAY_FONTS}
                      onChange={(v) => setTweak('displayFont', v)} />
          <TweakRadio label="פריסת הירו" value={tw.heroLayout}
                      options={[
                        { value: 'centered', label: 'מרכזית' },
                        { value: 'split',    label: 'מפוצלת' },
                      ]}
                      onChange={(v) => setTweak('heroLayout', v)} />
        </TweakSection>
        <TweakSection label="אווירה">
          <TweakSlider label="צפיפות כוכבים" value={tw.starDensity}
                       min={20} max={160} step={5}
                       onChange={(v) => setTweak('starDensity', v)} />
          <TweakToggle label="ירח" value={tw.showMoon}
                       onChange={(v) => setTweak('showMoon', v)} />
          <TweakToggle label="כוכבים נוצצים" value={tw.animatedStars}
                       onChange={(v) => setTweak('animatedStars', v)} />
        </TweakSection>
        <TweakSection label="פרטי המקרא/ה">
          <TweakText label="שם" value={details.name}
                     onChange={(v) => setDetails({ ...details, name: v })} />
          <TweakText label="טלפון" value={details.phone}
                     onChange={(v) => setDetails({ ...details, phone: v })} />
        </TweakSection>
      </TweaksPanel>
    </div>
    </LangContext.Provider>
  );
}

// ── tiny color helpers ───────────────────────────────────────────────────────
function hexA(hex, a) {
  const h = hex.replace('#', '');
  const x = h.length === 3 ? h.split('').map(c => c+c).join('') : h;
  const r = parseInt(x.slice(0,2),16), g = parseInt(x.slice(2,4),16), b = parseInt(x.slice(4,6),16);
  return `rgba(${r},${g},${b},${a})`;
}
function shade(hex, amount) { // lighten by amount (0..1)
  const h = hex.replace('#', '');
  const x = h.length === 3 ? h.split('').map(c => c+c).join('') : h;
  const r = parseInt(x.slice(0,2),16), g = parseInt(x.slice(2,4),16), b = parseInt(x.slice(4,6),16);
  const ch = (n) => Math.round(n + (255 - n) * amount);
  const hex2 = (n) => n.toString(16).padStart(2, '0');
  return `#${hex2(ch(r))}${hex2(ch(g))}${hex2(ch(b))}`;
}

// Clear the pre-mount loader from index.html before React takes over.
document.querySelector('#root .boot')?.remove();
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
