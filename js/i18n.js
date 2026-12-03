/* ============================================================
   i18n: русский текст берётся прямо из разметки (data-i18n / data-i18n-html),
   английские значения — в словаре ниже. Язык хранится в localStorage,
   можно открыть сразу на нужном языке: index.html?lang=en
   ============================================================ */
(function () {
  const EN = {
    'nav.about': 'About', 'nav.works': 'Works', 'nav.services': 'Services', 'nav.exp': 'Experience', 'nav.contact': 'Contact', 'nav.cta': "Let's talk",

    'hero.badge': 'Available for work',
    'hero.by': 'Graphic Design by',
    'hero.tag': 'visuals that work',
    'hero.lead': "I help businesses solve problems<br>and stand out from the competition.",
    'hero.btn1': 'View my work', 'hero.btn2': 'About me', 'hero.scroll': 'Scroll',

    'mq.1': 'Identity & branding', 'mq.2': 'Logo design', 'mq.3': 'Presentation design', 'mq.4': 'Advertising banners', 'mq.5': 'Landing pages', 'mq.6': 'Marketplace infographics',

    'about.eyebrow': 'About me',
    'about.title': "I'm Elena — a graphic designer",
    'about.p2': 'My work is built on open communication, deep immersion in the project and attention to detail. By combining classic design principles with modern technologies and AI-powered tools, I create visual solutions that look current, serve business goals and adapt easily to different formats.',
    'about.p3': "I'd be happy to join your project — from developing a brand's visual identity to individual advertising and digital materials.",
    'about.s1': 'years of experience', 'about.s2': 'areas of work', 'about.s3': 'completed projects',

    'works.eyebrow': 'Selected works',
    'works.title': 'Design that<br>works for business',

    'rb.title': 'Brand<br>identity',
    'rb.sub': 'Identity for a sports club.',
    'rb.t1': 'Task', 'rb.d1': 'Create a dynamic, recognizable visual style that reflects the energy of sport and movement.',
    'rb.t2': 'Concept', 'rb.d2': 'The identity is built on dynamics, speed and growth. Expressive graphics and composition shape a modern, energetic character for the brand.',
    'rb.t3': 'Solution', 'rb.d3': 'Dynamics is conveyed through contrasting typography, rhythmic compositions and motion graphics. All elements are combined into a flexible system for digital and advertising media.',

    'logo.lead': 'Logo design for brands across different niches.',

    'pr.title': 'Presentation<br>design',
    'pr.t1': 'Investor pitch decks:', 'pr.d1': 'persuasive presentations to attract funding.',
    'pr.t2': 'For internal use:', 'pr.d2': 'clear materials for meetings, strategy sessions and employee training.',
    'pr.t3': 'For sales & marketing:', 'pr.d3': 'client slides that highlight the benefits of the product.',
    'pr.t4': 'For events:', 'pr.d4': 'vivid presentations for talks, products and discussions.',

    'ld.title': 'Landing page<br>design',
    'ld.t1': 'High-converting layouts:', 'ld.d1': 'clean visual hierarchy and thoughtful calls to action (CTA) that lead the user from the first visit to the target action without distractions.',
    'ld.t2': 'Bold visual identity:', 'ld.d2': "expressive typography, color palettes and composition that reflect the brand's character and make the page instantly memorable.",

    'mk.title': 'Marketing &<br>advertising design',
    'mk.t1': 'Advertising banners:', 'mk.d1': 'static banners for digital campaigns.',
    'mk.t2': 'Print:', 'mk.d2': 'layouts for print (flyers, brochures, catalogs).',
    'mk.t3': 'Social media graphics:', 'mk.d3': 'posts, stories, covers and profile headers.',
    'mk.t4': 'Email marketing:', 'mk.d4': 'email templates and promo blocks.',

    'ig.title': 'Marketplace<br>infographics',
    'ig.t1': 'Turnkey product cards:', 'ig.d1': "a full set of images that meets each marketplace's requirements (sizes, formats, content).",
    'ig.t2': 'Rich content:', 'ig.d2': 'structured blocks with descriptions, diagrams and product benefits.',

    'sv.eyebrow': 'Services',
    'sv.title': 'From idea<br>to finished layout',
    'sv.lead': 'Six areas where I help brands look cohesive and sell better.',
    'sv.1t': 'Identity & branding', 'sv.1d': "A visual identity that reflects the brand's character: logo, typography, palette, graphic elements and a flexible system for digital and advertising media.",
    'sv.2t': 'Logo design', 'sv.2d': 'Recognizable marks and logos for brands in different niches — from beauty and retail to tech and e-commerce.',
    'sv.3t': 'Presentation design', 'sv.3d': 'Pitch decks, sales slides, internal materials and event presentations — clean structure and strong visuals.',
    'sv.4t': 'Advertising banners', 'sv.4d': 'Static banners for digital campaigns, social media graphics, print and email templates.',
    'sv.5t': 'Landing page design', 'sv.5d': 'High-converting layouts: thoughtful hierarchy, clear CTAs and a bold visual identity.',
    'sv.6t': 'Marketplace infographics', 'sv.6d': "Turnkey product cards and rich content that meet each marketplace's requirements.",

    'sk.tech': 'Technical skills', 'sk.lang': 'Languages', 'sk.ru': 'Russian', 'sk.ruL': 'Native speaker', 'sk.en': 'English',
    'sk.soft': 'Soft skills',
    'sk.s1': 'Listen and truly hear', 'sk.s2': 'Take criticism constructively', 'sk.s3': 'Easily connect with a team', 'sk.s4': 'Results-oriented',

    'exp.title': 'Work experience', 'exp.role': 'Designer',
    'exp.1c': 'International dropshipping service',
    'exp.1d': 'Developed marketing materials, localized ad layouts and website visuals supporting partnerships with international e-commerce brands.',
    'exp.2c': 'Full-cycle internet marketing agency',
    'exp.2d': 'Created effective ad creatives, landing page visuals and comprehensive branding for clients in multi-channel digital campaigns.',
    'exp.3c': 'Freelance design',
    'exp.3d': 'I create visual solutions for brands and independent projects: identity, logos, presentations, advertising and digital materials. I work on projects of any scale — from single tasks to complete solutions.',

    'ct.title': 'Thank you<br>for your attention!',
    'ct.lead': 'Contact me in whichever way is most convenient for you',

    'ft.made': 'Graphic Design Portfolio', 'ft.top': 'Back to top ↑',

    'cursor.view': 'View',
    'meta.title': 'Elena D · Graphic Designer · Portfolio',
    'meta.desc': "Portfolio of graphic designer Elena: identity, logos, presentations, landing pages, advertising banners and marketplace infographics."
  };

  const RU_EXTRA = {
    'cursor.view': 'Смотреть',
    'meta.title': 'Elena D · Graphic Designer · Portfolio',
    'meta.desc': 'Портфолио графического дизайнера Елены: айдентика, логотипы, презентации, лендинги, рекламные баннеры и инфографика для маркетплейсов.'
  };

  const nodes = [...document.querySelectorAll('[data-i18n],[data-i18n-html]')];
  // запоминаем исходный (русский) текст из разметки
  nodes.forEach(n => {
    const html = n.hasAttribute('data-i18n-html');
    n._ru = html ? n.innerHTML : n.textContent;
    n._html = html;
    n._key = n.getAttribute(html ? 'data-i18n-html' : 'data-i18n');
  });

  const meta = document.querySelector('meta[name="description"]');

  function tieShortWordsInNode(node) {
    let t = node.nodeValue;
    if (!t || !t.trim()) return;
    t = t
      .replace(/(^|[\s(«"“])((?:а|и|в|во|к|ко|с|со|у|о|об|от|до|по|за|из|не|на|но|да|для|при|под|над|без|про|обо|перед|через|или|ли|же|бы))\s+/giu, '$1$2\u00A0')
      .replace(/(^|[\s("“])((?:a|an|the|of|to|in|on|at|by|or|for))\s+/giu, '$1$2\u00A0');
    node.nodeValue = t;
  }

  function polishTypography(scope = document.body) {
    const skip = new Set(['SCRIPT','STYLE','TEXTAREA','CODE','PRE']);
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.parentElement || skip.has(node.parentElement.tagName)) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest('.hero__title,.preloader,.browser__dots')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(tieShortWordsInNode);
  }
  const switcher = document.querySelector('.lang');
  const btns = [...document.querySelectorAll('.lang [data-lang]')];

  function apply(lang) {
    const en = lang === 'en';
    nodes.forEach(n => {
      const v = en ? (EN[n._key] ?? n._ru) : n._ru;
      if (n._html) n.innerHTML = v; else n.textContent = v;
    });
    document.documentElement.lang = lang;
    document.title = en ? EN['meta.title'] : RU_EXTRA['meta.title'];
    if (meta) meta.setAttribute('content', en ? EN['meta.desc'] : RU_EXTRA['meta.desc']);
    switcher.dataset.active = lang;
    btns.forEach(b => b.classList.toggle('is-on', b.dataset.lang === lang));
    window.__cursorLabel = en ? EN['cursor.view'] : RU_EXTRA['cursor.view'];
    polishTypography(document.body);
    window.dispatchEvent(new Event('resize')); // пересчёт высот после смены текста
  }

  function setLang(lang, save = true) {
    if (lang !== 'ru' && lang !== 'en') lang = 'ru';
    apply(lang);
    if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
    const u = new URL(location.href); u.searchParams.set('lang', lang);
    history.replaceState(null, '', u);
  }

  btns.forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  window.setLang = setLang;

  let initial = new URLSearchParams(location.search).get('lang');
  if (!initial) { try { initial = localStorage.getItem('lang'); } catch (e) {} }
  window.__cursorLabel = RU_EXTRA['cursor.view'];
  if (initial === 'en') setLang('en', false); else { switcher.dataset.active = 'ru'; polishTypography(document.body); }
})();
