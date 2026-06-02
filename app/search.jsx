// SearchWidget — mobile-native EVA flight search.
// Segmented product tabs + stacked fields + full-width CTA.
// Controlled via `data` (origin/destination/dates/pax) so CTAs can prefill it.

const { useState: useStateSearch, useRef: useRefSearch, useEffect: useEffectSearch } = React;

function SearchField({ icon, label, value, onChange, placeholder, highlight }) {
  const [focus, setFocus] = useStateSearch(false);
  return (
    <label style={{
      display: 'flex', alignItems: 'center', gap: 12,
      height: 56, padding: '0 14px',
      border: `1px solid ${focus ? 'var(--eva-border-focus)' : (highlight ? 'var(--eva-brand-primary-soft)' : 'var(--eva-border-default)')}`,
      borderWidth: focus ? 2 : 1,
      borderRadius: 'var(--eva-radius-md)',
      background: highlight && !focus ? 'rgba(67,0,210,0.03)' : 'var(--eva-bg-surface)',
      transition: 'border-color var(--eva-dur-base) var(--eva-ease-standard)',
      cursor: 'text',
    }}>
      <Icon name={icon} size={20} color={highlight ? 'var(--eva-brand-primary)' : 'var(--eva-fg-3)'} />
      <span style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        <span style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 11, fontWeight: 500, letterSpacing: '0.03em', textTransform: 'uppercase', color: 'var(--eva-fg-3)' }}>{label}</span>
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            border: 0, outline: 'none', background: 'transparent', padding: 0,
            fontFamily: 'var(--eva-font-sans)', fontSize: 15, fontWeight: 400,
            color: 'var(--eva-neutral-900)', width: '100%',
          }}
        />
      </span>
    </label>
  );
}

const SEARCH_TABS = [
  { id: 'vuelos', label: 'Vuelos', icon: 'flights' },
  { id: 'hoteles', label: 'Hoteles', icon: 'hotels' },
  { id: 'paquetes', label: 'Paquetes', icon: 'packages' },
  { id: 'autos', label: 'Autos', icon: 'cars' },
];

function SearchWidget({ data, onChange, prefilled = false, onSearch, ctaLabel = 'Buscar vuelos', flash = 0 }) {
  const [tab, setTab] = useStateSearch('vuelos');
  const set = (k, v) => onChange({ ...data, [k]: v });

  const swap = () => onChange({ ...data, origin: data.destination, destination: data.origin });

  // pulse the widget when CTA prefills it
  const ref = useRefSearch(null);
  useEffectSearch(() => {
    if (!flash || !ref.current) return;
    const el = ref.current;
    el.animate(
      [{ boxShadow: '0 0 0 0 rgba(67,0,210,0.35)' }, { boxShadow: '0 0 0 8px rgba(67,0,210,0)' }],
      { duration: 700, easing: 'cubic-bezier(0.4,0,0.2,1)' }
    );
  }, [flash]);

  return (
    <div ref={ref} style={{
      background: 'var(--eva-bg-surface)',
      border: '1px solid var(--eva-border-subtle)',
      borderRadius: 'var(--eva-radius-lg)',
      boxShadow: 'var(--eva-shadow-3)',
      padding: 16,
    }}>
      {/* product tabs */}
      <div style={{ display: 'flex', gap: 4, overflowX: 'auto', paddingBottom: 12, marginBottom: 14, borderBottom: '1px solid var(--eva-border-subtle)' }}>
        {SEARCH_TABS.map((t) => {
          const on = t.id === tab;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 7, flexShrink: 0,
              height: 36, padding: '0 13px', border: 0, borderRadius: 'var(--eva-radius-pill)',
              background: on ? 'var(--eva-brand-primary-tint)' : 'transparent',
              color: on ? 'var(--eva-brand-primary)' : 'var(--eva-fg-2)',
              fontFamily: 'var(--eva-font-sans)', fontSize: 13.5, fontWeight: 500, cursor: 'pointer',
              transition: 'background var(--eva-dur-fast) var(--eva-ease-standard)',
            }}>
              <Icon name={t.icon} size={17} color={on ? 'var(--eva-brand-primary)' : 'var(--eva-fg-3)'} />
              {t.label}
            </button>
          );
        })}
      </div>

      {prefilled && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12,
          padding: '8px 11px', borderRadius: 'var(--eva-radius-md)',
          background: 'var(--eva-brand-primary-tint)',
        }}>
          <StarMark size={13} color="var(--eva-brand-primary)" />
          <span style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12.5, fontWeight: 500, color: 'var(--eva-brand-primary-strong)' }}>
            Cargamos tu cábala 2022. Editá lo que quieras.
          </span>
        </div>
      )}

      {/* origin / destination with swap */}
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <SearchField icon="flights" label="Origen" value={data.origin} onChange={(v) => set('origin', v)} placeholder="¿Desde dónde salís?" highlight={prefilled} />
        <SearchField icon="location" label="Destino" value={data.destination} onChange={(v) => set('destination', v)} placeholder="¿A dónde vas?" highlight={prefilled} />
        <button onClick={swap} aria-label="Intercambiar origen y destino" style={{
          position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
          width: 34, height: 34, borderRadius: '50%', cursor: 'pointer',
          background: 'var(--eva-bg-surface)', border: '1px solid var(--eva-border-default)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
          boxShadow: 'var(--eva-shadow-1)',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M7 4v13M7 17l-3-3M7 17l3-3M17 20V7M17 7l-3 3M17 7l3 3" stroke="var(--eva-fg-2)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
        <SearchField icon="calendar" label="Fechas" value={data.dates} onChange={(v) => set('dates', v)} placeholder="Ida y vuelta" highlight={prefilled} />
        <SearchField icon="user" label="Pasajeros" value={data.pax} onChange={(v) => set('pax', v)} placeholder="1 adulto" />
      </div>

      <button onClick={onSearch} style={{
        width: '100%', height: 52, marginTop: 14, border: 0, borderRadius: 'var(--eva-radius-md)',
        background: 'var(--eva-brand-primary)', color: 'var(--eva-fg-on-brand)',
        fontFamily: 'var(--eva-font-sans)', fontSize: 16, fontWeight: 500, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
        transition: 'background var(--eva-dur-base) var(--eva-ease-standard)',
      }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--eva-brand-primary-strong)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--eva-brand-primary)')}>
        <Icon name="search" size={19} color="#fff" />
        {ctaLabel}
      </button>
    </div>
  );
}

Object.assign(window, { SearchWidget });
