// Shared EVA UI helpers for Cabulerooos.
// Icons & logo are recolored via CSS mask (source SVGs use currentColor/black,
// so an <img> can't tint them — mask + background-color does).

function Icon({ name, size = 20, color = 'var(--eva-fg-2)', style = {} }) {
  const data = (window.CAB_SVG || {})[name];
  if (!data) return <span style={{ display: 'inline-block', width: size, height: size }} />;
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={data.vb}
      style={{ display: 'inline-block', flexShrink: 0, color, fill: 'currentColor', ...style }}
      dangerouslySetInnerHTML={{ __html: data.inner }}
    />
  );
}

function DespegarLogo({ height = 18, color = 'var(--eva-brand-primary)', style = {} }) {
  const data = window.CAB_LOGO || { vb: '0 0 390 75', inner: '' };
  return (
    <svg
      role="img"
      aria-label="Despegar"
      height={height}
      width={height * (390 / 75)}
      viewBox={data.vb}
      style={{ display: 'inline-block', flexShrink: 0, color, fill: 'currentColor', ...style }}
      dangerouslySetInnerHTML={{ __html: data.inner }}
    />
  );
}

// Small champion-star glyph used as the discreet "cábala" mark.
function StarMark({ size = 13, color = 'var(--cab-celeste)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M12 2.5l2.7 5.9 6.4.7-4.8 4.3 1.3 6.3L12 16.9 6.4 19.7l1.3-6.3-4.8-4.3 6.4-.7L12 2.5z"
        fill={color}
      />
    </svg>
  );
}

// Tiny airplane glyph for the route line.
function PlaneGlyph({ size = 16, color = 'var(--eva-fg-3)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path
        d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L11 19v-5.5L21 16z"
        fill={color}
      />
    </svg>
  );
}

Object.assign(window, { Icon, DespegarLogo, StarMark, PlaneGlyph });
