/**
 * TGD – The Good Doctors
 * Core Layout, Navigation, Bilingual Switcher (AR/EN), Search Modal & UI Utilities
 */

(function () {
  'use strict';

  const rawPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentPath = rawPath.replace(/\.html$/, '') || 'index';

  function getLinks() {
    return window.TGD_LINKS || {
      email: "thegooddoctors20@gmail.com",
      instagram: "https://www.instagram.com/tgd_jo",
      youtube: "https://www.youtube.com/@thegooddoctors-tgd",
      linkedin: "https://www.linkedin.com/company/the-good-doctorsjo/",
      facebook: "https://www.facebook.com/share/19Dz6x5ga1/",
      telegram: "https://t.me/+2KKpjEHAyq02NDI8",
      nahno: "https://www.nahno.org/ngo/The-Good-Doctors-Initiative-79548"
    };
  }

  function getI18n() {
    return window.tgdI18n || {
      t: (k) => k,
      getLang: () => 'en',
      isRTL: () => false,
      toggleLang: () => {}
    };
  }

  // Render Header & Navigation
  function renderHeader() {
    const headerContainer = document.getElementById('tgd-header');
    if (!headerContainer) return;

    const i18n = getI18n();
    const isAr = i18n.getLang() === 'ar';

    const navItems = [
      { name: i18n.t('nav_home'), href: '/', keys: ['index', ''] },
      {
        name: isAr ? 'عن المنصة' : 'About',
        href: '/about',
        keys: ['about', 'team', 'reports'],
        children: [
          { name: i18n.t('nav_about'), href: '/about', key: 'about' },
          { name: i18n.t('nav_team'), href: '/team', key: 'team' },
          { name: i18n.t('nav_reports'), href: '/reports', key: 'reports' }
        ]
      },
      { name: i18n.t('nav_academic'), href: '/academic', keys: ['academic', 'academic-year', 'academic-resource'] },
      {
        name: isAr ? 'الأنشطة' : 'Activities',
        href: '/news',
        keys: ['news', 'news-detail', 'events', 'event-detail'],
        children: [
          { name: i18n.t('nav_news'), href: '/news', key: 'news' },
          { name: i18n.t('nav_events'), href: '/events', key: 'events' }
        ]
      },
      { name: isAr ? 'الإعلام' : 'Media', href: '/media', keys: ['media'] },
      { name: i18n.t('nav_contact'), href: '/contact', keys: ['contact'] }
    ];

    headerContainer.innerHTML = `
      <!-- Top Bar -->
      <div class="bg-[#071228] text-white text-xs py-2 px-4 border-b border-slate-800">
        <div class="max-w-7xl mx-auto flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 font-bold text-xs tracking-wide whitespace-nowrap">
              <span class="w-1.5 h-1.5 rounded-full bg-teal-400"></span> The Good Doctors
            </span>
          </div>

          <div class="flex items-center gap-3 text-slate-300">
            <!-- Subtle Winter Snow Toggle -->
            <button id="tgd-snow-toggle" onclick="window.toggleTgdSnow && window.toggleTgdSnow()" class="bg-slate-800/80 hover:bg-slate-700 text-sky-200 hover:text-white px-2 py-1 rounded-md text-xs font-bold border border-slate-700 transition whitespace-nowrap" title="Toggle Winter Snow">
              ❄️
            </button>
            <!-- Single Language Switcher Button -->
            <button onclick="window.tgdI18n.toggleLang()" class="lang-switch-btn bg-slate-800/80 hover:bg-slate-700 text-teal-300 hover:text-white px-2.5 py-1 rounded-md text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition whitespace-nowrap" title="Switch Language / تبديل اللغة">
              <svg class="w-3.5 h-3.5 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>
              <span class="lang-switcher-text">${isAr ? 'English' : 'العربية'}</span>
            </button>
            <span class="text-slate-700">|</span>
            <a href="/admin" class="hover:text-white transition flex items-center gap-1 text-[11px] font-medium text-slate-300 whitespace-nowrap">
              <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
              <span>${i18n.t('nav_admin')}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Main Sticky Nav -->
      <nav id="tgd-main-nav" class="tgd-nav-bar sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20 gap-4">
            <!-- Brand Logo -->
            <a href="/" class="flex items-center gap-3 group focus:outline-none shrink-0" title="TGD – The Good Doctors Homepage">
              <img src="assets/images/tgd-logo.png" alt="TGD – The Good Doctors Official Logo" class="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]" />
            </a>

            <!-- Desktop Nav Links -->
            <div class="hidden lg:flex items-center gap-1 xl:gap-2">
              ${navItems.map(item => {
                const isActive = item.keys.includes(currentPath);
                if (item.children) {
                  return `
                    <div class="relative group">
                      <a href="${item.href}" class="nav-link inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#0B1B3D] transition whitespace-nowrap ${isActive ? 'active text-[#0B1B3D]' : ''}">
                        <span>${item.name}</span>
                        <svg class="tgd-chevron w-3.5 h-3.5 text-slate-400 group-hover:text-[#0B1B3D]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
                      </a>
                      <div class="tgd-dropdown-panel absolute left-0 top-full pt-1 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible z-50">
                        <div class="bg-white rounded-xl shadow-xl border border-slate-200 py-1.5">
                          ${item.children.map(ch => `
                            <a href="${ch.href}" class="block px-4 py-2 text-xs font-semibold ${currentPath === ch.key ? 'bg-slate-50 text-[#0B1B3D] font-bold' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0B1B3D]'} whitespace-nowrap">
                              ${ch.name}
                            </a>
                          `).join('')}
                        </div>
                      </div>
                    </div>
                  `;
                }
                return `
                  <a href="${item.href}" class="nav-link px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#0B1B3D] transition whitespace-nowrap ${isActive ? 'active text-[#0B1B3D]' : ''}">
                    ${item.name}
                  </a>
                `;
              }).join('')}
            </div>

            <!-- Action CTAs: Search & Join Button -->
            <div class="hidden sm:flex items-center gap-3 shrink-0">
              <!-- Global Search Trigger -->
              <button id="search-modal-trigger" class="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200 transition focus:outline-none focus:ring-2 focus:ring-[#0B1B3D]/20 whitespace-nowrap" title="${i18n.t('nav_search')} (Ctrl+K)">
                <svg class="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                <span>${i18n.t('nav_search')}</span>
                <kbd class="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-white border border-slate-300 rounded text-slate-400 font-mono">⌘K</kbd>
              </button>

              <!-- Join TGD Primary CTA -->
              <a href="/join" class="btn-tgd-primary inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm hover:shadow-md transition whitespace-nowrap">
                <span>${i18n.t('nav_join')}</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </a>
            </div>

            <!-- Mobile Hamburger Button (single language toggle kept in top bar) -->
            <div class="flex lg:hidden items-center gap-2">
              <button id="mobile-search-btn" class="p-2 text-slate-600 hover:text-[#0B1B3D] rounded-lg" aria-label="Search">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </button>
              <button id="mobile-menu-btn" class="p-2 text-slate-700 hover:text-[#0B1B3D] focus:outline-none rounded-lg transition" aria-label="Toggle Navigation Menu" aria-expanded="false">
                <svg id="mobile-menu-icon-open" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"/></svg>
                <svg id="mobile-menu-icon-close" class="w-6 h-6 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Mobile Drawer (Smoothly Animated) -->
        <div id="mobile-drawer" class="tgd-mobile-drawer lg:hidden bg-white border-b border-slate-200 px-4 space-y-3 shadow-lg">
          <div class="flex flex-col space-y-1">
            ${navItems.map(item => {
              const isActive = item.keys.includes(currentPath);
              if (item.children) {
                return `
                  <div class="py-1">
                    <div class="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">${item.name}</div>
                    ${item.children.map(ch => `
                      <a href="${ch.href}" class="block px-5 py-2 rounded-lg text-sm font-semibold ${currentPath === ch.key ? 'bg-slate-100 text-[#0B1B3D] font-bold' : 'text-slate-700 hover:bg-slate-50'}">
                        ${ch.name}
                      </a>
                    `).join('')}
                  </div>
                `;
              }
              return `
                <a href="${item.href}" class="px-3 py-2.5 rounded-lg text-base font-semibold ${isActive ? 'bg-slate-100 text-[#0B1B3D] font-bold' : 'text-slate-700 hover:bg-slate-50'}">
                  ${item.name}
                </a>
              `;
            }).join('')}
          </div>
          <div class="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <a href="/join" class="btn-tgd-primary w-full text-center py-3 text-sm font-bold uppercase tracking-wider rounded-lg">
              ${i18n.t('nav_join')}
            </a>
          </div>
        </div>
      </nav>
    `;

    // Event Listeners (Animated Mobile Drawer)
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const iconOpen = document.getElementById('mobile-menu-icon-open');
    const iconClose = document.getElementById('mobile-menu-icon-close');
    if (mobileBtn && drawer) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', String(isOpen));
        if (iconOpen && iconClose) {
          iconOpen.classList.toggle('hidden', isOpen);
          iconClose.classList.toggle('hidden', !isOpen);
        }
      });
    }

    const searchTriggers = [
      document.getElementById('search-modal-trigger'),
      document.getElementById('mobile-search-btn')
    ];
    searchTriggers.forEach(btn => {
      if (btn) {
        btn.addEventListener('click', openSearchModal);
      }
    });
  }

  // Render Footer
  function renderFooter() {
    const footerContainer = document.getElementById('tgd-footer');
    if (!footerContainer) return;

    const i18n = getI18n();
    const isAr = i18n.getLang() === 'ar';
    const links = getLinks();

    footerContainer.innerHTML = `
      <footer class="bg-[#071228] text-white pt-16 pb-10 border-t border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
            <!-- Brand & Follow Us Column -->
            <div class="lg:col-span-2 space-y-5">
              <div class="bg-white/95 p-3 rounded-xl inline-block shadow-md">
                <img src="assets/images/tgd-logo.png" alt="TGD – The Good Doctors" class="h-10 w-auto object-contain" />
              </div>
              <p class="text-sm text-slate-300 leading-relaxed max-w-sm">
                ${i18n.t('footer_tagline')}
              </p>

              <!-- Follow us: 5 icons same size & colour -->
              <div class="space-y-2.5 pt-1">
                <div class="text-xs font-bold uppercase tracking-wider text-slate-400">${isAr ? 'تابعنا' : 'Follow us'}</div>
                <div class="flex items-center gap-3">
                  <a href="${links.instagram}" target="_blank" rel="noopener noreferrer" class="tgd-social-icon w-9 h-9 rounded-full bg-slate-800 hover:bg-[#4B6B94] flex items-center justify-center text-slate-300 hover:text-white" title="Instagram" aria-label="Instagram">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  </a>
                  <a href="${links.youtube}" target="_blank" rel="noopener noreferrer" class="tgd-social-icon w-9 h-9 rounded-full bg-slate-800 hover:bg-[#4B6B94] flex items-center justify-center text-slate-300 hover:text-white" title="YouTube" aria-label="YouTube">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                  </a>
                  <a href="${links.linkedin}" target="_blank" rel="noopener noreferrer" class="tgd-social-icon w-9 h-9 rounded-full bg-slate-800 hover:bg-[#4B6B94] flex items-center justify-center text-slate-300 hover:text-white" title="LinkedIn" aria-label="LinkedIn">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                  <a href="${links.facebook}" target="_blank" rel="noopener noreferrer" class="tgd-social-icon w-9 h-9 rounded-full bg-slate-800 hover:bg-[#4B6B94] flex items-center justify-center text-slate-300 hover:text-white" title="Facebook" aria-label="Facebook">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
                  </a>
                  <a href="${links.telegram}" target="_blank" rel="noopener noreferrer" class="tgd-social-icon w-9 h-9 rounded-full bg-slate-800 hover:bg-[#4B6B94] flex items-center justify-center text-slate-300 hover:text-white" title="Telegram" aria-label="Telegram">
                    <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                  </a>
                </div>
                <div>
                  <a href="${links.nahno}" target="_blank" rel="noopener noreferrer" class="text-xs text-slate-300 hover:text-white underline underline-offset-4 transition">
                    ${isAr ? 'تطوّع معنا عبر منصة نحن' : 'Volunteer with us on Nahno'}
                  </a>
                </div>
              </div>
            </div>

            <!-- Col 2: Navigation -->
            <div class="space-y-4">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">${isAr ? 'التنقل الرئيسي' : 'Navigation'}</h4>
              <ul class="space-y-2.5 text-sm">
                <li><a href="/" class="text-slate-300 hover:text-white transition">${i18n.t('nav_home')}</a></li>
                <li><a href="/about" class="text-slate-300 hover:text-white transition">${i18n.t('nav_about')}</a></li>
                <li><a href="/news" class="text-slate-300 hover:text-white transition">${i18n.t('nav_news')}</a></li>
                <li><a href="/media" class="text-slate-300 hover:text-white transition">${i18n.t('nav_media')}</a></li>
                <li><a href="/reports" class="text-slate-300 hover:text-white transition">${i18n.t('nav_reports')}</a></li>
                <li><a href="/events" class="text-slate-300 hover:text-white transition">${i18n.t('nav_events')}</a></li>
                <li><a href="/team" class="text-slate-300 hover:text-white transition">${i18n.t('nav_team')}</a></li>
                <li class="pt-1">
                  <a href="/join" class="inline-block px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold transition">${i18n.t('nav_join')}</a>
                </li>
              </ul>
            </div>

            <!-- Col 3: Academic Library -->
            <div class="space-y-4">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">${i18n.t('nav_academic')}</h4>
              <ul class="space-y-2.5 text-sm">
                <li><a href="/academic-year?track=pre-clinical" class="text-slate-300 hover:text-white transition">${isAr ? 'السنوات ما قبل السريرية (Pre-Clinical)' : 'Pre-Clinical Years'}</a></li>
                <li><a href="/academic-year?track=clinical" class="text-slate-300 hover:text-white transition">${isAr ? 'السنوات السريرية (Clinical)' : 'Clinical Years'}</a></li>
              </ul>
            </div>

            <!-- Col 4: Contact -->
            <div class="space-y-4">
              <h4 class="text-xs font-bold uppercase tracking-wider text-slate-400">${i18n.t('nav_contact')}</h4>
              <ul class="space-y-2.5 text-sm">
                <li class="flex items-start gap-2">
                  <svg class="w-4 h-4 text-teal-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                  <a href="mailto:${links.email}" class="text-slate-300 hover:text-white transition">${links.email}</a>
                </li>
                <li><a href="/contact" class="inline-block mt-2 px-3 py-1.5 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-700 transition">${isAr ? 'مراسلة الإدارة ←' : 'Contact Us →'}</a></li>
              </ul>
            </div>
          </div>

          <!-- Bottom Bar -->
          <div class="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <p>&copy; ${new Date().getFullYear()} TGD – The Good Doctors. ${i18n.t('footer_rights')}</p>
            <div class="flex items-center gap-6">
              <a href="/about" class="text-slate-300 hover:text-white transition">${isAr ? 'ميثاق المنصة وقيمها' : 'Constitution & Values'}</a>
              <a href="/join" class="text-slate-300 hover:text-white transition">${isAr ? 'معايير العضوية' : 'Membership Guidelines'}</a>
              <a href="/admin" class="text-slate-300 hover:text-white transition font-medium">${i18n.t('nav_admin')}</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  // Global Search Modal
  function createSearchModal() {
    let modal = document.getElementById('tgd-search-modal');
    if (modal) return modal;

    const i18n = getI18n();

    modal = document.createElement('div');
    modal.id = 'tgd-search-modal';
    modal.className = 'fixed inset-0 z-50 hidden bg-[#0B1B3D]/60 backdrop-blur-sm flex items-start justify-center pt-20 px-4';
    modal.innerHTML = `
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 transition-all transform duration-200 scale-95 opacity-0" id="search-modal-box">
        <div class="p-4 border-b border-slate-200 flex items-center gap-3">
          <svg class="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input type="text" id="global-search-input" placeholder="${i18n.t('nav_search_placeholder')}" class="w-full text-base text-slate-800 placeholder-slate-400 outline-none font-medium bg-transparent" autocomplete="off" />
          <button id="search-modal-close" class="text-slate-400 hover:text-slate-600 p-1 text-xs uppercase font-bold tracking-wider bg-slate-100 rounded px-2">ESC</button>
        </div>
        <div id="search-results-list" class="max-h-[60vh] overflow-y-auto p-4 divide-y divide-slate-100">
          <div class="text-center py-10 text-slate-400 text-sm">
            ${i18n.getLang() === 'ar' 
              ? 'جرّب كتابة كلمات مثل: <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Cardiovascular\')">Cardiovascular</span> أو <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'OSCE\')">OSCE</span> أو <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Suturing\')">Suturing</span>' 
              : 'Type keywords like <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Cardiovascular\')">Cardiovascular</span>, <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'OSCE\')">OSCE</span>, or <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Suturing\')">Suturing</span>'}
          </div>
        </div>
        <div class="bg-slate-50 px-4 py-2.5 text-xs text-slate-500 border-t border-slate-200 flex items-center justify-between">
          <span>${i18n.getLang() === 'ar' ? 'اضغط Esc للإغلاق' : 'Tip: Press Esc to close'}</span>
          <span class="text-teal-600 font-medium">TGD Medical Search</span>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const input = modal.querySelector('#global-search-input');
    const closeBtn = modal.querySelector('#search-modal-close');

    closeBtn.addEventListener('click', closeSearchModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSearchModal();
    });

    input.addEventListener('input', (e) => {
      executeGlobalSearch(e.target.value);
    });

    return modal;
  }

  function openSearchModal() {
    const modal = createSearchModal();
    modal.classList.remove('hidden');
    setTimeout(() => {
      const box = document.getElementById('search-modal-box');
      if (box) {
        box.classList.remove('scale-95', 'opacity-0');
        box.classList.add('scale-100', 'opacity-100');
      }
      const input = document.getElementById('global-search-input');
      if (input) {
        input.focus();
        input.select();
      }
    }, 10);
  }

  function closeSearchModal() {
    const box = document.getElementById('search-modal-box');
    const modal = document.getElementById('tgd-search-modal');
    if (box && modal) {
      box.classList.add('scale-95', 'opacity-0');
      box.classList.remove('scale-100', 'opacity-100');
      setTimeout(() => {
        modal.classList.add('hidden');
      }, 150);
    }
  }

  function executeGlobalSearch(query) {
    const resultsContainer = document.getElementById('search-results-list');
    if (!resultsContainer || !window.tgdStore) return;

    const q = query.trim().toLowerCase();
    const isAr = getI18n().getLang() === 'ar';
    if (!q) {
      resultsContainer.innerHTML = `
        <div class="text-center py-10 text-slate-400 text-sm">
          ${isAr
            ? 'جرّب البحث بكلمات مثل <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Pathology\')">Pathology</span> أو <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Internal Medicine\')">Internal Medicine</span>.'
            : 'Type keywords like <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Pathology\')">Pathology</span> or <span class="text-teal-600 font-semibold cursor-pointer underline" onclick="fillSearch(\'Internal Medicine\')">Internal Medicine</span>.'}
        </div>
      `;
      return;
    }

    const resources = window.tgdStore.getResources().filter(r => 
      r.title.toLowerCase().includes(q) || 
      r.subject.toLowerCase().includes(q) || 
      r.yearName.toLowerCase().includes(q) ||
      (r.tags && r.tags.some(t => t.toLowerCase().includes(q)))
    );

    const news = window.tgdStore.getNews().filter(n =>
      n.title.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q) ||
      n.excerpt.toLowerCase().includes(q)
    );

    const events = window.tgdStore.getEvents().filter(e =>
      e.title.toLowerCase().includes(q) ||
      e.speaker.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );

    const videos = (window.tgdStore.getVideos ? window.tgdStore.getVideos() : []).filter(v =>
      v.title.toLowerCase().includes(q) ||
      (v.englishTitle && v.englishTitle.toLowerCase().includes(q)) ||
      v.category.toLowerCase().includes(q) ||
      (v.description && v.description.toLowerCase().includes(q))
    );

    const totalCount = resources.length + news.length + events.length + videos.length;

    if (totalCount === 0) {
      resultsContainer.innerHTML = `
        <div class="text-center py-12">
          <svg class="w-10 h-10 text-slate-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <p class="text-slate-600 font-medium">${isAr ? `لا توجد نتائج مطابقة لـ "${query}"` : `No results found for "${query}"`}</p>
        </div>
      `;
      return;
    }

    let html = '';

    if (resources.length > 0) {
      html += `<div class="py-2"><h4 class="text-xs font-bold uppercase tracking-wider text-teal-600 px-2 mb-2">Academic Resources (${resources.length})</h4><div class="space-y-1">`;
      resources.slice(0, 5).forEach(r => {
        html += `
          <a href="academic-resource.html?id=${r.id}" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group">
            <span class="p-2 bg-blue-50 text-blue-700 rounded-lg shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            </span>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-bold text-slate-800 group-hover:text-[#0B1B3D] truncate">${r.title}</div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="font-medium text-slate-600">${r.yearName}</span> &bull; 
                <span>${r.subject}</span> &bull; 
                <span class="text-teal-600 font-semibold">${r.type}</span>
              </div>
            </div>
          </a>
        `;
      });
      html += `</div></div>`;
    }

    if (news.length > 0) {
      html += `<div class="py-2"><h4 class="text-xs font-bold uppercase tracking-wider text-indigo-600 px-2 mb-2">Activities & News (${news.length})</h4><div class="space-y-1">`;
      news.slice(0, 3).forEach(n => {
        html += `
          <a href="news-detail.html?id=${n.id}" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group">
            <span class="p-2 bg-indigo-50 text-indigo-700 rounded-lg shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"/></svg>
            </span>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-bold text-slate-800 group-hover:text-[#0B1B3D] truncate">${n.title}</div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="text-indigo-600 font-semibold">${n.category}</span> &bull; 
                <span>${n.date}</span>
              </div>
            </div>
          </a>
        `;
      });
      html += `</div></div>`;
    }

    if (events.length > 0) {
      html += `<div class="py-2"><h4 class="text-xs font-bold uppercase tracking-wider text-amber-600 px-2 mb-2">Events & Workshops (${events.length})</h4><div class="space-y-1">`;
      events.slice(0, 3).forEach(e => {
        html += `
          <a href="event-detail.html?id=${e.id}" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group">
            <span class="p-2 bg-amber-50 text-amber-700 rounded-lg shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
            </span>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-bold text-slate-800 group-hover:text-[#0B1B3D] truncate">${e.title}</div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="text-amber-600 font-semibold">${e.date}</span> &bull; 
                <span>${e.location}</span>
              </div>
            </div>
          </a>
        `;
      });
      html += `</div></div>`;
    }

    if (videos && videos.length > 0) {
      html += `<div class="py-2"><h4 class="text-xs font-bold uppercase tracking-wider text-rose-600 px-2 mb-2">YouTube Videos & Media (${videos.length})</h4><div class="space-y-1">`;
      videos.slice(0, 3).forEach(v => {
        html += `
          <a href="media.html?play=${v.id}" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition group">
            <span class="p-2 bg-rose-50 text-rose-600 rounded-lg shrink-0 mt-0.5">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            </span>
            <div class="flex-1 min-w-0">
              <div class="text-sm font-bold text-slate-800 group-hover:text-[#0B1B3D] truncate">${v.title}</div>
              <div class="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                <span class="text-rose-600 font-semibold">${v.category}</span> &bull; 
                <span>${v.duration}</span> &bull; 
                <span>${v.views} views</span>
              </div>
            </div>
          </a>
        `;
      });
      html += `</div></div>`;
    }

    resultsContainer.innerHTML = html;
  }

  // Keyboard shortcut listener for Ctrl+K / Cmd+K
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      closeSearchModal();
    }
  });

  // Global Toast Function
  window.tgdToast = function (message, type = 'success') {
    let container = document.getElementById('tgd-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'tgd-toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const colorStyles = {
      success: 'bg-emerald-600 text-white',
      info: 'bg-[#0B1B3D] text-white',
      warning: 'bg-amber-600 text-white',
      error: 'bg-rose-600 text-white'
    }[type] || 'bg-[#0B1B3D] text-white';

    toast.className = `${colorStyles} px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 text-sm font-medium transform transition-all duration-300 translate-y-3 opacity-0 pointer-events-auto`;
    toast.innerHTML = `
      <svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-3', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-x-4');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  };

  window.fillSearch = function (text) {
    const input = document.getElementById('global-search-input');
    if (input) {
      input.value = text;
      executeGlobalSearch(text);
      input.focus();
    }
  };

  // Local file:// preview compatibility: map clean URLs (/about) -> about.html when opened from File Explorer
  function adaptLinksForLocalPreview(rootEl) {
    if (window.location.protocol !== 'file:') return;
    const scope = rootEl || document;
    scope.querySelectorAll('a[href^="/"]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('//')) return;
      if (raw === '/') {
        a.setAttribute('href', 'index.html');
        return;
      }
      const match = raw.match(/^\/([a-zA-Z0-9-]+)([?#].*)?$/);
      if (match && !match[1].includes('.')) {
        a.setAttribute('href', match[1] + '.html' + (match[2] || ''));
      }
    });
  }

  // Intercept clicks on any dynamically-added clean URLs when viewing via file://
  if (window.location.protocol === 'file:') {
    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[href^="/"]');
      if (!a) return;
      const raw = a.getAttribute('href');
      if (!raw || raw.startsWith('//')) return;
      if (raw === '/') {
        e.preventDefault();
        window.location.href = 'index.html';
        return;
      }
      const match = raw.match(/^\/([a-zA-Z0-9-]+)([?#].*)?$/);
      if (match && !match[1].includes('.')) {
        e.preventDefault();
        window.location.href = match[1] + '.html' + (match[2] || '');
      }
    });
  }

  // ==============================================================
  // UNIFIED PREMIUM MOTION ENGINE (Scroll Reveals, Hero Stagger, Counters, Nav Polish)
  // ==============================================================
  function initMotionSystem() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Sticky Navigation Scroll Elevation
    const onScrollNav = () => {
      const nav = document.getElementById('tgd-main-nav');
      if (!nav) return;
      nav.classList.toggle('tgd-nav-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();

    // 2. Smooth Page-Exit Transition on Internal Links (reset safely on bfcache pageshow)
    window.addEventListener('pageshow', () => document.body.classList.remove('tgd-page-leaving'));
    if (!prefersReduced) {
      document.addEventListener('click', (e) => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const href = a.getAttribute('href') || '';
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:') ||
          href.startsWith('javascript:') ||
          a.target === '_blank' ||
          a.hasAttribute('download')
        ) return;
        const isExternal = /^https?:\/\//i.test(href) && !href.startsWith(window.location.origin);
        if (isExternal) return;
        document.body.classList.add('tgd-page-leaving');
      });
    }

    if (prefersReduced) return;

    // 3. Staggered Hero Entrance (first non-ticker section in <main>)
    const mainEl = document.querySelector('main');
    if (mainEl) {
      const heroSec = Array.from(mainEl.children).find(
        el => el.tagName === 'SECTION' && el.id !== 'home-news-ticker-section'
      );
      if (heroSec) {
        const heroTargets = heroSec.querySelectorAll('h1, .lg\\:col-span-7 > *, .lg\\:col-span-5 > *, .max-w-3xl > *, .max-w-4xl > *');
        const uniqueTargets = Array.from(new Set(heroTargets)).filter(el => el.offsetParent !== null).slice(0, 8);
        uniqueTargets.forEach((el, idx) => {
          if (!el.classList.contains('tgd-hero-item')) {
            el.style.setProperty('--tgd-delay', `${Math.min(idx * 65, 340)}ms`);
            el.classList.add('tgd-hero-item');
          }
        });
      }
    }

    // 4. One-Shot Scroll Reveal Observer (Never distractingly re-triggers)
    let revealObserver = null;
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
      );
    }

    const registerReveal = (el, delayMs = 0, variant = 'tgd-reveal') => {
      if (!el || el.dataset.tgdAnimated) return;
      // Never hide elements inside hidden modals or the top marquee/hero
      if (el.closest('#home-news-ticker-section') || el.closest('.fixed')) return;
      el.dataset.tgdAnimated = '1';

      const rect = el.getBoundingClientRect();
      // Elements already in or above the viewport reveal immediately
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.classList.add(variant, 'is-visible');
        return;
      }

      if (delayMs > 0) el.style.setProperty('--tgd-delay', `${delayMs}ms`);
      el.classList.add(variant);
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    };

    const scanRevealTargets = (root) => {
      if (!root) return;
      // Progressive stagger for cards & articles inside grids
      const cards = root.querySelectorAll('.tgd-card, article');
      cards.forEach((card, idx) => {
        const stagger = (idx % 4) * 65;
        registerReveal(card, stagger, 'tgd-reveal');
      });

      // Below-the-fold sections (skip ticker & first hero)
      if (root === mainEl || root === document) {
        const sections = Array.from(document.querySelectorAll('main > section')).filter(
          (sec, i) => sec.id !== 'home-news-ticker-section' && i > 0
        );
        sections.forEach(sec => {
          const headings = sec.querySelectorAll('h2, h3');
          headings.forEach(h => {
            if (!h.closest('.tgd-card') && !h.closest('article')) {
              registerReveal(h, 0, 'tgd-reveal');
            }
          });
        });
      }
    };

    if (mainEl) {
      scanRevealTargets(mainEl);
      // Automatically animate dynamically rendered cards (resources, news, team, videos)
      const mutObs = new MutationObserver((mutations) => {
        for (const m of mutations) {
          m.addedNodes.forEach(node => {
            if (node.nodeType === 1) {
              if (node.matches && (node.matches('.tgd-card') || node.matches('article'))) {
                registerReveal(node, 40, 'tgd-reveal');
              } else if (node.querySelectorAll) {
                scanRevealTargets(node);
              }
            }
          });
        }
      });
      mutObs.observe(mainEl, { childList: true, subtree: true });
    }

    // 5. Scroll-Triggered Animated Stat Counters
    const animateCounter = (el) => {
      if (!el || el.dataset.tgdCounted) return;
      const raw = (el.textContent || '').trim();
      const match = raw.match(/^([+\-]?)(\d+(?:[.,]\d+)?)(.*)$/);
      if (!match) return;

      const prefix = match[1] || '';
      const numStr = match[2];
      const suffix = match[3] || '';
      const hasComma = numStr.includes(',');
      const hasDecimal = !hasComma && numStr.includes('.');
      const decimals = hasDecimal ? numStr.split('.')[1].length : 0;
      const target = parseFloat(numStr.replace(/,/g, ''));
      if (isNaN(target) || target === 0) return;

      el.dataset.tgdCounted = '1';
      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
        const current = target * eased;
        let formatted;
        if (hasDecimal) {
          formatted = current.toFixed(decimals);
        } else {
          const rounded = Math.round(current);
          formatted = hasComma ? rounded.toLocaleString('en-US') : String(rounded);
        }
        el.textContent = `${prefix}${formatted}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = raw; // guarantee exact final text
        }
      };
      requestAnimationFrame(step);
    };

    const counterSelectors = '#stat-summaries, #stat-years, #stat-campaigns, #stat-students, [data-counter]';
    const counterEls = document.querySelectorAll(counterSelectors);
    if (counterEls.length && 'IntersectionObserver' in window) {
      const counterObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      counterEls.forEach(el => counterObs.observe(el));
    }
  }

  // Re-render when language changes
  window.addEventListener('tgd:langchange', () => {
    renderHeader();
    renderFooter();
    adaptLinksForLocalPreview();
    if (window.tgdI18n) window.tgdI18n.applyLanguage(window.tgdI18n.getLang());
    // remove modal so it regenerates with current language text
    const m = document.getElementById('tgd-search-modal');
    if (m) m.remove();
  });

  // ==============================================================
  // SUBTLE WINTER SNOWFALL CANVAS (Lightweight, Non-Intrusive, Toggleable)
  // ==============================================================
  let snowRafId = null;
  let snowEnabled = localStorage.getItem('tgd_winter_snow') !== 'off';

  function initWinterSnow() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !snowEnabled) {
      stopWinterSnow();
      return;
    }

    let canvas = document.getElementById('tgd-snow-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'tgd-snow-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Gentle, minimal count (34 snowflakes on desktop, 20 on mobile)
    const count = w < 640 ? 20 : 34;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.4 + Math.random() * 2.4,
      speedY: 0.45 + Math.random() * 0.85,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.008 + Math.random() * 0.012,
      opacity: 0.35 + Math.random() * 0.45
    }));

    const draw = () => {
      if (!snowEnabled) return;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.drift += f.driftSpeed;
        f.x += Math.sin(f.drift) * 0.45;

        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        if (f.x > w + 6) f.x = -6;
        if (f.x < -6) f.x = w + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        // Soft ice-blue/white tint visible gently on both white and navy backgrounds
        ctx.fillStyle = `rgba(186, 224, 250, ${f.opacity})`;
        ctx.fill();
      }
      snowRafId = requestAnimationFrame(draw);
    };

    if (snowRafId) cancelAnimationFrame(snowRafId);
    draw();
  }

  function stopWinterSnow() {
    if (snowRafId) {
      cancelAnimationFrame(snowRafId);
      snowRafId = null;
    }
    const canvas = document.getElementById('tgd-snow-canvas');
    if (canvas) canvas.remove();
  }

  window.toggleTgdSnow = function () {
    snowEnabled = !snowEnabled;
    localStorage.setItem('tgd_winter_snow', snowEnabled ? 'on' : 'off');
    const btn = document.getElementById('tgd-snow-toggle');
    if (btn) btn.style.opacity = snowEnabled ? '1' : '0.45';
    if (snowEnabled) initWinterSnow();
    else stopWinterSnow();
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    adaptLinksForLocalPreview();
    // Initialize motion after initial page scripts populate stats/cards
    requestAnimationFrame(() => {
      initMotionSystem();
      initWinterSnow();
    });
  });

  window.openSearchModal = openSearchModal;
  window.closeSearchModal = closeSearchModal;

})();
