// VersionA (logged-in, personalized) & VersionB (logged-out, generic).
// VersionA supports two hero treatments via `hero`: 'plain' | 'photo'.

const { useState: useStateV, useRef: useRefV } = React;

// Transparent header for the photo hero (white logo + white campaign chip).
function PhotoHeader() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '48px 16px 0', position: 'relative', zIndex: 2
    }}>
      <DespegarLogo height={17} color="#fff" />
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 10px',
        borderRadius: 'var(--eva-radius-pill)', background: 'rgba(255,255,255,0.16)',
        border: '1px solid rgba(255,255,255,0.28)', backdropFilter: 'blur(8px)'
      }}>
        <StarMark size={11} color="#fff" />
        <span style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 12, fontWeight: 500, color: '#fff', letterSpacing: '0.01em' }}>Cabulerooos</span>
      </span>
    </div>);

}

// ── Version A — logged in ─────────────────────────────────
function VersionA({ cfg, hero = 'plain' }) {
  const widgetRef = useRefV(null);
  const [flash, setFlash] = useStateV(0);
  const cabala = {
    origin: `Buenos Aires (${cfg.fromCode})`,
    destination: `${cfg.toCity} (${cfg.toCode})`,
    dates: cfg.dates2026,
    pax: '1 adulto'
  };
  const [data, setData] = useStateV(cabala);
  const [prefilled, setPrefilled] = useStateV(true);

  const repeat = () => {
    setData(cabala);
    setPrefilled(true);
    setFlash((f) => f + 1);
    if (widgetRef.current) smoothScrollTo(widgetRef.current);
  };
  const newTrip = () => {
    setData({ origin: `Buenos Aires (${cfg.fromCode})`, destination: '', dates: '', pax: '1 adulto' });
    setPrefilled(false);
    if (widgetRef.current) smoothScrollTo(widgetRef.current);
  };

  // Single 2022 boarding pass — the one hero element.
  const pass =
  <BoardingPass
    variant="historic"
    fromCode="{origen}" fromCity="{ciudad_origen}"
    toCode="{destino}" toCity="{ciudad_destino}"
    passenger="{nombre}" date="{fecha}" codeSize={20} />;


  const photo = hero === 'photo';

  return (
    <div style={{ background: 'var(--cab-frame-bg)', minHeight: '100%', paddingBottom: 28 }}>
      {photo ?
      // ── photo hero: full-bleed image, white headline, pass floats over it
      <React.Fragment>
          <div style={{
          position: 'relative', minHeight: 372, display: 'flex', flexDirection: 'column',
          overflow: 'hidden', background: '#170D33'
        }}>
            <image-slot
            id="hero-a-photo"
            class="cab-hero-slot"
            fit="cover"
            src="assets/hero-argentina.webp"
            placeholder="Arrastrá una foto del Mundial 2022"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
          </image-slot>
            <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'linear-gradient(180deg, rgba(20,10,45,0.55) 0%, rgba(20,10,45,0.05) 28%, rgba(20,10,45,0.42) 58%, rgba(20,10,45,0.90) 100%)'
          }}></div>
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ flex: 1, minHeight: 14 }}></div>
              <div style={{ padding: '0 16px 96px' }}>
                <h1 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 29, fontWeight: 500, lineHeight: '34px', color: '#fff', margin: 0, letterSpacing: '-0.01em', textWrap: 'balance', textShadow: '0 2px 6px rgba(0,0,0,0.55), 0 1px 24px rgba(0,0,0,0.45)' }}>
                  {'{Nombre}'}, repetí tu cábala del 2022
                </h1>
                <p style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 15, lineHeight: '21px', color: 'rgba(255,255,255,0.95)', margin: '10px 0 0', textWrap: 'pretty', textShadow: '0 1px 4px rgba(0,0,0,0.6), 0 1px 16px rgba(0,0,0,0.4)' }}>Planeá el viaje que sacó campeón a la selección.

              </p>
              </div>
            </div>
          </div>
          <section style={{ padding: '0 16px 6px', marginTop: -80, position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column' }}>
            {pass}
          </section>
        </React.Fragment> :

      // ── plain hero
      <React.Fragment>
          <section style={{ padding: '60px 16px 8px' }}>
            <h1 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 28, fontWeight: 500, lineHeight: '33px', color: 'var(--eva-fg-1)', margin: 0, letterSpacing: '-0.01em', textWrap: 'balance' }}>
              {'{Nombre}'}, repetí tu cábala del 2022
            </h1>
            <p style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 15, lineHeight: '21px', color: 'var(--eva-fg-2)', margin: '10px 0 0', textWrap: 'pretty' }}>Planeá el viaje que sacó campeón a la selección.

          </p>
          </section>
          <section style={{ padding: '14px 16px 6px', display: 'flex', flexDirection: 'column' }}>
            {pass}
          </section>
        </React.Fragment>
      }

      {/* CTAs */}
      <section style={{ padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryBtn onClick={repeat} icon={<Icon name="search" size={19} color="#fff" />}>Repetir búsqueda</PrimaryBtn>
        <SecondaryBtn onClick={newTrip}>Planear nuevo viaje</SecondaryBtn>
      </section>

      {/* search widget */}
      <section ref={widgetRef} style={{ padding: '16px 16px 4px' }}>
        <h2 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 18, fontWeight: 500, color: 'var(--eva-fg-1)', margin: '0 0 12px' }}>Tu búsqueda</h2>
        <SearchWidget data={data} onChange={setData} prefilled={prefilled} flash={flash} ctaLabel="Buscar vuelos" onSearch={() => {}} />
      </section>
    </div>);

}

// ── Version B — sin datos (generic, same structure as Version A · Option 2) ──
function VersionB({ cfg }) {
  const widgetRef = useRefV(null);
  const [data, setData] = useStateV({ origin: '', destination: '', dates: '', pax: '1 adulto' });

  const plan = () => {if (widgetRef.current) smoothScrollTo(widgetRef.current);};

  // Generic "para toda la hinchada" pass — football wordplay instead of real data.
  const pass =
  <BoardingPass
    variant="historic"
    fromCode="VOS" fromCity="Donde estés"
    toCode="TC" toCity="Tu cábala"
    passenger="Hincha de Argentina" date="Junio 2026" codeSize={30} />;


  return (
    <div style={{ background: 'var(--cab-frame-bg)', minHeight: '100%', paddingBottom: 28 }}>
      {/* photo hero: full-bleed image, white headline, pass floats over it */}
      <div style={{
        position: 'relative', minHeight: 372, display: 'flex', flexDirection: 'column',
        overflow: 'hidden', background: '#170D33'
      }}>
        <image-slot
          id="hero-b-photo"
          class="cab-hero-slot"
          fit="cover"
          src="assets/hero-argentina.webp"
          placeholder="Arrastrá una foto del Mundial 2022"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        </image-slot>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'linear-gradient(180deg, rgba(20,10,45,0.55) 0%, rgba(20,10,45,0.05) 28%, rgba(20,10,45,0.42) 58%, rgba(20,10,45,0.90) 100%)'
        }}></div>
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ flex: 1, minHeight: 14 }}></div>
          <div style={{ padding: '0 16px 96px' }}>
            <h1 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 29, fontWeight: 500, lineHeight: '34px', color: '#fff', margin: 0, letterSpacing: '-0.01em', textWrap: 'balance', textShadow: '0 2px 6px rgba(0,0,0,0.55), 0 1px 24px rgba(0,0,0,0.45)' }}>Repetí tu cábala del 2022

            </h1>
            <p style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 15, lineHeight: '21px', color: 'rgba(255,255,255,0.95)', margin: '10px 0 0', textWrap: 'pretty', textShadow: '0 1px 4px rgba(0,0,0,0.6), 0 1px 16px rgba(0,0,0,0.4)' }}>Planeá el viaje que sacó campeón a la selección.

            </p>
          </div>
        </div>
      </div>
      <section style={{ padding: '0 16px 6px', marginTop: -80, position: 'relative', zIndex: 3, display: 'flex', flexDirection: 'column' }}>
        {pass}
      </section>

      {/* CTAs */}
      <section style={{ padding: '16px 16px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <PrimaryBtn onClick={plan} icon={<Icon name="search" size={19} color="#fff" />}>Repetir mi cábala</PrimaryBtn>
        <SecondaryBtn onClick={plan}>Planear nuevo viaje</SecondaryBtn>
      </section>

      {/* search widget */}
      <section ref={widgetRef} style={{ padding: '16px 16px 4px' }}>
        <h2 style={{ fontFamily: 'var(--eva-font-sans)', fontSize: 18, fontWeight: 500, color: 'var(--eva-fg-1)', margin: '0 0 12px' }}>Tu búsqueda</h2>
        <SearchWidget data={data} onChange={setData} prefilled={false} ctaLabel="Buscar vuelos" onSearch={() => {}} />
      </section>
    </div>);

}

Object.assign(window, { VersionA, VersionB });