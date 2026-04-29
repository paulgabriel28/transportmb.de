/* ============================================
   M&B Transport — Modern site JS
   Handles: i18n, mobile nav, lang switch,
            scroll header, reveal, counters,
            hero rotator, back-to-top, form
   ============================================ */

(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* -------------------- I18N (inline) -------------------- */
  const LANG_NAMES = { ro: 'RO', en: 'EN', de: 'DE' };
  const LANG_FLAGS = {
    ro: './assets/images/ro-flag.png',
    en: './assets/images/en-flag.png',
    de: './assets/images/de-flag.png',
  };
  const SUPPORTED = ['ro', 'en', 'de'];

  const TRANSLATIONS = {
    ro: {
      home: "Acasă",
      about: "Despre noi",
      service: "Servicii",
      blog: "Blog",
      contact: "Contact",
      hero_title: "TRANSPORT",
      hero_title_2: "INTERNATIONAL",
      hero_text: "Calitatea stă pentru noi pe primul loc.",
      about_title: "Despre Noi",
      about_text: "Firma noastră de transport a început activitatea în 2018. În prezent, suntem o firmă compactă și serioasă, dedicată să oferim servicii de transport de înaltă calitate clienților noștri.",
      a_info_1: "Echipa noastră tânără și dinamică are un mare potențial de dezvoltare.",
      a_info_2: "Transport internațional rapid și sigur în Europa.",
      a_info_3: "Servicii de livrare urgentă cu timpi de livrare reduși.",
      a_info_4: "Transport direct și eficient pentru nevoi punctuale.",
      a_info_5: "Implementăm practici sustenabile în toate operațiunile noastre.",
      a_info_6: "Am construit o reputație de încredere pe piață.",
      learn_more: "Află mai multe",
      view_services: "Vezi Serviciile",
      all_services: "Toate Serviciile",
      trusted_services: "Servicii de încredere",
      progress_text_transportations: "Transporturi lunare",
      progress_text_states: "Țări",
      progress_text_years: "Ani de experiență",
      progress_text_employees: "Angajați",
      partners_title: "Parteneri",
      partners_text: "Partenerii noștri sunt cei mai buni din domeniul lor. Ne mândrim cu colaborarea noastră și suntem siguri că împreună putem face lucruri mari.",
      services_title: "Servicii",
      services_text: "Tu gândește ce, noi gândim cum",
      services_description: "Oferim servicii de transport internațional de marfă, cu acoperire în toată Europa. Suntem specializați în transportul de mărfuri generale.",
      transeuro_connect: "TransEuro Connect",
      transeuro_connect_text: "Transport internațional de marfă între Germania și Europa, asigurând conexiuni rapide și eficiente.",
      transexpress_connect: "TransExpress Connect",
      transexpress_connect_text: "Servicii de transport rapid pentru livrări urgente, garantând promptitudine și fiabilitate.",
      transdirect_connect: "TransDirect Connect",
      transdirect_connect_text: "Transport direct între punctele A și B, oferind soluții rapide și directe pentru nevoile de logistică.",
      select_option: "Selectează opțiunea",
      contact_title: "Contact",
      contact_us: "Contactează-ne",
      contact_us_description: "Ne poți contacta prin email, telefon sau WhatsApp.",
      email: "Email",
      phone: "Telefon",
      whatsapp: "WhatsApp",
      form_title: "Trimite-ne un mesaj",
      name: "Nume",
      message: "Mesaj",
      send: "Trimite",
      community: "Comunitate",
      privacy_policy: "Politica de Confidențialitate",
      temrs_and_conditions: "Termeni și Condiții",
      description_footer: "Calitatea este esențială pentru noi. Oferim produse și servicii de top, depășind așteptările prin inovație și detalii. Excelența este fundamentul nostru.",
      request_an_offer: "Solicită ofertă",
      name_surname: "Nume și Prenume",
      number: "Număr de telefon",
      pickup_address: "Adresa de ridicare",
      delivery_address: "Adresa de livrare"
    },
    en: {
      home: "Home",
      about: "About",
      service: "Service",
      blog: "Blog",
      contact: "Contact",
      hero_title: "INTERNATIONAL",
      hero_title_2: "TRANSPORT",
      hero_text: "Quality is our top priority.",
      about_title: "About Us",
      about_text: "Our transport company started its activity in 2018. Currently, we are a compact and serious company, dedicated to providing high-quality transport services to our customers.",
      a_info_1: "Our young and dynamic team has great development potential.",
      a_info_2: "Fast and secure international transport in Europe.",
      a_info_3: "Urgent delivery services with reduced delivery times.",
      a_info_4: "Direct and efficient transport for punctual needs.",
      a_info_5: "We implement sustainable practices in all our operations.",
      a_info_6: "We have built a trusted reputation in the market.",
      learn_more: "Learn More",
      view_services: "View Services",
      all_services: "All Services",
      trusted_services: "Trusted Services",
      progress_text_transportations: "Monthly transports",
      progress_text_states: "Countries",
      progress_text_years: "Years of experience",
      progress_text_employees: "Employees",
      partners_title: "Partners",
      partners_text: "Our partners are the best in their field. We take pride in our collaboration and are confident that together we can achieve great things.",
      services_title: "Services",
      services_text: "You think about what, we think about how",
      services_description: "We offer international freight transport services, covering all of Europe. We specialize in the transport of general goods.",
      transeuro_connect: "TransEuro Connect",
      transeuro_connect_text: "International freight transport between Germany and Europe, ensuring fast and efficient connections.",
      transexpress_connect: "TransExpress Connect",
      transexpress_connect_text: "Rapid transport services for urgent deliveries, guaranteeing promptness and reliability.",
      transdirect_connect: "TransDirect Connect",
      transdirect_connect_text: "Direct transport between points A and B, offering fast and direct solutions for logistics needs.",
      select_option: "Select option",
      contact_title: "Contact",
      contact_us: "Contact Us",
      contact_us_description: "You can contact us by email, phone or WhatsApp.",
      email: "Email",
      phone: "Phone",
      whatsapp: "WhatsApp",
      form_title: "Send us a message",
      name: "Name",
      message: "Message",
      send: "Send",
      community: "Community",
      privacy_policy: "Privacy Policy",
      temrs_and_conditions: "Terms and Conditions",
      description_footer: "Quality is essential to us. We provide top products and services, exceeding expectations through innovation and detail. Excellence is our foundation.",
      request_an_offer: "Request an Offer",
      name_surname: "Name and Surname",
      number: "Phone Number",
      pickup_address: "Pickup Address",
      delivery_address: "Delivery Address"
    },
    de: {
      home: "Startseite",
      about: "Über uns",
      service: "Dienstleistungen",
      blog: "Blog",
      contact: "Kontakt",
      hero_title: "INTERNATIONALER",
      hero_title_2: "TRANSPORT",
      hero_text: "Qualität steht für uns an erster Stelle.",
      about_title: "Über uns",
      about_text: "Unser Transportunternehmen hat seine Tätigkeit im Jahr 2018 aufgenommen. Derzeit sind wir ein kompaktes und seriöses Unternehmen, das sich der Bereitstellung hochwertiger Transportdienstleistungen für unsere Kunden widmet.",
      a_info_1: "Unser junges und dynamisches Team hat großes Entwicklungspotenzial.",
      a_info_2: "Schneller und sicherer internationaler Transport in Europa.",
      a_info_3: "Dringende Lieferdienste mit verkürzten Lieferzeiten.",
      a_info_4: "Direkter und effizienter Transport für punktuelle Bedürfnisse.",
      a_info_5: "Wir setzen nachhaltige Praktiken in all unseren Operationen um.",
      a_info_6: "Wir haben uns einen vertrauenswürdigen Ruf auf dem Markt erarbeitet.",
      learn_more: "Mehr erfahren",
      view_services: "Dienstleistungen ansehen",
      all_services: "Alle Dienstleistungen",
      trusted_services: "Vertrauenswürdige Dienstleistungen",
      progress_text_transportations: "Monatliche Transporte",
      progress_text_states: "Abgedeckte Länder",
      progress_text_years: "Jahre Erfahrung",
      progress_text_employees: "Mitarbeiter",
      partners_title: "Unsere Partner",
      partners_text: "Unsere Partner sind die Besten in ihrem Bereich. Wir sind stolz auf unsere Zusammenarbeit und sind sicher, dass wir gemeinsam Großes erreichen können.",
      services_title: "Dienstleistungen",
      services_text: "Du denkst an was, wir denken an wie",
      services_description: "Wir bieten internationale Frachttransporte an und decken ganz Europa ab. Wir sind spezialisiert auf den Transport von allgemeinen Gütern.",
      transeuro_connect: "TransEuro Connect",
      transeuro_connect_text: "Internationaler Frachttransport zwischen Deutschland und Europa, der schnelle und effiziente Verbindungen gewährleistet.",
      transexpress_connect: "TransExpress Connect",
      transexpress_connect_text: "Schnelle Transportdienstleistungen für dringende Lieferungen, die Pünktlichkeit und Zuverlässigkeit garantieren.",
      transdirect_connect: "TransDirect Connect",
      transdirect_connect_text: "Direkttransporte zwischen Punkt A und B, die schnelle und direkte Lösungen für Logistikbedürfnisse bieten.",
      select_option: "Option auswählen",
      contact_title: "Kontakt",
      contact_us: "Kontaktiere uns",
      contact_us_description: "Sie können uns per E-Mail, Telefon oder WhatsApp kontaktieren.",
      email: "E-Mail",
      phone: "Telefon",
      whatsapp: "WhatsApp",
      form_title: "Senden Sie uns eine Nachricht",
      name: "Name",
      message: "Nachricht",
      send: "Senden",
      community: "Gemeinschaft",
      privacy_policy: "Datenschutzrichtlinie",
      temrs_and_conditions: "Geschäftsbedingungen",
      description_footer: "Qualität ist für uns wesentlich. Wir bieten erstklassige Produkte und Dienstleistungen, übertreffen Erwartungen durch Innovation und Details. Exzellenz ist unser Fundament.",
      request_an_offer: "Angebot anfordern",
      name_surname: "Name und Nachname",
      number: "Telefonnummer",
      pickup_address: "Abholadresse",
      delivery_address: "Lieferadresse"
    }
  };

  function detectLang() {
    const saved = localStorage.getItem('mb_lang');
    if (saved && SUPPORTED.includes(saved)) return saved;
    const nav = (navigator.language || 'ro').slice(0, 2).toLowerCase();
    return SUPPORTED.includes(nav) ? nav : 'ro';
  }

  function applyTranslations(dict) {
    if (!dict) return;
    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key in dict) {
        if ('placeholder' in el.dataset) el.placeholder = dict[key];
        else el.textContent = dict[key];
      }
    });
  }

  function setLanguage(lang) {
    if (!SUPPORTED.includes(lang)) lang = 'ro';
    const dict = TRANSLATIONS[lang];
    applyTranslations(dict);
    localStorage.setItem('mb_lang', lang);
    document.documentElement.lang = lang;

    const flagEl = $('[data-lang-current-flag]');
    const codeEl = $('[data-lang-current-code]');
    if (flagEl) flagEl.src = LANG_FLAGS[lang];
    if (codeEl) codeEl.textContent = LANG_NAMES[lang];
  }

  /* -------------------- LANG SWITCH -------------------- */
  const langSwitch = $('[data-lang-switch]');
  if (langSwitch) {
    const toggle = $('[data-lang-toggle]', langSwitch);
    toggle.addEventListener('click', e => {
      e.stopPropagation();
      langSwitch.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', langSwitch.classList.contains('is-open'));
    });
    $$('button[data-lang]', langSwitch).forEach(btn => {
      btn.addEventListener('click', () => {
        setLanguage(btn.dataset.lang);
        langSwitch.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', () => {
      langSwitch.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* -------------------- MOBILE NAV -------------------- */
  const nav = $('[data-nav]');
  const navTogglers = $$('[data-nav-toggler]');
  const navLinks = $$('[data-nav-link]');

  function openNav() {
    nav.classList.add('is-active');
    document.body.classList.add('is-nav-open');
  }
  function closeNav() {
    nav.classList.remove('is-active');
    document.body.classList.remove('is-nav-open');
  }
  function toggleNav() {
    if (nav.classList.contains('is-active')) closeNav();
    else openNav();
  }
  navTogglers.forEach(btn => btn.addEventListener('click', toggleNav));
  navLinks.forEach(link => link.addEventListener('click', () => {
    if (nav.classList.contains('is-active')) closeNav();
  }));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-active')) closeNav();
  });

  /* -------------------- BACK TO TOP -------------------- */
  const backTop = $('[data-back-top]');

  /* -------------------- HEADER ON SCROLL + ACTIVE LINK -------------------- */
  const header = $('[data-header]');
  const sections = $$('main section[id]');
  const navAnchors = $$('.nav-link');

  function onScroll() {
    if (window.scrollY > 30) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');

    const y = window.scrollY + 120;
    let current = '';
    sections.forEach(s => {
      if (s.offsetTop <= y) current = s.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`);
    });

    if (backTop) backTop.classList.toggle('is-visible', window.scrollY > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* -------------------- REVEAL ON SCROLL -------------------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-revealed'));
  }

  /* -------------------- COUNTERS -------------------- */
  const counters = $$('[data-counter]');
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased).toString();
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          co.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    counters.forEach(el => co.observe(el));
  } else {
    counters.forEach(el => el.textContent = el.dataset.target);
  }

  /* -------------------- HERO IMAGE ROTATOR -------------------- */
  const heroImgs = $$('.hero-img');
  if (heroImgs.length > 1) {
    let i = 0;
    setInterval(() => {
      heroImgs[i].classList.remove('is-active');
      i = (i + 1) % heroImgs.length;
      heroImgs[i].classList.add('is-active');
    }, 6000);
  }

  /* -------------------- CONTACT FORM -------------------- */
  const form = $('#contactForm');
  const toast = $('#toast');
  function showToast(msg, error = false) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.toggle('is-error', !!error);
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 3500);
  }
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = '...';
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: data,
          headers: { 'Accept': 'application/json' }
        });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.success) {
          form.reset();
          const lang = localStorage.getItem('mb_lang') || 'ro';
          const successMsg = {
            ro: 'Mesaj trimis cu succes!',
            en: 'Message sent successfully!',
            de: 'Nachricht erfolgreich gesendet!'
          }[lang];
          showToast(successMsg);
        } else {
          throw new Error(json.message || 'Send failed');
        }
      } catch (err) {
        const lang = localStorage.getItem('mb_lang') || 'ro';
        const errorMsg = {
          ro: 'Eroare la trimitere. Încearcă din nou.',
          en: 'Failed to send. Please try again.',
          de: 'Fehler beim Senden. Bitte versuchen Sie es erneut.'
        }[lang];
        showToast(errorMsg, true);
      } finally {
        btn.disabled = false;
        btn.textContent = originalText;
      }
    });
  }

  /* -------------------- YEAR -------------------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------- INIT -------------------- */
  setLanguage(detectLang());
  onScroll();
})();
