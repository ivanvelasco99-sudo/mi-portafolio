// Cambio de idioma ES / EN. El español sale del HTML; aquí solo va el inglés.
(() => {
  const card = n => `.project-card:nth-child(${n})`;
  const skill = n => `#habilidades li:nth-child(${n})`;

  const en = {
    '.link-about': 'About me',
    '.link-skills': 'Skills',
    '.link-project': 'Projects',
    '.link-contact': 'Contact',
    '.btn-descarga': 'Download CV',

    '.hero-text h2': "Hi, I'm Ivan Ernesto Velasco Domínguez",
    '.hero-text p': 'Web Development and Data Analysis | Computer Systems Engineering Student',

    '#about-me h2': 'About me',
    '#about-me p': "Hi, I'm Ivan, a Computer Systems Engineering student (graduating in 2028) living in Los Cabos. I'm looking for a junior position in web development or data analysis. I build responsive websites for real businesses with HTML, CSS and JavaScript, and I work with data using Excel, Power BI and SQL. My background is in sales and customer service, so I understand what the client needs before writing code. I'm currently learning Python.",

    '#habilidades h2': 'Skills',
    [skill(1)]: '<span>Web:</span> HTML, CSS, JavaScript, Git, Netlify, React (basic)',
    [skill(2)]: '<span>Data:</span> Excel, Power BI, SQL (queries, subqueries and joins)',
    [skill(3)]: '<span>Currently learning:</span> Python',

    '#projects h2': 'Projects',
    [`${card(1)} h3`]: 'Llantera SS - Business Website',
    [`${card(1)} h3 + p`]: 'Responsive website for a local business. Tire catalog, services, Google Maps location and direct WhatsApp contact. It increased inquiries to the shop.',
    [`${card(2)} h3`]: 'Llantera SS - Landing Page',
    [`${card(2)} h3 + p`]: 'Services landing page for a local tire shop. One-page design focused on direct conversion, with call and email buttons. Deployed on Netlify.',
    [`${card(2)} h3 + p + p`]: 'HTML / CSS / Netlify / Mobile-First Design',
    [`${card(2)} a`]: 'View live site',
    [`${card(3)} h3`]: 'Web Portfolio',
    [`${card(3)} h3 + p`]: 'This very portfolio, built with HTML, CSS and JavaScript, and continuously updated using Git version control. JavaScript for language switching and a drop-down menu on mobile browser',
    [`${card(4)} h3`]: 'Legal Portfolio - Erika Dominguez Zapo',
    [`${card(4)} h3 + p`]: 'Design and development of a responsive website focused on presenting legal services and guidance in the areas of Labor, Family and Civil Law, it features a corporate color palette of navy blue and bronze, and interactive FAQ according, and a direct contact option via WhatsApp.',
    [`${card(4)} h3 + p + p`]: 'HTML5/CSS3/Responsive Design/Netlify',
    
    '#contact h3': 'Contact',
    '.footer-content > p:not(.copyright)': "Let's talk about your next project",
    '.copyright': '©️ 2026 Ivan Velasco Dominguez - All rights reserved'
  };

  // Guarda el texto original en español
  const items = Object.entries(en).flatMap(([selector, texto]) => {
    const el = document.querySelector(selector);
    return el ? [{ el, es: el.innerHTML, en: texto }] : [];
  });

  const btn = document.getElementById('btn-idioma');

  function cambiar(idioma) {
    items.forEach(item => item.el.innerHTML = item[idioma]);
    document.documentElement.lang = idioma;
    btn.textContent = idioma === 'es' ? 'EN' : 'ES';
    try { localStorage.setItem('idioma', idioma); } catch (e) {}
  }

  btn.addEventListener('click', () => {
    cambiar(document.documentElement.lang === 'es' ? 'en' : 'es');
  });

  let guardado = 'es';
  try { guardado = localStorage.getItem('idioma') || 'es'; } catch (e) {}
  cambiar(guardado);
})();
