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
    // Notifications panel
    notif_title: 'Notifications',
    notif_weather_title: 'Weather Alert',
    notif_weather_body: "Oceanic Voyager — Severe weather Sector 4. Route deviation required.",
    notif_stock_title: 'Critical Stock',
    notif_stock_body: 'FLTR-092-B stock reached 0. Auto-requisition created.',
    notif_pms_title: 'PMS Approval',
    notif_pms_body: 'Job #8842-A submitted by Chief Eng. Davis. Awaiting review.',
    notif_sync_fail_title: 'Sync Failed',
    notif_sync_fail_body: 'MV Pacific — Last sync 4 hours ago. Connection lost.',
    notif_sync_ok_title: 'Sync Complete',
    notif_sync_ok_body: 'MV Nordic — All data synchronized successfully.',
    time_2min: '2 MIN AGO',
    time_14min: '14 MIN AGO',
    time_2hr: '2 HR AGO',
    time_4hr: '4 HR AGO',
    time_5hr: '5 HR AGO',
    // Index KPI cards (hardcoded)
    kpi_active_now_label: 'ACTIVE NOW',
    kpi_3critical: '3 CRITICAL',
    kpi_click_review: 'Click to review →',
    kpi_67pct: '67% completed',
    // Map
    map_click_hint: 'CLICK PINS FOR DETAILS',
    // Sync panel (index)
    sync_mv_baltic: 'MV Baltic Sync',
    // Vessel drawer
    drawer_title: 'VESSEL DETAIL',
    vessel_status: 'STATUS',
    vessel_location: 'LOCATION',
    vessel_speed: 'SPEED',
    vessel_heading: 'HEADING',
    vessel_crew: 'CREW',
    vessel_open_jobs: 'OPEN JOBS',
    vessel_port_eta: 'PORT ETA',
    vessel_last_sync: 'LAST SYNC',
    vessel_view: 'VIEW VESSEL',
    // Alert banner
    alert_urgent: 'URGENT RISK ALERT',
    alert_body: "Vessel 'Oceanic Voyager' reporting severe weather warning in Sector 4. Route deviation required.",
    alert_ack: 'ACK',
    // Inventory page
    inv_page_title: 'Global Inventory Status',
    inv_live_feed: 'Live Feed',
    inv_filters: 'FILTERS',
    inv_filter_title: 'Filters',
    inv_filter_stock: 'STOCK LEVEL',
    inv_filter_below_min: 'Below Minimum (Critical)',
    inv_filter_optimal: 'Optimal Stock',
    inv_filter_over: 'Overstocked',
    inv_filter_cat: 'CATEGORY',
    inv_filter_er: 'Engine Room',
    inv_filter_nav: 'Bridge / Nav',
    inv_filter_deck: 'Deck Equipment',
    inv_filter_safety: 'Safety / HSEQ',
    inv_filter_vessel: 'VESSEL',
    inv_filter_apply: 'APPLY FILTERS',
    inv_modal_title: 'New Requisition',
    inv_modal_pn: 'Part Number',
    inv_modal_nom: 'Nomenclature',
    inv_modal_qty: 'Quantity',
    inv_modal_priority: 'Priority',
    inv_modal_notes: 'Notes',
    inv_modal_submit: 'SUBMIT',
    inv_critical_title: 'CRITICAL SHORTAGES DETECTED',
    inv_req_queue: 'AUTO-REQUISITION QUEUE',
    inv_master_index: 'MASTER INVENTORY INDEX',
    inv_col_pn: 'PART NUMBER ↕',
    inv_col_nom: 'NOMENCLATURE ↕',
    inv_col_loc: 'LOCATION',
    inv_col_stock: 'STOCK ↕',
    inv_col_min: 'MIN',
    inv_col_action: 'ACTION',
    inv_approve: 'APPROVE',
    inv_toast_filters: 'Filters applied',
    inv_toast_pn_required: 'Part Number and Nomenclature required',
    // PMS page
    pms_page_title: 'Pending Approvals',
    pms_3critical: '3 CRITICAL',
    pms_all_clear: 'ALL CLEAR',
    pms_confirm_title: 'Confirm Approval',
    pms_confirm_job: 'Job',
    pms_confirm_by: 'Submitted By',
    pms_confirm_status: 'Status',
    pms_confirm_notes: 'Approval Notes (optional)',
    pms_clarif_title: 'Request Clarification',
    pms_clarif_regarding: 'Regarding',
    pms_clarif_templates: 'Quick Templates',
    pms_clarif_msg_label: 'Message to Engineer',
    pms_clarif_send: 'SEND',
    pms_btn_request_clarif: 'REQUEST CLARIFICATION',
    pms_btn_approve: 'APPROVE MAINTENANCE',
    pms_btn_approved: 'APPROVED ✓',
    pms_priority_label: 'PRIORITY',
    pms_submitted_by: 'SUBMITTED BY',
    pms_visual_evidence: 'VISUAL EVIDENCE',
    pms_click_enlarge: '— click to enlarge',
    pms_before: 'BEFORE',
    pms_after: 'AFTER',
    pms_counter_readings: 'COUNTER READINGS',
    pms_engine_hours: 'ENGINE HOURS',
    pms_cylinder_wear: 'CYLINDER WEAR',
    pms_wear_limit: 'Limit',
    pms_of_limit: '% of limit',
    pms_wear_na: 'N/A for this job type',
    pms_wear_check: 'WEAR CHECK',
    pms_audit_log: 'AUDIT LOG',
    pms_approved_by: 'Approved by Technical Manager',
    pms_just_now: 'Just now — Tech. Manager',
    pms_toast_no_notif: 'No new notifications',
    pms_toast_settings: 'Settings coming soon',
    pms_toast_msg_required: 'Please enter a message',
    // Sync page
    sync_page_title: 'Sync Control Center',
    sync_offline_mode: 'OFFLINE-FIRST MODE ACTIVE • DELTA MONITORING',
    sync_force_btn: 'Force Manual Sync',
    sync_force_btn_active: 'Syncing...',
    sync_delta_feed: 'Delta Sync Feed',
    sync_telemetry: 'Uplink Telemetry',
    sync_bandwidth: 'BANDWIDTH',
    sync_latency: 'LATENCY',
    sync_daily: 'DAILY TRANSFER',
    sync_conflicts_title: 'Action Required: Data Conflicts',
    sync_module_inv: 'Module: Inventory',
    sync_module_hrs: 'Module: Running Hours',
    sync_pending: 'PENDING RESOLUTION',
    sync_ship_record: 'SHIP RECORD (LOCAL)',
    sync_office_record: 'OFFICE RECORD (CLOUD)',
    sync_stock_qty: 'STOCK QUANTITY',
    sync_last_updated: 'LAST UPDATED',
    sync_user: 'USER',
    sync_total_hours: 'TOTAL HOURS',
    sync_logged_by: 'LOGGED BY',
    sync_keep_ship: 'Keep Ship Data',
    sync_keep_office: 'Keep Office Data',
    sync_clear_log: 'CLEAR LOG',
    sync_resolved: '✓ RESOLVED',
    sync_all_resolved: 'All conflicts resolved — Sync queue clear',
    sync_feed_cleared: 'Sync feed cleared',
    sync_merge_title: 'Manual Merge',
    sync_merge_final: 'Final Value',
    sync_merge_reason: 'Merge Reason',
    sync_merge_info: 'This merged value will be applied to both ship (local) and office (cloud) records. It will be logged in the audit trail.',
    sync_merge_apply: 'APPLY MERGE',
    sync_merge_val_required: 'Enter a final value',
    sync_initiated: 'Manual sync initiated — connecting to 4 vessels',
    sync_complete: 'Manual sync complete',
    // Dark mode toast (profile panel)
    toast_dark_mode: 'Dark mode is always on for maritime use',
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
    // Notifications panel
    notif_title: 'Bildirimler',
    notif_weather_title: 'Hava Uyarısı',
    notif_weather_body: 'Oceanic Voyager — Sektör 4\'te şiddetli hava koşulları. Rota sapması gerekli.',
    notif_stock_title: 'Kritik Stok',
    notif_stock_body: 'FLTR-092-B stoğu sıfırlandı. Otomatik requisition oluşturuldu.',
    notif_pms_title: 'PMS Onayı',
    notif_pms_body: 'İş #8842-A, Baş Müh. Davis tarafından gönderildi. İnceleme bekleniyor.',
    notif_sync_fail_title: 'Senkron Başarısız',
    notif_sync_fail_body: 'MV Pacific — Son senkron 4 saat önce. Bağlantı kesildi.',
    notif_sync_ok_title: 'Senkron Tamamlandı',
    notif_sync_ok_body: 'MV Nordic — Tüm veriler başarıyla senkronize edildi.',
    time_2min: '2 DAK. ÖNCE',
    time_14min: '14 DAK. ÖNCE',
    time_2hr: '2 SA. ÖNCE',
    time_4hr: '4 SA. ÖNCE',
    time_5hr: '5 SA. ÖNCE',
    // Index KPI cards
    kpi_active_now_label: 'ŞU AN AKTİF',
    kpi_3critical: '3 KRİTİK',
    kpi_click_review: 'İncelemek için tıkla →',
    kpi_67pct: '%67 tamamlandı',
    // Map
    map_click_hint: 'DETAYLAR İÇİN PİNLERE TIK',
    // Sync panel (index)
    sync_mv_baltic: 'MV Baltic Senkron',
    // Vessel drawer
    drawer_title: 'GEMİ DETAYI',
    vessel_status: 'DURUM',
    vessel_location: 'KONUM',
    vessel_speed: 'HIZ',
    vessel_heading: 'ROTA',
    vessel_crew: 'MÜRETTEBAт',
    vessel_open_jobs: 'AÇIk İŞLER',
    vessel_port_eta: 'LİMAN TVG',
    vessel_last_sync: 'SON SENKRON',
    vessel_view: 'GEMİYİ GÖR',
    // Alert banner
    alert_urgent: 'ACİL RİSK UYARISI',
    alert_body: "'Oceanic Voyager' gemisi Sektör 4'te şiddetli hava uyarısı bildiriyor. Rota sapması gerekli.",
    alert_ack: 'TAM.',
    // Inventory page
    inv_page_title: 'Küresel Envanter Durumu',
    inv_live_feed: 'Canlı Akış',
    inv_filters: 'FİLTRELER',
    inv_filter_title: 'Filtreler',
    inv_filter_stock: 'STOK SEVİYESİ',
    inv_filter_below_min: 'Minimum Altında (Kritik)',
    inv_filter_optimal: 'Optimal Stok',
    inv_filter_over: 'Fazla Stok',
    inv_filter_cat: 'KATEGORİ',
    inv_filter_er: 'Makine Dairesi',
    inv_filter_nav: 'Köprü / Seyir',
    inv_filter_deck: 'Güverte Ekipmanı',
    inv_filter_safety: 'Emniyet / SÇTK',
    inv_filter_vessel: 'GEMİ',
    inv_filter_apply: 'FİLTRELERİ UYGULA',
    inv_modal_title: 'Yeni Requisition',
    inv_modal_pn: 'Parça Numarası',
    inv_modal_nom: 'Adlandırma',
    inv_modal_qty: 'Miktar',
    inv_modal_priority: 'Öncelik',
    inv_modal_notes: 'Notlar',
    inv_modal_submit: 'GÖNDER',
    inv_critical_title: 'KRİTİK EKSİKLİKLER TESPİT EDİLDİ',
    inv_req_queue: 'OTOMATİK REKİZİSYON KUYRUĞU',
    inv_master_index: 'ANA ENVANTER İNDEKSİ',
    inv_col_pn: 'PARÇA NO ↕',
    inv_col_nom: 'ADLANDIRMA ↕',
    inv_col_loc: 'KONUM',
    inv_col_stock: 'STOK ↕',
    inv_col_min: 'MİN',
    inv_col_action: 'İŞLEM',
    inv_approve: 'ONAYLA',
    inv_toast_filters: 'Filtreler uygulandı',
    inv_toast_pn_required: 'Parça Numarası ve Adlandırma zorunludur',
    // PMS page
    pms_page_title: 'Bekleyen Onaylar',
    pms_3critical: '3 KRİTİK',
    pms_all_clear: 'SORUNSUZ',
    pms_confirm_title: 'Onayı Doğrula',
    pms_confirm_job: 'İş',
    pms_confirm_by: 'Gönderen',
    pms_confirm_status: 'Durum',
    pms_confirm_notes: 'Onay Notları (isteğe bağlı)',
    pms_clarif_title: 'Açıklama İste',
    pms_clarif_regarding: 'Konu',
    pms_clarif_templates: 'Hızlı Şablonlar',
    pms_clarif_msg_label: 'Mühendise Mesaj',
    pms_clarif_send: 'GÖNDER',
    pms_btn_request_clarif: 'AÇIKLAMA İSTE',
    pms_btn_approve: 'BAKIM ONAYLA',
    pms_btn_approved: 'ONAYLANDI ✓',
    pms_priority_label: 'ÖNCELİK',
    pms_submitted_by: 'GÖNDEREN',
    pms_visual_evidence: 'GÖRSEL KANIT',
    pms_click_enlarge: '— büyütmek için tıkla',
    pms_before: 'ÖNCE',
    pms_after: 'SONRA',
    pms_counter_readings: 'SAYAÇ OKUMALARI',
    pms_engine_hours: 'MOTOR SAATİ',
    pms_cylinder_wear: 'SİLİNDİR AŞINMASI',
    pms_wear_limit: 'Limit',
    pms_of_limit: '% limit',
    pms_wear_na: 'Bu iş türü için geçerli değil',
    pms_wear_check: 'AŞINMA KONTROLÜ',
    pms_audit_log: 'DENETİM KAYDI',
    pms_approved_by: 'Teknik Müdür tarafından onaylandı',
    pms_just_now: 'Şimdi — Teknik Müdür',
    pms_toast_no_notif: 'Yeni bildirim yok',
    pms_toast_settings: 'Ayarlar yakında eklenecek',
    pms_toast_msg_required: 'Lütfen bir mesaj girin',
    // Sync page
    sync_page_title: 'Senkronizasyon Kontrol Merkezi',
    sync_offline_mode: 'ÇEVRİMDIŞI-ÖNCE MODU AKTİF • DELTA İZLEME',
    sync_force_btn: 'Zorla Manuel Senkron',
    sync_force_btn_active: 'Senkronize Ediliyor...',
    sync_delta_feed: 'Delta Senkron Akışı',
    sync_telemetry: 'Uplink Telemetrisi',
    sync_bandwidth: 'BANT GENİŞLİĞİ',
    sync_latency: 'GECİKME',
    sync_daily: 'GÜNLÜK TRANSFER',
    sync_conflicts_title: 'İşlem Gerekli: Veri Çakışmaları',
    sync_module_inv: 'Modül: Envanter',
    sync_module_hrs: 'Modül: Çalışma Saatleri',
    sync_pending: 'ÇÖZÜM BEKLİYOR',
    sync_ship_record: 'GEMİ KAYDI (YEREL)',
    sync_office_record: 'OFİS KAYDI (BULUT)',
    sync_stock_qty: 'STOK MİKTARI',
    sync_last_updated: 'SON GÜNCELLEME',
    sync_user: 'KULLANICI',
    sync_total_hours: 'TOPLAM SAAT',
    sync_logged_by: 'KAYDEDEN',
    sync_keep_ship: 'Gemi Verisini Koru',
    sync_keep_office: 'Ofis Verisini Koru',
    sync_clear_log: 'KAYDI TEMİZLE',
    sync_resolved: '✓ ÇÖZÜLDÜ',
    sync_all_resolved: 'Tüm çakışmalar çözüldü — Senkron kuyruğu temizlendi',
    sync_feed_cleared: 'Senkron akışı temizlendi',
    sync_merge_title: 'Manuel Birleştirme',
    sync_merge_final: 'Nihai Değer',
    sync_merge_reason: 'Birleştirme Nedeni',
    sync_merge_info: 'Bu birleştirilmiş değer hem gemi (yerel) hem de ofis (bulut) kayıtlarına uygulanacak. Denetim kaydına eklenecektir.',
    sync_merge_apply: 'BİRLEŞTİRMEYİ UYGULA',
    sync_merge_val_required: 'Nihai değer giriniz',
    sync_initiated: 'Manuel senkron başlatıldı — 4 gemiye bağlanılıyor',
    sync_complete: 'Manuel senkron tamamlandı',
    // Dark mode toast (profile panel)
    toast_dark_mode: 'Karanlık mod denizcilik kullanımı için her zaman açık',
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
        <div class="w-10 h-6 bg-[#a4e6ff] rounded-full relative cursor-pointer" onclick="showToast(t('toast_dark_mode'), 'info')">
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
