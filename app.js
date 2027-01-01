/* ==========================================================
   ข้อมูลเว็บไซต์กลุ่มงานบริหารทั่วไป โรงเรียนอนุบาลอุตรดิตถ์
   แก้ไขข่าวสาร ขอบข่ายงาน และรายการเอกสารได้จากส่วนนี้
   ========================================================== */

const NEWS_ITEMS = [
  {
    id: 'n1',
    category: 'activity',
    tagLabel: 'ข่าวกิจกรรม',
    date: 'ตัวอย่าง · ประจำภาคเรียนที่ 1',
    title: 'กิจกรรมปรับภูมิทัศน์และพัฒนาสภาพแวดล้อมโรงเรียนให้สะอาด ปลอดภัย',
    summary:
      'กลุ่มงานบริหารทั่วไปร่วมกับคณะครูและบุคลากร ดำเนินกิจกรรมดูแลพื้นที่อาคารเรียน สนามเด็กเล่น และจุดพักคอยเพื่อเตรียมความพร้อมในการเปิดภาคเรียน',
    content: [
      'ตรวจสอบความเรียบร้อยของระบบไฟฟ้า พัดลม แสงสว่าง และอุปกรณ์ภายในห้องเรียนทุกอาคาร',
      'ตัดแต่งกิ่งไม้ ทำความสะอาดทางเดิน และจัดระเบียบป้ายสัญลักษณ์เพื่อความปลอดภัยของนักเรียน',
      'หมายเหตุ: ข้อความนี้เป็นข่าวตัวอย่าง สามารถแก้ไขวันที่ รูปภาพ และรายละเอียดข่าวจริงได้ในไฟล์ app.js',
    ],
  },
  {
    id: 'n2',
    category: 'official',
    tagLabel: 'ประกาศราชการ',
    date: 'ตัวอย่าง · แจ้งเวียนภายใน',
    title: 'แนวทางการรับ–ส่งหนังสือราชการและขอใช้แบบฟอร์มกลางประจำปีการศึกษา',
    summary:
      'ประชาสัมพันธ์ขั้นตอนการยื่นหนังสือราชการ การลงทะเบียนรับ–ส่ง และการใช้งานแบบฟอร์มมาตรฐานของงานธุรการและสารบรรณ',
    content: [
      'สามารถดาวน์โหลดแบบฟอร์มกลางได้จากหัวข้อ “ศูนย์ดาวน์โหลดเอกสาร” บนเว็บไซต์นี้',
      'สำหรับหนังสือด่วน กรุณาประสานงานโดยตรงที่งานธุรการและสารบรรณ ในเวลาราชการ 08.30 – 16.30 น.',
      'หมายเหตุ: รายการนี้เป็นประกาศตัวอย่างสำหรับต้นแบบเว็บไซต์',
    ],
  },
  {
    id: 'n3',
    category: 'facility',
    tagLabel: 'อาคารสถานที่',
    date: 'ตัวอย่าง · งานบริการสถานที่',
    title: 'เปิดช่องทางแจ้งซ่อมบำรุงและขอใช้ห้องประชุมออนไลน์',
    summary:
      'อำนวยความสะดวกให้คณะครูและหน่วยงานที่เกี่ยวข้องสามารถแจ้งปัญหาครุภัณฑ์ อาคารสถานที่ และจองใช้ห้องประชุมผ่านแบบฟอร์มบนเว็บไซต์',
    content: [
      'ระบุอาคาร ห้อง และรายละเอียดอาการชำรุด เพื่อให้เจ้าหน้าที่เข้าตรวจสอบได้ตรงจุด',
      'สำหรับงานเร่งด่วนด้านความปลอดภัย สามารถโทรศัพท์แจ้งสำนักงานโรงเรียนได้ที่ 055-411060',
      'หมายเหตุ: ปัจจุบันบันทึกคำร้องไว้ในเบราว์เซอร์เพื่อการทดสอบ สามารถเชื่อมต่อ Google Form หรือฐานข้อมูลจริงได้ในภายหลัง',
    ],
  },
];

const DIVISIONS = [
  {
    id: 'saraban',
    num: 'ฝ่ายที่ 1',
    title: 'งานธุรการและสารบรรณ',
    desc: 'ดูแลระบบรับ–ส่งหนังสือราชการ การจัดทำคำสั่ง ทะเบียนคุมเอกสาร และงานบริหารสำนักงานทั่วไป',
    chips: ['รับ–ส่งหนังสือ', 'ออกเลขคำสั่ง', 'จัดเก็บเอกสาร'],
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h9l5 5v15H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 1.5V8h4.5L14 3.5ZM8 11v2h8v-2H8Zm0 4v2h8v-2H8Z" fill="currentColor"/></svg>',
    duties: [
      'ดำเนินการรับ–ส่ง ลงทะเบียน และส่งต่อหนังสือราชการทั้งภายในและภายนอก',
      'จัดทำและเก็บสำเนาคำสั่ง ประกาศ ระเบียบ และบันทึกข้อความของโรงเรียน',
      'ดูแลงานจัดเก็บเอกสารให้เป็นระบบ ค้นหาง่าย และสอดคล้องกับระเบียบงานสารบรรณ',
      'ประสานงานทั่วไปและให้บริการข้อมูลแก่ผู้ติดต่อราชการ',
    ],
    docCategory: 'saraban',
  },
  {
    id: 'facility',
    num: 'ฝ่ายที่ 2',
    title: 'งานอาคารสถานที่และสภาพแวดล้อม',
    desc: 'ดูแลบำรุงรักษาอาคารเรียน สาธารณูปโภค ความสะอาด ความปลอดภัย และการขอใช้สถานที่ภายในโรงเรียน',
    chips: ['ซ่อมบำรุง', 'ความปลอดภัย', 'ขอใช้สถานที่'],
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 10h2v10h6v-6h4v6h6V10h2L12 3Z" fill="currentColor"/></svg>',
    duties: [
      'วางแผนดูแล ซ่อมแซม และบำรุงรักษาอาคารเรียน ห้องประชุม และระบบสาธารณูปโภค',
      'จัดสภาพแวดล้อม ภูมิทัศน์ และความสะอาดภายในโรงเรียนให้เอื้อต่อการเรียนรู้',
      'บริหารจัดการการใช้ห้องประชุม สนาม และสถานที่สำหรับจัดกิจกรรม',
      'ดูแลมาตรการรักษาความปลอดภัยและจุดเสี่ยงภายในสถานศึกษา',
    ],
    docCategory: 'facility',
  },
  {
    id: 'it',
    num: 'ฝ่ายที่ 3',
    title: 'งานเทคโนโลยีสารสนเทศและสื่อการศึกษา',
    desc: 'พัฒนาระบบเครือข่าย ข้อมูลสารสนเทศทางการศึกษา เว็บไซต์โรงเรียน และงานโสตทัศนูปกรณ์',
    chips: ['เครือข่าย/IT', 'โสตทัศนูปกรณ์', 'ฐานข้อมูล'],
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6v2h3v2H7v-2h3v-2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v9h16V7H4Z" fill="currentColor"/></svg>',
    duties: [
      'ดูแลระบบเครือข่ายอินเทอร์เน็ต คอมพิวเตอร์ และอุปกรณ์เทคโนโลยีเพื่อการเรียนการสอน',
      'สนับสนุนระบบฐานข้อมูลสารสนเทศและงานทะเบียนข้อมูลของโรงเรียน',
      'ดูแลและให้บริการยืม–คืนเครื่องเสียง โปรเจกเตอร์ และสื่อโสตทัศนูปกรณ์',
      'ปรับปรุงข้อมูลเว็บไซต์และช่องทางดิจิทัลของหน่วยงานอย่างต่อเนื่อง',
    ],
    docCategory: 'it',
  },
  {
    id: 'student',
    num: 'ฝ่ายที่ 4',
    title: 'งานกิจการนักเรียน',
    desc: 'ส่งเสริมและดูแลสวัสดิการนักเรียน ทั้งงานรับนักเรียน อาหารกลางวัน งานอนามัย และความปลอดภัยของนักเรียน',
    chips: ['รับนักเรียน', 'อาหารกลางวัน', 'อนามัยโรงเรียน'],
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 11a3 3 0 1 0-2.99-3A3 3 0 0 0 16 11Zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3Zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.45.7-2.68 1.82-3.57A11.4 11.4 0 0 0 8 13Zm8 0c-.29 0-.62.02-.97.05A4.7 4.7 0 0 1 17 17v2h7v-2c0-2.66-5.33-4-8-4Z" fill="currentColor"/></svg>',
    duties: [
      'ดำเนินการรับสมัครนักเรียนและประสานงานขั้นตอนรายงานตัวตามเกณฑ์ สพฐ.',
      'กำกับดูแลโครงการอาหารกลางวันและโภชนาการให้มีคุณภาพและถูกสุขลักษณะ',
      'จัดระบบงานอนามัยโรงเรียน ห้องพยาบาล และการตรวจสุขภาพนักเรียนประจำปี',
      'ประสานงานระบบดูแลช่วยเหลือนักเรียนและความปลอดภัยในการเดินทางมาเรียน',
    ],
    docCategory: 'student',
  },
  {
    id: 'pr',
    num: 'ฝ่ายที่ 5',
    title: 'งานความสัมพันธ์ชุมชนและประชาสัมพันธ์',
    desc: 'สื่อสารข่าวสารกิจกรรม ประสานความร่วมมือระหว่างโรงเรียน ผู้ปกครอง ชุมชน และหน่วยงานภายนอก',
    chips: ['ประชาสัมพันธ์', 'เครือข่ายผู้ปกครอง', 'ประสานชุมชน'],
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 3v18l-6-4H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h6l6-4Zm2 5a4 4 0 0 1 0 8v-2a2 2 0 0 0 0-4V8Z" fill="currentColor"/></svg>',
    duties: [
      'เผยแพร่ข่าวสารกิจกรรมและประกาศสำคัญผ่านเว็บไซต์ ป้ายประชาสัมพันธ์ และสื่อสังคมออนไลน์',
      'ประสานความร่วมมือกับผู้ปกครอง คณะกรรมการสถานศึกษา และชุมชนโดยรอบ',
      'ต้อนรับและอำนวยความสะดวกแก่ผู้มาติดต่อหรือหน่วยงานที่เข้าศึกษาดูงาน',
      'รวบรวมภาพกิจกรรมและจัดทำเอกสารประชาสัมพันธ์ประจำปีการศึกษา',
    ],
    docCategory: 'pr',
  },
];

const DOCUMENTS = [
  {
    code: 'GA-001',
    title: 'แบบบันทึกข้อความขออนุญาตทั่วไป (แม่แบบ)',
    cat: 'saraban',
    catLabel: 'ธุรการ/สารบรรณ',
    type: 'DOCX',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-002',
    title: 'ทะเบียนคุมหนังสือรับ–ส่งภายในหน่วยงาน',
    cat: 'saraban',
    catLabel: 'ธุรการ/สารบรรณ',
    type: 'XLSX',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-101',
    title: 'แบบฟอร์มแจ้งซ่อมแซมอาคารสถานที่และครุภัณฑ์',
    cat: 'facility',
    catLabel: 'อาคารสถานที่',
    type: 'PDF',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-102',
    title: 'แบบฟอร์มขออนุญาตใช้ห้องประชุม / สถานที่โรงเรียน',
    cat: 'facility',
    catLabel: 'อาคารสถานที่',
    type: 'DOCX',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-201',
    title: 'แบบฟอร์มขอยืม–คืนอุปกรณ์โสตทัศนูปกรณ์และสื่อการสอน',
    cat: 'it',
    catLabel: 'เทคโนโลยี/สื่อ',
    type: 'PDF',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-301',
    title: 'คู่มือและรายการเอกสารประกอบการรับนักเรียน (แม่แบบ)',
    cat: 'student',
    catLabel: 'กิจการนักเรียน',
    type: 'PDF',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-302',
    title: 'แบบรายงานสรุปโครงการอาหารกลางวันประจำเดือน',
    cat: 'student',
    catLabel: 'กิจการนักเรียน',
    type: 'XLSX',
    updated: 'ตัวอย่าง',
    url: '',
  },
  {
    code: 'GA-401',
    title: 'แบบฟอร์มขอส่งข่าวประชาสัมพันธ์กิจกรรมขึ้นเว็บไซต์โรงเรียน',
    cat: 'pr',
    catLabel: 'ประชาสัมพันธ์',
    type: 'DOCX',
    updated: 'ตัวอย่าง',
    url: '',
  },
];

/* ==========================================================
   Application State & Helpers
   ========================================================== */

const STORAGE_TICKETS = 'anuban_utd_admin_tickets_v1';
const STORAGE_FONT = 'anuban_utd_admin_font_v1';

let currentNewsFilter = 'all';
let currentDocCat = 'all';
let currentDocQuery = '';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

let toastTimer;
function showToast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3400);
}

/* ==========================================================
   Font Size Toggle
   ========================================================== */
function initFontSwitcher() {
  const saved = localStorage.getItem(STORAGE_FONT) || 'md';
  applyFontSize(saved);
  $$('.font-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const size = btn.dataset.font;
      applyFontSize(size);
      localStorage.setItem(STORAGE_FONT, size);
    });
  });
}

function applyFontSize(size) {
  document.documentElement.dataset.fontSize = size;
  $$('.font-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.font === size);
  });
}

/* ==========================================================
   Navigation & Scroll Spy
   ========================================================== */
function initNavigation() {
  const toggle = $('#navToggle');
  const nav = $('#primaryNav');
  const header = $('.site-header');

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  $$('.nav-link', nav).forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }, { passive: true });

  // Active nav highlighting
  const sections = ['home', 'news', 'divisions', 'structure', 'documents', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            $$('.nav-link', nav).forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

/* ==========================================================
   Hero Image Graceful Fallback
   ========================================================== */
function initHeroImage() {
  const img = $('#heroImage');
  const card = img ? img.closest('.hero-media-card') : null;
  if (!img || !card) return;
  const showFallback = () => card.classList.add('is-fallback');
  img.addEventListener('error', showFallback);
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

/* ==========================================================
   News Rendering & Filter
   ========================================================== */
function renderNews() {
  const grid = $('#newsGrid');
  const items = currentNewsFilter === 'all'
    ? NEWS_ITEMS
    : NEWS_ITEMS.filter((n) => n.category === currentNewsFilter);

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="news-card">
        <div class="news-banner">
          <span class="news-tag tag-${item.category}">${escapeHtml(item.tagLabel)}</span>
          <span class="news-date">${escapeHtml(item.date)}</span>
        </div>
        <div class="news-body">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <button type="button" class="news-read-btn" data-news-id="${escapeHtml(item.id)}">
            อ่านรายละเอียด →
          </button>
        </div>
      </article>
    `
    )
    .join('');

  $$('.news-read-btn', grid).forEach((btn) => {
    btn.addEventListener('click', () => openNewsModal(btn.dataset.newsId));
  });
}

function initNewsFilters() {
  $$('#newsFilters .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentNewsFilter = btn.dataset.filter;
      $$('#newsFilters .pill').forEach((p) => {
        const active = p === btn;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-selected', String(active));
      });
      renderNews();
    });
  });
}

/* ==========================================================
   5 Divisions Rendering
   ========================================================== */
function renderDivisions() {
  const grid = $('#divisionsGrid');
  grid.innerHTML = DIVISIONS.map(
    (d) => `
    <button type="button" class="division-card" data-div-id="${escapeHtml(d.id)}">
      <div class="division-top">
        <span class="division-icon">${d.icon}</span>
        <span class="division-num">${escapeHtml(d.num)}</span>
      </div>
      <h3>${escapeHtml(d.title)}</h3>
      <p>${escapeHtml(d.desc)}</p>
      <div class="division-chips">
        ${d.chips.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join('')}
      </div>
      <span class="division-more">ดูขอบข่ายหน้าที่ →</span>
    </button>
  `
  ).join('');

  $$('.division-card', grid).forEach((card) => {
    card.addEventListener('click', () => openDivisionModal(card.dataset.divId));
  });

  $$('[data-division-open]').forEach((btn) => {
    btn.addEventListener('click', () => openDivisionModal(btn.dataset.divisionOpen));
  });
}

/* ==========================================================
   Document Download Center
   ========================================================== */
function renderDocuments() {
  const tbody = $('#docTableBody');
  const empty = $('#docEmpty');
  const q = currentDocQuery.trim().toLowerCase();

  const filtered = DOCUMENTS.filter((doc) => {
    const matchCat = currentDocCat === 'all' || doc.cat === currentDocCat;
    const matchQ =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.code.toLowerCase().includes(q) ||
      doc.catLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  tbody.innerHTML = filtered
    .map((doc) => {
      const typeClass = `type-${doc.type.toLowerCase()}`;
      return `
      <tr>
        <td><span class="doc-code">${escapeHtml(doc.code)}</span></td>
        <td><strong>${escapeHtml(doc.title)}</strong></td>
        <td>${escapeHtml(doc.catLabel)}</td>
        <td><span class="doc-type ${typeClass}">${escapeHtml(doc.type)}</span></td>
        <td>${escapeHtml(doc.updated)}</td>
        <td class="col-action">
          <button type="button" class="dl-btn" data-doc-code="${escapeHtml(doc.code)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
            ดาวน์โหลด
          </button>
        </td>
      </tr>
    `;
    })
    .join('');

  $$('.dl-btn', tbody).forEach((btn) => {
    btn.addEventListener('click', () => handleDocumentClick(btn.dataset.docCode));
  });
}

function handleDocumentClick(code) {
  const doc = DOCUMENTS.find((d) => d.code === code);
  if (!doc) return;
  if (doc.url) {
    window.open(doc.url, '_blank', 'noopener,noreferrer');
    return;
  }
  openModal(`
    <span class="section-kicker">${escapeHtml(doc.code)} · ${escapeHtml(doc.type)}</span>
    <h3 id="modalTitle" style="margin-top:.35rem;">${escapeHtml(doc.title)}</h3>
    <p style="color:#475569;">หมวดงาน: <strong>${escapeHtml(doc.catLabel)}</strong></p>
    <p style="color:#475569;">
      รายการนี้เป็นไฟล์แม่แบบสำหรับทดสอบหน้าเว็บ หากต้องการเปิดให้ดาวน์โหลดจริง
      ให้นำลิงก์ไฟล์ (เช่น Google Drive หรือไฟล์ในโฟลเดอร์ <code>files/</code>) ไปใส่ในช่อง
      <code>url</code> ของรายการ <code>${escapeHtml(doc.code)}</code> ในไฟล์ <code>app.js</code>
    </p>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" onclick="closeModal()">รับทราบ</button>
    </div>
  `);
}

function initDocControls() {
  const search = $('#docSearch');
  search.addEventListener('input', () => {
    currentDocQuery = search.value;
    renderDocuments();
  });

  $$('#docFilters .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectDocCategory(btn.dataset.cat);
    });
  });
}

function selectDocCategory(cat) {
  currentDocCat = cat;
  $$('#docFilters .pill').forEach((p) => {
    const active = p.dataset.cat === cat;
    p.classList.toggle('is-active', active);
    p.setAttribute('aria-selected', String(active));
  });
  renderDocuments();
}

/* ==========================================================
   Modals
   ========================================================== */
function openModal(html) {
  $('#modalBody').innerHTML = html;
  $('#modalBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modalClose').focus();
}

function closeModal() {
  $('#modalBackdrop').hidden = true;
  document.body.style.overflow = '';
}
window.closeModal = closeModal;

function openNewsModal(id) {
  const item = NEWS_ITEMS.find((n) => n.id === id);
  if (!item) return;
  openModal(`
    <span class="news-tag tag-${item.category}">${escapeHtml(item.tagLabel)}</span>
    <p style="margin:.5rem 0 0; font-size:.86rem; color:#64748b;">${escapeHtml(item.date)}</p>
    <h3 id="modalTitle" style="margin:.45rem 0 .8rem; font-size:1.3rem;">${escapeHtml(item.title)}</h3>
    <p style="color:#334155;">${escapeHtml(item.summary)}</p>
    <ul class="modal-list">
      ${item.content.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
    </ul>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" onclick="closeModal()">ปิดหน้าต่าง</button>
    </div>
  `);
}

function openDivisionModal(id) {
  const d = DIVISIONS.find((item) => item.id === id);
  if (!d) return;
  openModal(`
    <span class="section-kicker">${escapeHtml(d.num)}</span>
    <h3 id="modalTitle" style="margin:.35rem 0 .6rem; font-size:1.35rem;">${escapeHtml(d.title)}</h3>
    <p style="color:#475569; margin:0 0 1rem;">${escapeHtml(d.desc)}</p>
    <h4 style="font-size:1rem; color:#0c4a6e;">ขอบข่ายหน้าที่หลัก</h4>
    <ul class="modal-list">
      ${d.duties.map((duty) => `<li>${escapeHtml(duty)}</li>`).join('')}
    </ul>
    <div class="modal-actions">
      <button type="button" class="btn btn-primary" id="modalGoDocs">ดูแบบฟอร์มหมวดนี้</button>
      <button type="button" class="btn btn-secondary" onclick="closeModal()">ปิด</button>
    </div>
  `);

  $('#modalGoDocs').addEventListener('click', () => {
    closeModal();
    selectDocCategory(d.docCategory);
    document.getElementById('documents').scrollIntoView({ behavior: 'smooth' });
  });
}

function initModal() {
  const backdrop = $('#modalBackdrop');
  $('#modalClose').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !backdrop.hidden) closeModal();
  });
}

/* ==========================================================
   Contact Form & Local Request Log
   ========================================================== */
function jumpToRequest(topic) {
  const select = $('#reqTopic');
  if (topic && Array.from(select.options).some((o) => o.value === topic)) {
    select.value = topic;
  }
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#reqName').focus({ preventScroll: true }), 450);
}

function getTickets() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_TICKETS) || '[]');
  } catch {
    return [];
  }
}

function saveTickets(list) {
  localStorage.setItem(STORAGE_TICKETS, JSON.stringify(list));
}

function renderTickets() {
  const wrap = $('#recentTicketsWrap');
  const listEl = $('#ticketList');
  const tickets = getTickets();

  if (tickets.length === 0) {
    wrap.hidden = true;
    return;
  }

  wrap.hidden = false;
  listEl.innerHTML = tickets
    .slice(0, 5)
    .map(
      (t) => `
      <li class="ticket-item">
        <div class="ticket-top">
          <span>${escapeHtml(t.id)} · ${escapeHtml(t.topic)}</span>
          <span style="color:#0369a1;">บันทึกแล้ว</span>
        </div>
        <div class="ticket-meta">${escapeHtml(t.name)} (${escapeHtml(t.role)}) · ${escapeHtml(t.createdAt)}</div>
      </li>
    `
    )
    .join('');
}

function initContactForm() {
  const form = $('#contactForm');
  const errBox = $('#formError');

  $('#openRequestBtn').addEventListener('click', () => jumpToRequest('ซ่อมแซมอาคารสถานที่'));
  $$('[data-open-request]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToRequest(btn.dataset.openRequest));
  });

  $('#clearTicketsBtn').addEventListener('click', () => {
    saveTickets([]);
    renderTickets();
    showToast('ล้างรายการคำร้องทดสอบเรียบร้อยแล้ว');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#reqName').value.trim();
    const phone = $('#reqPhone').value.trim();
    const role = $('#reqRole').value;
    const topic = $('#reqTopic').value;
    const message = $('#reqMessage').value.trim();

    if (!name || !phone || !message) {
      errBox.textContent = 'กรุณากรอกชื่อ–นามสกุล เบอร์โทรศัพท์ และรายละเอียดให้ครบถ้วน';
      errBox.hidden = false;
      return;
    }

    errBox.hidden = true;
    const ticketId = `GA-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const createdAt = new Date().toLocaleString('th-TH', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });

    const tickets = getTickets();
    tickets.unshift({ id: ticketId, name, phone, role, topic, message, createdAt });
    saveTickets(tickets);
    renderTickets();
    form.reset();
    showToast(`ส่งคำร้องสำเร็จ เลขที่อ้างอิง ${ticketId}`);
  });
}

/* ==========================================================
   Scroll Reveal
   ========================================================== */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  items.forEach((el) => obs.observe(el));
}

/* ==========================================================
   Boot
   ========================================================== */
document.addEventListener('DOMContentLoaded', () => {
  $('#yearNow').textContent = String(new Date().getFullYear() + 543);
  initFontSwitcher();
  initNavigation();
  initHeroImage();
  renderNews();
  initNewsFilters();
  renderDivisions();
  renderDocuments();
  initDocControls();
  initModal();
  initContactForm();
  renderTickets();
  initReveal();
});
