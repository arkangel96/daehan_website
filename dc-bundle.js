/* Bundled Design Components so pages work over file:// (no local server required). */
(function () {
  function blob(text) {
    return new Blob([text], { type: "text/html" });
  }

  window.__resourceBlobs = Object.assign(window.__resourceBlobs || {}, {
    "./NavHeader.dc.html": blob(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"><\/script>
</head>
<body>
<x-dc>
<helmet>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin=""/>
  <link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@200;300;400;500;600;700&display=swap" rel="stylesheet"/>
</helmet>
<header style="position:fixed;left:0;right:0;top:0;z-index:100;height:84px;display:flex;align-items:center;background:{{ headerBg }};backdrop-filter:{{ headerBlur }};-webkit-backdrop-filter:{{ headerBlur }};border-bottom:{{ headerBorder }};transition:background .3s cubic-bezier(.22,1,.36,1),backdrop-filter .3s cubic-bezier(.22,1,.36,1),border-color .3s cubic-bezier(.22,1,.36,1);font-family:'Libre Franklin',system-ui,sans-serif;">
  <div style="width:100%;max-width:1280px;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
    <a href="index.dc.html" style="display:flex;flex-direction:column;color:#fff;line-height:1;">
      <span style="font-size:20px;font-weight:200;letter-spacing:.05em;">DAEHAN <span style="color:#C9820A;">ENGINEERS</span></span>
      <span style="font-size:9px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-top:4px;">Process Engineering Consultancy</span>
    </a>
    <nav style="display:flex;align-items:center;gap:28px;flex-wrap:wrap;">
      <sc-for list="{{ items }}" as="item" hint-placeholder-count="7">
        <a href="{{ item.href }}" style="color:{{ item.linkColor }};font-size:13px;font-weight:400;letter-spacing:.05em;padding:8px 0;position:relative;border-bottom:{{ item.underline }};">{{ item.label }}</a>
      </sc-for>
    </nav>
    <a href="contact.dc.html" style="display:inline-flex;align-items:center;gap:8px;color:#fff;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;border:1px solid rgba(255,255,255,.3);padding:10px 18px;border-radius:2px;white-space:nowrap;" style-hover="background:#C9820A;border-color:#C9820A;">Discuss Your Project</a>
  </div>
</header>

</x-dc>
<script type="text/x-dc" data-dc-script>
class Component extends DCLogic {
  state = { scrolled: false };

  componentDidMount() {
    this.onScroll = () => {
      const isScrolled = window.scrollY > 80;
      if (isScrolled !== this.state.scrolled) this.setState({ scrolled: isScrolled });
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll);
  }

  renderVals() {
    const transparent = this.props.transparent ?? false;
    const solidLook = !transparent || this.state.scrolled;

    const navItems = [
      { href: 'index.dc.html', label: 'Home', key: 'home' },
      { href: 'about.dc.html', label: 'About', key: 'about' },
      { href: 'services.dc.html', label: 'Services', key: 'services' },
      { href: 'industries.dc.html', label: 'Industries', key: 'industries' },
      { href: 'experience.dc.html', label: 'Experience', key: 'experience' },
      { href: 'capabilities.dc.html', label: 'Capabilities', key: 'capabilities' },
      { href: 'contact.dc.html', label: 'Contact', key: 'contact' },
    ];
    const current = this.props.currentPage ?? 'home';
    const items = navItems.map(it => {
      const active = it.key === current;
      return {
        ...it,
        linkColor: active ? '#ffffff' : 'rgba(255,255,255,.68)',
        underline: active ? '1px solid #C9820A' : '1px solid transparent',
      };
    });

    return {
      headerBg: solidLook ? 'rgba(8,26,51,0.92)' : 'transparent',
      headerBlur: solidLook ? 'blur(12px)' : 'none',
      headerBorder: solidLook ? '1px solid rgba(255,255,255,0.10)' : '1px solid transparent',
      items,
    };
  }
}

<\/script>
</body>
</html>`),

    "./SiteFooter.dc.html": blob(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"><\/script>
</head>
<body>
<x-dc>
<footer style="background:#081A33;color:rgba(255,255,255,.62);padding:64px 0 32px;font-family:'Libre Franklin',system-ui,sans-serif;font-size:13px;">
  <div style="width:100%;max-width:1280px;margin:0 auto;padding:0 24px;">
    <div style="display:grid;grid-template-columns:2fr 1fr 1fr 1.2fr;gap:48px;margin-bottom:48px;">
      <div>
        <div style="color:#fff;font-size:18px;font-weight:200;letter-spacing:.05em;margin-bottom:14px;">DAEHAN <span style="color:#C9820A;">ENGINEERS</span></div>
        <p style="color:rgba(255,255,255,.55);max-width:34ch;font-size:13px;line-height:1.6;margin:0;">Independent process engineering consultancy for oil and gas, refinery and petrochemical facilities.</p>
      </div>
      <div>
        <h5 style="color:#fff;font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;margin:0 0 18px;">Company</h5>
        <div style="display:grid;gap:10px;">
          <a href="about.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">About</a>
          <a href="experience.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">Experience</a>
          <a href="capabilities.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">Capabilities</a>
        </div>
      </div>
      <div>
        <h5 style="color:#fff;font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;margin:0 0 18px;">Practice</h5>
        <div style="display:grid;gap:10px;">
          <a href="services.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">Services</a>
          <a href="industries.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">Industries</a>
          <a href="contact.dc.html" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">Contact</a>
        </div>
      </div>
      <div>
        <h5 style="color:#fff;font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;margin:0 0 18px;">Contact</h5>
        <div style="display:grid;gap:10px;">
          <a href="mailto:contact@daehanengineers.com" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">contact@daehanengineers.com</a>
          <a href="tel:+821083670955" style="color:rgba(255,255,255,.62);" style-hover="color:#E0A23C;">+82 10-8367-0955</a>
          <span>daehanengineers.com</span>
          <span>Geumcheon-gu, Seoul, South Korea</span>
        </div>
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:32px;border-top:1px solid rgba(255,255,255,.10);font-size:12px;color:rgba(255,255,255,.40);flex-wrap:wrap;gap:12px;">
      <span>© 2026 Daehan Engineers.</span>
      <span>Process Engineering Consultancy</span>
    </div>
  </div>
</footer>

</x-dc>
</body>
</html>`),

    "./PageHero.dc.html": blob(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script src="./support.js"><\/script>
</head>
<body>
<x-dc>
<section style="background:#081A33;color:#fff;padding:180px 24px 72px;font-family:'Libre Franklin',system-ui,sans-serif;">
  <div style="width:100%;max-width:1280px;margin:0 auto;">
    <span style="font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:#C9820A;">{{ eyebrow }}</span>
    <h1 style="font-size:clamp(36px,4.6vw,56px);font-weight:200;letter-spacing:-.01em;line-height:1.08;margin:18px 0 20px;color:#fff;">{{ title }}</h1>
    <p style="font-size:17px;font-weight:300;line-height:1.6;color:rgba(255,255,255,.62);max-width:64ch;margin:0;">{{ subtitle }}</p>
  </div>
</section>

</x-dc>
<script type="text/x-dc" data-dc-script data-props="{&quot;eyebrow&quot;:{&quot;editor&quot;:&quot;text&quot;,&quot;default&quot;:&quot;Section&quot;,&quot;tsType&quot;:&quot;string&quot;},&quot;title&quot;:{&quot;editor&quot;:&quot;text&quot;,&quot;default&quot;:&quot;Page Title&quot;,&quot;tsType&quot;:&quot;string&quot;},&quot;subtitle&quot;:{&quot;editor&quot;:&quot;text&quot;,&quot;default&quot;:&quot;Supporting description.&quot;,&quot;tsType&quot;:&quot;string&quot;}}"><\/script>
</body>
</html>`),
  });

  // Skip SRI on CDN scripts (file:// + integrity often fails) and skip
  // fetch(location.href) during boot when opening pages as local files.
  window.__resources = Object.assign(window.__resources || {}, {
    "https://unpkg.com/react@18.3.1/umd/react.production.min.js":
      "https://unpkg.com/react@18.3.1/umd/react.production.min.js",
    "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js":
      "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js",
    "https://unpkg.com/@babel/standalone@7.29.0/babel.min.js":
      "https://unpkg.com/@babel/standalone@7.29.0/babel.min.js",
  });
})();
