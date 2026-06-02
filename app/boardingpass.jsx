// BoardingPass — the campaign hero. EVA-native ticket card:
// white surface, 12px radius, subtle border, mono codes, perforated stub + barcode.
// variant: 'historic' (2022, muted, "ganó") | 'future' (2026, purple, actionable) | 'generic'

function Barcode({ color = 'var(--eva-neutral-900)', seed = 7 }) {
  // Deterministic pseudo-random bar widths so it reads like a real Code-128 strip.
  const bars = [];
  let x = 0;
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < 48 && x < 100; i++) {
    const w = 0.6 + rand() * 2.2;
    if (i % 2 === 0) bars.push(<rect key={i} x={x} y="0" width={w} height="40" fill={color} />);
    x += w + (i % 2 === 0 ? 0 : rand() * 1.6);
  }
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{ width: '100%', height: 38, display: 'block' }}>
      {bars}
    </svg>
  );
}

function PassField({ label, value, mono = true, align = 'left', accent }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, textAlign: align, minWidth: 0 }}>
      <span style={{
        fontFamily: 'var(--eva-font-sans)', fontSize: 9.5, fontWeight: 500,
        letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--eva-fg-3)',
      }}>{label}</span>
      <span style={{
        fontFamily: mono ? 'var(--eva-font-mono)' : 'var(--eva-font-sans)',
        fontSize: 15, fontWeight: 500, color: accent || 'var(--eva-neutral-900)',
        lineHeight: '20px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{value}</span>
    </div>
  );
}

function BoardingPass({
  variant = 'future',
  fromCode = 'EZE', fromCity = 'Buenos Aires',
  toCode = 'DOH', toCity = 'Doha',
  passenger = 'Mateo Giordano',
  date = '19 JUL 2026', flight = 'QR 0980', seat = '26A', boarding = '21:40',
  codeSize = 34,
  tag, footnote,
}) {
  const historic = variant === 'historic';
  const future = variant === 'future';

  // Future pass is the actionable one → purple ink + faint brand wash.
  const ink = future ? 'var(--eva-brand-primary-strong)' : 'var(--eva-neutral-900)';
  const routeInk = future ? 'var(--eva-brand-primary)' : 'var(--eva-neutral-900)';
  const border = future ? 'var(--eva-brand-primary)' : 'var(--eva-border-default)';
  const surface = future
    ? 'linear-gradient(180deg, #FBFAFF 0%, #FFFFFF 38%)'
    : '#FFFFFF';

  const notch = (side) => (
    <span style={{
      position: 'absolute', top: '50%', [side]: -9, transform: 'translateY(-50%)',
      width: 18, height: 18, borderRadius: '50%',
      background: 'var(--cab-frame-bg)',
      boxShadow: future ? 'inset 0 0 0 1px var(--eva-brand-primary)' : 'inset 0 0 0 1px var(--eva-border-default)',
    }} />
  );

  return (
    <div style={{
      position: 'relative',
      background: surface,
      border: `1px solid ${border}`,
      borderRadius: '24px',
      boxShadow: future ? '0 6px 18px rgba(67,0,210,0.13)' : 'var(--eva-shadow-2)',
      overflow: 'hidden',
      filter: historic ? 'saturate(0.92)' : 'none',
    }}>
      {/* celeste cábala thread along the top edge */}
      <div style={{
        height: 4, width: '100%',
        background: future
          ? 'linear-gradient(90deg, var(--cab-celeste) 0%, var(--cab-celeste) 38%, var(--eva-brand-primary) 38%, var(--eva-brand-primary) 100%)'
          : 'var(--cab-celeste)',
        opacity: historic ? 0.5 : 1,
      }} />

      {/* header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 16px 8px',
      }}>
        <DespegarLogo height={15} color={future ? 'var(--eva-brand-primary)' : 'var(--eva-neutral-800)'} />
        {tag && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            height: 22, padding: '0 9px', borderRadius: 'var(--eva-radius-pill)',
            fontFamily: 'var(--eva-font-sans)', fontSize: 10.5, fontWeight: 500,
            letterSpacing: '0.04em', textTransform: 'uppercase',
            background: future ? 'var(--eva-brand-primary-tint)' : 'rgba(117,170,219,0.16)',
            color: future ? 'var(--eva-brand-primary)' : 'var(--cab-celeste-ink)',
          }}>
            <StarMark size={11} color={future ? 'var(--eva-brand-primary)' : 'var(--cab-celeste-ink)'} />
            {tag}
          </span>
        )}
      </div>

      {/* route */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center',
        gap: 8, padding: '6px 16px 14px',
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontFamily: 'var(--eva-font-mono)', fontSize: codeSize, fontWeight: 600, lineHeight: `${Math.round(codeSize * 1.12)}px`, color: routeInk, letterSpacing: '0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fromCode}</div>
          <div style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12, color: 'var(--eva-fg-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{fromCity}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '0 2px' }}>
          <PlaneGlyph size={18} color={future ? 'var(--eva-brand-primary)' : 'var(--eva-fg-3)'} />
          <div style={{
            width: 44, height: 1, borderTop: `1.5px dashed ${future ? 'var(--eva-brand-primary-soft)' : 'var(--eva-border-strong)'}`,
          }} />
        </div>
        <div style={{ minWidth: 0, textAlign: 'right' }}>
          <div style={{ fontFamily: 'var(--eva-font-mono)', fontSize: codeSize, fontWeight: 600, lineHeight: `${Math.round(codeSize * 1.12)}px`, color: routeInk, letterSpacing: '0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{toCode}</div>
          <div style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12, color: 'var(--eva-fg-3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{toCity}</div>
        </div>
      </div>

      {/* perforation */}
      <div style={{ position: 'relative', height: 1, margin: '0 0' }}>
        <div style={{ borderTop: `1.5px dashed ${future ? 'var(--eva-brand-primary-soft)' : 'var(--eva-border-default)'}`, margin: '0 8px', opacity: 0.7 }} />
        {notch('left')}
        {notch('right')}
      </div>

      {/* stub details */}
      <div style={{ padding: '16px 16px 8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '14px 12px' }}>
          <PassField label="Pasajero" value={passenger} mono={false} accent={ink} />
          <PassField label="Fecha" value={date} accent={ink} align="right" />
        </div>

        <div style={{ marginTop: 16 }}>
          <Barcode color={future ? 'var(--eva-brand-primary-strong)' : 'var(--eva-neutral-900)'} seed={historic ? 11 : future ? 29 : 17} />
          <div style={{
            marginTop: 6, fontFamily: 'var(--eva-font-mono)', fontSize: 10,
            letterSpacing: '0.22em', color: 'var(--eva-fg-3)', textAlign: 'center',
          }}>{fromCode}{toCode} · {date.replace(/\s/g, '')}</div>
        </div>
      </div>

      {footnote && (
        <div style={{
          padding: '0 16px 14px', display: 'flex', alignItems: 'center', gap: 6,
          fontFamily: 'var(--eva-font-sans)', fontSize: 11.5, color: future ? 'var(--eva-brand-primary)' : 'var(--cab-celeste-ink)', fontWeight: 500,
        }}>
          {historic && <StarMark size={12} color="var(--cab-celeste-ink)" />}
          {footnote}
        </div>
      )}
    </div>
  );
}

Object.assign(window, { BoardingPass });
