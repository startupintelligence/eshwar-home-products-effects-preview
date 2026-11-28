import { Suspense, lazy, useState } from 'react';

const ShaderPreview = lazy(() => import('./ShaderPreview'));

const address = '119/1, Paddy Field Road, Perambur, Chennai, Tamil Nadu 600 011';
const directions = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);

function App() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  return (
    <main>
      <div className="preview-bar"><span>EXPERIMENTAL PREVIEW</span><span>Not connected to the live website</span></div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Eshwar Home Products home"><span className="mark">E</span><span>ESHWAR <small>HOME PRODUCTS</small></span></a>
        <nav aria-label="Main navigation"><a href="#approach">Approach</a><a href="#effects">Effects lab</a><a href="#visit">Visit store</a></nav>
        <a className="header-cta" href={directions} target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><i></i> A considered digital storefront</p>
          <h1>Everyday essentials.<br/><em>A warmer welcome.</em></h1>
          <p className="hero-intro">A visual direction study for Eshwar Home Products. Familiar, useful and thoughtfully presented, with a little motion where it adds meaning.</p>
          <div className="hero-actions"><a className="button button-dark" href={directions} target="_blank" rel="noreferrer">Visit our store <span>↗</span></a><a className="text-link" href="https://wa.me/919941209953" target="_blank" rel="noreferrer">Chat on WhatsApp <span>↗</span></a></div>
          <div className="hero-meta"><span>PERAMBUR, CHENNAI</span><span>MON–SAT · 9 AM–9 PM</span></div>
        </div>
        <div className="hero-art" aria-label="Decorative warm 3D gradient preview">
          <div className="art-grid"></div>
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="fallback-orb"><span></span></div>
          <div className="art-note"><b>01 / FORM & LIGHT</b><span>Subtle depth, never distraction.</span></div>
          {motionEnabled && <Suspense fallback={<div className="shader-loading">Preparing 3D preview…</div>}><ShaderPreview /></Suspense>}
          <button className="motion-toggle" onClick={() => setMotionEnabled(v => !v)}>{motionEnabled ? 'Turn motion off' : 'Enable 3D motion'} <span>{motionEnabled ? '−' : '+'}</span></button>
        </div>
      </section>

      <section className="principles" id="approach">
        <div className="section-kicker">THE DESIGN PRINCIPLE <span>02 — 04</span></div>
        <div className="principle-grid">
          <article><span className="number">01</span><h2>Useful first.</h2><p>Product discovery and store directions stay clear. Visual effects never compete with the customer's next step.</p></article>
          <article><span className="number">02</span><h2>Warm by nature.</h2><p>Espresso, aged brass and soft stone create a grounded retail identity rather than a generic tech aesthetic.</p></article>
          <article><span className="number">03</span><h2>Light on devices.</h2><p>Motion is optional, loads only after a tap, and has a calm static fallback for slower phones.</p></article>
        </div>
      </section>

      <section className="effects" id="effects">
        <div className="section-kicker">THE EFFECTS LAB <span>SELECTIVE EXPERIMENTS</span></div>
        <div className="effects-heading"><h2>Motion with<br/><em>a reason.</em></h2><p>Testing the open-source tools as isolated experiments. Nothing here changes the existing Eshwar website.</p></div>
        <div className="effect-list">
          <article className="effect-row"><div className="effect-index">A</div><div className="effect-info"><h3>ShaderGradient + React Three Fiber</h3><p>Interactive 3D gradient. Used only in the hero experiment and loaded on demand.</p><span className="status status-try">IN THIS PREVIEW</span></div><a href="https://github.com/ruucm/shadergradient" target="_blank" rel="noreferrer">Source ↗</a></article>
          <article className="effect-row"><div className="effect-index liquid-symbol">E</div><div className="effect-info"><h3>Liquid Logo</h3><p>Worth testing on a separate copy of the official mark. Keep the original logo unchanged for everyday branding.</p><span className="status">SEPARATE LOGO TEST</span></div><a href="https://collidingscopes.github.io/liquid-logo/" target="_blank" rel="noreferrer">Open tool ↗</a></article>
          <article className="effect-row"><div className="effect-index glass-symbol">◫</div><div className="effect-info"><h3>Liquid Glass JS</h3><p>Not included in this build. The WebGL and capture overhead is not justified for navigation or store actions.</p><span className="status status-skip">NOT RECOMMENDED</span></div><a href="https://github.com/dashersw/liquid-glass-js" target="_blank" rel="noreferrer">Source ↗</a></article>
          <article className="effect-row"><div className="effect-index three-symbol">3D</div><div className="effect-info"><h3>React Three Fiber</h3><p>Used as the 3D rendering foundation through ShaderGradient. No separate heavy 3D scene is added.</p><span className="status">UNDER THE HOOD</span></div><a href="https://github.com/pmndrs/react-three-fiber" target="_blank" rel="noreferrer">Source ↗</a></article>
        </div>
      </section>

      <section className="visit" id="visit">
        <div><p className="eyebrow"><i></i> FIND US IN PERAMBUR</p><h2>Come by.<br/><em>See it in person.</em></h2></div>
        <div className="visit-details"><p>{address}</p><p>Monday–Saturday · 9:00 AM–9:00 PM<br/>Sunday · Closed</p><div className="visit-actions"><a className="button button-light" href={directions} target="_blank" rel="noreferrer">Get directions ↗</a><a href="tel:+919941209953">+91 99412 09953</a></div></div>
      </section>

      <footer><a className="wordmark footer-mark" href="#top"><span className="mark">E</span><span>ESHWAR <small>HOME PRODUCTS</small></span></a><span>VISUAL EXPERIMENT · 2026</span><span>Independent preview. Production remains untouched.</span></footer>
    </main>
  );
}

export default App;