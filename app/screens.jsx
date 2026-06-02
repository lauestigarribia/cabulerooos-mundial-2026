// Screens: header, how-it-works, final CTA, and the two landing versions.

const { useState: useStateScr, useRef: useRefScr, useCallback: useCbScr } = React;

function findScrollParent(el) {
  let node = el ? el.parentElement : null;
  while (node) {
    const oy = getComputedStyle(node).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight) return node;
    node = node.parentElement;
  }
  return null;
}

function smoothScrollTo(target, offset = 16) {
  const sc = findScrollParent(target);
  if (!sc) return;
  const top = target.offsetTop - offset;
  const start = sc.scrollTop;
  const dist = top - start;
  const t0 = performance.now();
  const dur = 520;
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    sc.scrollTop = start + dist * e;
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ── buttons ───────────────────────────────────────────────
function PrimaryBtn({ children, onClick, icon }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', height: 52, border: 0, borderRadius: '99px',
      background: 'var(--eva-brand-primary)', color: 'var(--eva-fg-on-brand)',
      fontFamily: 'var(--eva-font-sans)', fontSize: 16, fontWeight: 500, cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
      transition: 'background var(--eva-dur-base) var(--eva-ease-standard)',
    }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--eva-brand-primary-strong)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--eva-brand-primary)')}>
      {icon}
      {children}
    </button>
  );
}

function SecondaryBtn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', height: 52, borderRadius: '99px',
      background: 'var(--eva-bg-surface)', color: 'var(--eva-brand-primary)',
      border: '1px solid var(--eva-brand-primary)',
      fontFamily: 'var(--eva-font-sans)', fontSize: 16, fontWeight: 500, cursor: 'pointer',
      transition: 'background var(--eva-dur-fast) var(--eva-ease-standard)',
    }}
      onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--eva-brand-primary-tint)')}
      onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--eva-bg-surface)')}>
      {children}
    </button>
  );
}

// ── header ────────────────────────────────────────────────
// Non-positioned so the frame's status bar (z-index 10) renders over the
// safe-area; logo + chip start below the status bar / Dynamic Island.
function CabHeader({ banner }) {
  return (
    <div>
      <div style={{
        paddingTop: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '50px 16px 12px', background: 'var(--eva-bg-surface)',
        borderBottom: '1px solid var(--eva-border-subtle)',
      }}>
        <DespegarLogo height={17} />
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 10px',
          borderRadius: 'var(--eva-radius-pill)', background: 'var(--eva-bg-surface-alt)',
          border: '1px solid var(--eva-border-subtle)',
        }}>
          <StarMark size={11} color="var(--cab-celeste-ink)" />
          <span style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12, fontWeight: 500, color: 'var(--eva-fg-2)', letterSpacing: '0.01em' }}>Cabulerooos</span>
        </span>
      </div>
      {banner && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          padding: '8px 16px', background: 'var(--cab-celeste-band)',
        }}>
          <StarMark size={12} color="#fff" />
          <span style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12.5, fontWeight: 500, color: '#fff', letterSpacing: '0.01em' }}>{banner}</span>
        </div>
      )}
    </div>
  );
}

// ── how it works ──────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: '1', t: 'Recordá tu cábala', d: 'Ese viaje que hiciste en 2022, cuando salimos campeones.' },
    { n: '2', t: 'Repetí la ruta', d: 'Mismo origen, mismo destino. La magia está en repetir.' },
    { n: '3', t: 'Sellá el bi', d: 'Reservá, viajá y mantené la racha bien viva.' },
  ];
  return (
    <section style={{ padding: '4px 16px' }}>
      <h2 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 18, fontWeight: 500, color: 'var(--eva-fg-1)', margin: '0 0 12px' }}>Cómo funciona la cábala</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((s) => (
          <div key={s.n} style={{
            display: 'flex', gap: 13, alignItems: 'flex-start',
            background: 'var(--eva-bg-surface)', border: '1px solid var(--eva-border-subtle)',
            borderRadius: 'var(--eva-radius-lg)', padding: 14,
          }}>
            <span style={{
              width: 30, height: 30, flexShrink: 0, borderRadius: '50%',
              background: 'var(--eva-brand-primary-tint)', color: 'var(--eva-brand-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--eva-font-mono)', fontSize: 14, fontWeight: 600,
            }}>{s.n}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 15, fontWeight: 500, color: 'var(--eva-fg-1)' }}>{s.t}</div>
              <div style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 13, lineHeight: '18px', color: 'var(--eva-fg-2)', marginTop: 2, textWrap: 'pretty' }}>{s.d}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── repeat connector between 2022 & 2026 passes ───────────
function RepeatConnector({ onClick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '-2px 0' }}>
      <div style={{ width: 0, height: 14, borderLeft: '2px dotted var(--eva-brand-primary-soft)' }} />
      <button onClick={onClick} style={{
        display: 'inline-flex', alignItems: 'center', gap: 7, height: 34, padding: '0 14px',
        borderRadius: 'var(--eva-radius-pill)', cursor: 'pointer',
        background: 'var(--eva-brand-primary)', color: '#fff', border: 0,
        fontFamily: 'var(--eva-font-sans)', fontSize: 12.5, fontWeight: 500, letterSpacing: '0.02em',
        boxShadow: '0 4px 12px rgba(67,0,210,0.22)',
      }}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path d="M20 11a8 8 0 1 0-2.3 5.7M20 11V5m0 6h-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Repetir en 2026
      </button>
      <div style={{ width: 0, height: 14, borderLeft: '2px dotted var(--eva-brand-primary-soft)' }} />
    </div>
  );
}

// ── final CTA strip ───────────────────────────────────────
function FinalCTA({ title, sub, cta, onClick }) {
  return (
    <section style={{ padding: '8px 16px 4px' }}>
      <div style={{
        position: 'relative', overflow: 'hidden',
        background: 'var(--eva-brand-primary)', borderRadius: 'var(--eva-radius-xl)',
        padding: '22px 18px',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'linear-gradient(90deg, var(--cab-celeste) 0%, var(--cab-celeste) 50%, rgba(255,255,255,0.25) 50%)' }} />
        <h2 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 21, fontWeight: 500, lineHeight: '27px', color: '#fff', margin: 0, textWrap: 'balance' }}>{title}</h2>
        <p style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 13.5, lineHeight: '19px', color: 'rgba(255,255,255,0.85)', margin: '8px 0 16px', textWrap: 'pretty' }}>{sub}</p>
        <button onClick={onClick} style={{
          width: '100%', height: 50, border: 0, borderRadius: 'var(--eva-radius-md)',
          background: '#fff', color: 'var(--eva-brand-primary-strong)',
          fontFamily: 'var(--eva-font-sans)', fontSize: 15.5, fontWeight: 500, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <StarMark size={14} color="var(--cab-celeste-ink)" />
          {cta}
        </button>
      </div>
    </section>
  );
}

Object.assign(window, { findScrollParent, smoothScrollTo, PrimaryBtn, SecondaryBtn, CabHeader, HowItWorks, RepeatConnector, FinalCTA });
