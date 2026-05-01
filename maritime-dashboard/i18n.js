// ── MARITIME ASSISTANT — Shared i18n + User Profile Panel ────────────────
// Included in all 4 pages via <script src="i18n.js"></script>

const TRANSLATIONS = {
  en: {
    // Nav
    nav_fleet: 'Fleet Overview',
    nav_pms: 'PMS Approvals',
    nav_inventory: 'Inventory',
    nav_sync: 'Sync Control',
    nav_diagnostics: 'Diagnostics',
    nav_logout: 'Logout',
    // Topbar
    app_title: 'MARITIME ASSISTANT',
    search_placeholder: 'SEARCH VESSELS...',
    // Profile panel
    profile_title: 'USER PROFILE',
    profile_name: 'Capt. A. Ereneser',
    profile_role: 'Fleet Operations Manager',
    profile_vessel: 'HQ — Shore Control',
    profile_language: 'Language',
    profile_lang_en: 'English',
    profile_lang_tr: 'Türkçe',
    profile_settings: 'Account Settings',
    profile_logout: 'Log Out',
    profile_theme: 'Theme',
    profile_theme_dark: 'Dark Mode',
    profile_version: 'Vessel ERP v4.2',
    // Toast messages
    toast_lang_en: 'Language set to English',
    toast_lang_tr: 'Dil Türkçe olarak ayarlandı',
    toast_logout: 'Logging out...',
    toast_settings: 'Account settings coming soon',
    // Index page
    kpi_total_vessels: 'TOTAL VESSELS',
    kpi_active_jobs: 'ACTIVE JOBS',
    kpi_pending: 'PENDING APPROVALS',
    kpi_active_now: 'ACTIVE NOW',
    kpi_critical: '3 CRITICAL',
    kpi_click: 'Click to review →',
    sync_status: 'SYNC STATUS',
    btn_force_sync: 'FORCE GLOBAL SYNC',
    btn_syncing: 'SYNCING...',
    map_label: 'GLOBAL FLEET POSITION',
    map_hint: 'CLICK PINS FOR DETAILS',
    // Inventory
    inv_title: 'Global Inventory Status',
    inv_new_req: 'NEW REQUISITION',
    inv_search: 'Search PN, Nomenclature...',
    // PMS
    pms_title: 'Pending Approvals',
    pms_approve: 'APPROVE MAINTENANCE',
    pms_clarify: 'REQUEST CLARIFICATION',
    // Sync
    sync_title: 'SYNC CONTROL CENTER',
    sync_force: 'FORCE MANUAL SYNC',
    // Common
    btn_close: 'Close',
    btn_cancel: 'CANCEL',
    btn_confirm: 'CONFIRM',
  },
  tr: {
    // Nav
    nav_fleet: 'Filo Genel Görünümü',
    nav_pms: 'PMS Onayları',
    nav_inventory: 'Envanter',
    nav_sync: 'Senkronizasyon',
    nav_diagnostics: 'Tanılamalar',
    nav_logout: 'Çıkış Yap',
    // Topbar
    app_title: 'DENİZCİLİK ASİSTANI',
    search_placeholder: 'GEMİ ARA...',
    // Profile panel
    profile_title: 'KULLANICI PROFİLİ',
    profile_name: 'Kpt. A. Ereneser',
    profile_role: 'Filo Operasyon Müdürü',
    profile_vessel: 'Merkez — Kıyı Kontrolü',
    profile_language: 'Dil',
    profile_lang_en: 'English',
    profile_lang_tr: 'Türkçe',
    profile_settings: 'Hesap Ayarları',
    profile_logout: 'Çıkış Yap',
    profile_theme: 'Tema',
    profile_theme_dark: 'Karanlık Mod',
    profile_version: 'Vessel ERP v4.2',
    // Toast messages
    toast_lang_en: 'Language set to English',
    toast_lang_tr: 'Dil Türkçe olarak ayarlandı',
    toast_logout: 'Çıkış yapılıyor...',
    toast_settings: 'Hesap ayarları yakında eklenecek',
    // Index page
    kpi_total_vessels: 'TOPLAM GEMİ',
    kpi_active_jobs: 'AKTİF İŞLER',
    kpi_pending: 'BEKLEYEN ONAYLAR',
    kpi_active_now: 'ŞU AN AKTİF',
    kpi_critical: '3 KRİTİK',
    kpi_click: 'İncelemek için tıkla →',
    sync_status: 'SENKRON DURUMU',
    btn_force_sync: 'ZORLA GLOBAL SENKRON',
    btn_syncing: 'SENKRONİZE EDİLİYOR...',
    map_label: 'KÜRESEL FİLO KONUMU',
    map_hint: 'DETAYLAR İÇİN PİNLERE TIK',
    // Inventory
    inv_title: 'Küresel Envanter Durumu',
    inv_new_req: 'YENİ REKİZİSYON',
    inv_search: 'PN veya Adı Ara...',
    // PMS
    pms_title: 'Bekleyen Onaylar',
    pms_approve: 'BAKIM ONAYLA',
    pms_clarify: 'AÇIKLAMA İSTE',
    // Sync
    sync_title: 'SENKRONIZASYON MERKEZİ',
    sync_force: 'ZORLA MANUEL SENKRON',
    // Common
    btn_close: 'Kapat',
    btn_cancel: 'İPTAL',
    btn_confirm: 'ONAYLA',
  }
};

// ── Language state ────────────────────────────────────────
let currentLang = localStorage.getItem('maritime_lang') || 'en';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS['en'] && TRANSLATIONS['en'][key]) || key;
}

function setLang(lang) {
  if (lang !== 'en' && lang !== 'tr') return;
  currentLang = lang;
  localStorage.setItem('maritime_lang', lang);
  applyTranslations();
  updateProfilePanel();
  updateLangButtons();
  // Toast (use the global showToast if available)
  if (typeof showToast === 'function') {
    showToast(t(lang === 'en' ? 'toast_lang_en' : 'toast_lang_tr'), 'success');
  }
}

function applyTranslations() {
  // data-i18n attribute: replace textContent
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  // data-i18n-placeholder: replace placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
}

function updateLangButtons() {
  const btnEn = document.getElementById('lang-btn-en');
  const btnTr = document.getElementById('lang-btn-tr');
  if (!btnEn || !btnTr) return;
  if (currentLang === 'en') {
    btnEn.classList.add('bg-[#a4e6ff]','text-[#003543]');
    btnEn.classList.remove('bg-[#25293a]','text-[#dee1f7]');
    btnTr.classList.add('bg-[#25293a]','text-[#dee1f7]');
    btnTr.classList.remove('bg-[#a4e6ff]','text-[#003543]');
  } else {
    btnTr.classList.add('bg-[#a4e6ff]','text-[#003543]');
    btnTr.classList.remove('bg-[#25293a]','text-[#dee1f7]');
    btnEn.classList.add('bg-[#25293a]','text-[#dee1f7]');
    btnEn.classList.remove('bg-[#a4e6ff]','text-[#003543]');
  }
}

// ── Profile Panel HTML ────────────────────────────────────
function buildProfilePanel() {
  const existing = document.getElementById('profile-panel');
  if (existing) return; // already built

  const panel = document.createElement('div');
  panel.id = 'profile-panel';
  panel.innerHTML = `
    <div class="flex items-center justify-between px-5 py-4 border-b border-slate-800 sticky top-0 bg-[#0e1322]">
      <span id="pp-title" class="font-['Space_Grotesk'] font-bold text-xs tracking-widest uppercase text-cyan-400">${t('profile_title')}</span>
      <button onclick="closeProfilePanel()" class="text-slate-400 hover:text-white p-1">
        <span class="material-symbols-outlined text-[20px]">close</span>
      </button>
    </div>

    <!-- Avatar + Info -->
    <div class="px-5 py-6 border-b border-slate-800 flex items-center gap-4">
      <div class="relative">
        <div class="w-16 h-16 rounded-full border-2 border-[#a4e6ff] overflow-hidden flex-shrink-0">
          <img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbpX6Ji7BpIXSo0PwNZA5002iA_nC5k7Aqpwdw44hOptp8J_i2G6HP5sjcL8cb-5OkS4KO0LVzRAtobhPssLQHuB2MXPIdzvbp8z38crhWGLPBmqrTEen2dJpNOEtN90aOVjEfEjgyo__Ra0Gkuq9q19o_klP1Ca8uIszwF1HfGRIm29Ua16AdASkJpmUqjfjpmaooX68k2APgad12tohPHMNP0ALK62wEizwoVixnODmUvRarFCY3AOfAL9c3UcN_8fgZPmgr4hkf" alt="Officer"/>
        </div>
        <div class="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-[#a4e6ff] border-2 border-[#0e1322]"></div>
      </div>
      <div>
        <div id="pp-name" class="font-['Space_Grotesk'] font-bold text-[#dee1f7] text-base">${t('profile_name')}</div>
        <div id="pp-role" class="font-['Space_Grotesk'] text-xs text-[#859399] mt-0.5">${t('profile_role')}</div>
        <div id="pp-vessel" class="font-['Space_Grotesk'] text-xs text-[#a4e6ff] mt-1 flex items-center gap-1">
          <span class="material-symbols-outlined text-[12px]">anchor</span>
          <span>${t('profile_vessel')}</span>
        </div>
      </div>
    </div>

    <!-- Language Switch -->
    <div class="px-5 py-5 border-b border-slate-800">
      <div id="pp-lang-label" class="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase text-[#859399] mb-3">${t('profile_language')}</div>
      <div class="flex gap-2">
        <button id="lang-btn-en" onclick="setLang('en')"
          class="flex-1 h-10 rounded font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2">
          <span>🇬🇧</span> <span>${t('profile_lang_en')}</span>
        </button>
        <button id="lang-btn-tr" onclick="setLang('tr')"
          class="flex-1 h-10 rounded font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2">
          <span>🇹🇷</span> <span>${t('profile_lang_tr')}</span>
        </button>
      </div>
    </div>

    <!-- Theme -->
    <div class="px-5 py-5 border-b border-slate-800">
      <div id="pp-theme-label" class="font-['Space_Grotesk'] text-[10px] font-bold tracking-widest uppercase text-[#859399] mb-3">${t('profile_theme')}</div>
      <div class="flex items-center justify-between bg-[#1a1f2f] border border-[#3c494e] rounded px-4 py-3">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-[#a4e6ff] text-[20px]">dark_mode</span>
          <span id="pp-theme-dark" class="font-['Space_Grotesk'] text-sm text-[#dee1f7]">${t('profile_theme_dark')}</span>
        </div>
        <!-- Toggle (always on — dark only) -->
        <div class="w-10 h-6 bg-[#a4e6ff] rounded-full relative cursor-pointer" onclick="showToast('Dark mode is always on for maritime use', 'info')">
          <div class="w-4 h-4 bg-[#003543] rounded-full absolute right-1 top-1 shadow transition-all"></div>
        </div>
      </div>
    </div>

    <!-- Actions -->
    <div class="px-5 py-5 space-y-2">
      <button onclick="profileSettings()" class="w-full h-12 flex items-center gap-3 px-4 bg-[#1a1f2f] border border-[#3c494e] rounded text-[#dee1f7] hover:border-[#a4e6ff] hover:text-[#a4e6ff] transition-all font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase">
        <span class="material-symbols-outlined text-[18px]">manage_accounts</span>
        <span id="pp-settings-btn">${t('profile_settings')}</span>
      </button>
      <button onclick="profileLogout()" class="w-full h-12 flex items-center gap-3 px-4 bg-[#93000a]/20 border border-[#ffb4ab]/40 rounded text-[#ffb4ab] hover:bg-[#93000a]/40 hover:border-[#ffb4ab] transition-all font-['Space_Grotesk'] text-xs font-bold tracking-widest uppercase">
        <span class="material-symbols-outlined text-[18px]">logout</span>
        <span id="pp-logout-btn">${t('profile_logout')}</span>
      </button>
    </div>

    <!-- Version -->
    <div class="px-5 pb-5 text-center">
      <div id="pp-version" class="font-['Space_Grotesk'] text-[10px] text-[#3c494e] tracking-widest">${t('profile_version')}</div>
    </div>
  `;

  // Style the panel
  panel.style.cssText = `
    position:fixed; top:4rem; right:0; width:320px;
    background:#0e1322; border-left:1px solid #3c494e;
    z-index:201; transform:translateX(100%);
    transition:transform 0.3s ease;
    height:calc(100vh - 4rem); overflow-y:auto;
  `;
  document.body.appendChild(panel);
  updateLangButtons();
}

function updateProfilePanel() {
  const mappings = {
    'pp-title': 'profile_title',
    'pp-name': 'profile_name',
    'pp-role': 'profile_role',
    'pp-lang-label': 'profile_language',
    'pp-theme-label': 'profile_theme',
    'pp-theme-dark': 'profile_theme_dark',
    'pp-settings-btn': 'profile_settings',
    'pp-logout-btn': 'profile_logout',
    'pp-version': 'profile_version',
  };
  Object.entries(mappings).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = t(key);
  });
  // vessel span inside pp-vessel
  const vesselSpan = document.querySelector('#profile-panel #pp-vessel span:last-child');
  if (vesselSpan) vesselSpan.textContent = t('profile_vessel');
}

function openProfilePanel() {
  buildProfilePanel();
  // Close other panels
  ['notif-panel','vessel-drawer','filter-panel','conflict-panel'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  });
  const panel = document.getElementById('profile-panel');
  const overlay = document.getElementById('overlay');
  panel.style.transform = 'translateX(0)';
  if (overlay) {
    overlay.classList.add('show');
    overlay._prevOnclick = overlay.onclick;
    overlay.onclick = closeProfilePanel;
  }
}

function closeProfilePanel() {
  const panel = document.getElementById('profile-panel');
  if (panel) panel.style.transform = 'translateX(100%)';
  const overlay = document.getElementById('overlay');
  if (overlay) {
    overlay.classList.remove('show');
    // Restore original overlay handler if any
    if (overlay._prevOnclick) { overlay.onclick = overlay._prevOnclick; delete overlay._prevOnclick; }
  }
}

function profileSettings() {
  if (typeof showToast === 'function') showToast(t('toast_settings'), 'info');
}

function profileLogout() {
  if (typeof showToast === 'function') showToast(t('toast_logout'), 'warning');
  setTimeout(() => { closeProfilePanel(); }, 1500);
}

// ── Init on DOM ready ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Ensure closeAllPanels exists on pages that don't define it
  if (typeof window.closeAllPanels === 'undefined') {
    window.closeAllPanels = closeProfilePanel;
  }

  buildProfilePanel();
  applyTranslations();
  updateLangButtons();
});
