// LAMAD — Componentes reutilizáveis

// =============================================
// LOGO SVG
// Substitua o conteúdo de assets/images/logo-lamad.svg
// pela sua logo real. O tamanho é controlado pelo CSS (height: 28px).
// =============================================
function renderLogo() {
  // Tenta carregar o SVG externo; fallback para texto
  return `<img src="assets/images/logo-lamad.svg" alt="LAMAD" class="header__logo-img" onerror="this.outerHTML='<span class=\\'header__logo-fallback\\'>LAMAD</span>'">`;
}

// =============================================
// HEADER + MENU DRAWER
// =============================================
function renderHeader(activePage = '') {
  const pages = [
    { href: 'index.html',  label: 'Início',    icon: iconHome() },
    { href: 'acervo.html', label: 'Acervo',    icon: iconBox() },
    { href: 'cartilha.html', label: 'Cartilha', icon: iconBook() },
    { href: 'sobre.html',  label: 'Sobre nós', icon: iconGrad() },
  ];

  return `
    <header class="header">
      <a href="index.html" class="header__logo" aria-label="LAMAD — início">
        ${renderLogo()}
      </a>

      <!-- Nav desktop -->
      <nav class="header__nav" aria-label="Navegação principal">
        ${pages.map(p => `
          <a href="${p.href}" ${activePage === p.href ? 'class="active" aria-current="page"' : ''}>${p.label}</a>
        `).join('')}
      </nav>

      <!-- Botão hambúrguer (mobile/tablet) -->
      <button class="header__menu-btn" id="menuBtn"
        aria-label="Abrir menu" aria-expanded="false" aria-controls="menuDrawer">
        ${iconMenu()}
      </button>
    </header>

    <div class="menu-overlay" id="menuOverlay" role="presentation"></div>

    <nav class="menu-drawer" id="menuDrawer" aria-label="Menu principal">
      <div class="menu-drawer__header">
        <span class="menu-drawer__title">Menu</span>
        <button class="menu-drawer__close" id="menuClose" aria-label="Fechar menu">
          ${iconX()}
        </button>
      </div>
      <div class="menu-drawer__nav">
        ${pages.map(p => `
          <a href="${p.href}" class="menu-drawer__item${activePage === p.href ? ' active' : ''}">
            ${p.icon} ${p.label}
          </a>
        `).join('')}
      </div>
      <div class="menu-drawer__footer">
        <a href="#">Termos de uso</a>
        <a href="#">Política de privacidade</a>
        <p class="menu-drawer__copyright">LAMAD © Todos os direitos reservados.</p>
      </div>
    </nav>
  `;
}

// =============================================
// SEÇÃO DE PARCEIROS
// Para adicionar a logo real: coloque o arquivo em
// assets/images/logo-[sigla].svg (ou .png)
// e substitua o <div class="partner-item__placeholder"> por
// <img src="assets/images/logo-[sigla].svg" class="partner-item__logo" alt="[Nome]">
// =============================================
function renderPartners() {
  const partners = [
    {
      slug: 'ufc',
      name: 'UFC',
      fullName: 'Universidade Federal do Ceará',
      logo: 'assets/images/logo-ufc.png',
    },
    {
      slug: 'npdm',
      name: 'NPDM',
      fullName: 'Núcleo de Pesquisa e Desenvolvimento de Medicamentos',
      logo: 'assets/images/logo-npdm.webp',
    },
    {
      slug: 'labbat',
      name: 'LABBAT',
      fullName: 'Laboratório de Bioarqueologia Translacional',
      logo: 'assets/images/logo-labbat.webp',
    },
    {
      slug: 'mipa',
      name: 'MIPA',
      fullName: 'Museu Itinerante de Paleontologia e Arqueologia',
      logo: 'assets/images/logo-mipa.svg',
    },
  ];

  return `
    <section class="partners" aria-label="Parceiros e instituições">
      <p class="partners__label">Parceiros e instituições</p>
      <div class="partners__grid">
        ${partners.map(p => `
          <div class="partner-item partner-item--${p.slug}">
            <img
              src="${p.logo}"
              alt="${p.fullName}"
              class="partner-item__logo"
              onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
            >
            <div class="partner-item__placeholder" style="display:none" aria-hidden="true">${p.name}</div>
            <span class="partner-item__name">${p.name}</span>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

// =============================================
// FOOTER
// =============================================
function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer__logo">
        <img src="assets/images/logo-lamad.svg" alt="LAMAD"
          onerror="this.outerHTML='<span style=\\'font-size:20px;font-weight:800;color:#fff\\'>LAMAD</span>'">
      </div>
      <div class="footer__sub">Laboratório de Modelagem e Análise de Dados</div>
      <nav class="footer__links" aria-label="Links do rodapé">
        <a href="index.html">Início</a>
        <a href="acervo.html">Acervo</a>
        <a href="cartilha.html">Cartilha</a>
        <a href="sobre.html">Sobre nós</a>
        <a href="#">Termos de uso</a>
        <a href="#">Política de privacidade</a>
      </nav>
      <p class="footer__copy">NPDM / LAMAD © 2026 — Todos os direitos reservados.</p>
    </footer>
  `;
}

// =============================================
// MENU LOGIC
// =============================================
function initMenu() {
  const btn     = document.getElementById('menuBtn');
  const drawer  = document.getElementById('menuDrawer');
  const overlay = document.getElementById('menuOverlay');
  const close   = document.getElementById('menuClose');

  if (!btn) return; // desktop: botão pode não existir

  function openMenu() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    close.focus();
  }
  function closeMenu() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    btn.focus();
  }

  btn.addEventListener('click', openMenu);
  close.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeMenu();
  });
}

// =============================================
// ÍCONES SVG
// =============================================
function iconMenu() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>`;
}
function iconX() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
}
function iconHome() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
}
function iconBox() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`;
}
function iconGrad() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`;
}
function iconBook() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/></svg>`;
}
