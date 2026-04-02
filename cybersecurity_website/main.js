/* ═══════════════════════════════════════════════════════
   CYBERWATCH — main.js
   Matrix animation, Live feed, CVE data, Stats,
   Scroll animations, Checklist, Ticker
═══════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────
   MATRIX RAIN CANVAS
───────────────────────────────────── */
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノSECURITYABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
  const fontSize = 13;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(5, 5, 15, 0.065)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    columns = Math.floor(canvas.width / fontSize);
    while (drops.length < columns) drops.push(Math.random() * 100);

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      const alpha = Math.random() > 0.9 ? 1 : 0.35;
      ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`;
      ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 45);
})();

/* ─────────────────────────────────────
   ANIMATED COUNTER UTILITY
───────────────────────────────────── */
function animateCounter(el, target, duration = 2000, prefix = '', suffix = '') {
  if (!el) return;
  const start = performance.now();
  const startVal = 0;
  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutExpo
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    const current = Math.floor(startVal + (target - startVal) * eased);
    el.textContent = prefix + current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ─────────────────────────────────────
   LIVE DATA — ATTACKS
───────────────────────────────────── */
const ATTACK_TYPES = [
  { name: 'Ransomware', tag: 'tag-red', sev: 'critical', icon: '🔒' },
  { name: 'Phishing', tag: 'tag-orange', sev: 'high', icon: '🎣' },
  { name: 'DDoS', tag: 'tag-blue', sev: 'high', icon: '💥' },
  { name: 'Malware', tag: 'tag-purple', sev: 'high', icon: '🦠' },
  { name: 'Brute Force', tag: 'tag-green', sev: 'medium', icon: '🔑' },
  { name: 'SQL Injection', tag: 'tag-red', sev: 'critical', icon: '💉' },
  { name: 'Zero-Day Exploit', tag: 'tag-red', sev: 'critical', icon: '🎯' },
  { name: 'Man-in-the-Middle', tag: 'tag-blue', sev: 'high', icon: '👁' },
  { name: 'Supply Chain', tag: 'tag-purple', sev: 'critical', icon: '⛓' },
  { name: 'Credential Stuffing', tag: 'tag-orange', sev: 'medium', icon: '🗃' },
  { name: 'XSS Attack', tag: 'tag-green', sev: 'medium', icon: '📜' },
  { name: 'Cryptojacking', tag: 'tag-orange', sev: 'medium', icon: '⛏' },
];

const TARGET_SECTORS = [
  'Finance', 'Healthcare', 'Government', 'Technology', 'Energy',
  'Retail', 'Education', 'Defense', 'Manufacturing', 'Telecom',
  'Transportation', 'Banking'
];

const COUNTRIES_FROM = [
  { name: 'Russia', flag: '🇷🇺', code: 'RU' },
  { name: 'China', flag: '🇨🇳', code: 'CN' },
  { name: 'North Korea', flag: '🇰🇵', code: 'KP' },
  { name: 'Iran', flag: '🇮🇷', code: 'IR' },
  { name: 'Unknown', flag: '🏴', code: 'XX' },
  { name: 'Vietnam', flag: '🇻🇳', code: 'VN' },
  { name: 'Brazil', flag: '🇧🇷', code: 'BR' },
  { name: 'Romania', flag: '🇷🇴', code: 'RO' },
  { name: 'Nigeria', flag: '🇳🇬', code: 'NG' },
  { name: 'Ukraine', flag: '🇺🇦', code: 'UA' },
  { name: 'India', flag: '🇮🇳', code: 'IN' },
  { name: 'Turkey', flag: '🇹🇷', code: 'TR' },
];

const COUNTRIES_TO = [
  { name: 'United States', flag: '🇺🇸' },
  { name: 'United Kingdom', flag: '🇬🇧' },
  { name: 'Germany', flag: '🇩🇪' },
  { name: 'France', flag: '🇫🇷' },
  { name: 'Australia', flag: '🇦🇺' },
  { name: 'Canada', flag: '🇨🇦' },
  { name: 'Japan', flag: '🇯🇵' },
  { name: 'India', flag: '🇮🇳' },
  { name: 'Brazil', flag: '🇧🇷' },
  { name: 'South Korea', flag: '🇰🇷' },
];

function randPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateIP() {
  const p1 = Math.floor(Math.random() * 220) + 10;
  const p2 = Math.floor(Math.random() * 255);
  return `${p1}.${p2}.***.***`;
}

function timeAgo(seconds) {
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}

let attackCount = 0;
let typeCounts = { Ransomware: 0, Phishing: 0, DDoS: 0, Malware: 0, 'Brute Force': 0 };
const feedTimes = [];

function generateAttack() {
  const type = randPick(ATTACK_TYPES);
  const from = randPick(COUNTRIES_FROM);
  const to = randPick(COUNTRIES_TO);
  const sector = randPick(TARGET_SECTORS);
  const ip = generateIP();
  attackCount++;
  feedTimes.push(Date.now());

  // track type breakdown
  if (typeCounts[type.name] !== undefined) {
    typeCounts[type.name]++;
  }

  return { type, from, to, sector, ip, timestamp: Date.now() };
}

function severityClass(sev) {
  return { critical: 'sev-critical', high: 'sev-high', medium: 'sev-medium', low: 'sev-low' }[sev] || 'sev-medium';
}

function renderAttackCard(attack, prepend = true) {
  const list = document.getElementById('attack-list');
  if (!list) return;

  // remove placeholder
  const placeholder = list.querySelector('[data-placeholder]');
  if (placeholder) placeholder.remove();

  const card = document.createElement('div');
  card.className = 'attack-card new-card';

  const secsSince = Math.floor((Date.now() - attack.timestamp) / 1000);

  card.innerHTML = `
    <div class="attack-severity-bar ${severityClass(attack.type.sev)}"></div>
    <div class="attack-body">
      <div class="attack-top">
        <span class="tag ${attack.type.tag}">${attack.type.icon} ${attack.type.name}</span>
        <span style="font-size:0.72rem;color:var(--text-secondary);">→ ${attack.sector}</span>
      </div>
      <div class="attack-route">
        <span class="from">${attack.from.flag} ${attack.from.name} [${attack.ip}]</span>
        <span class="arrow">→</span>
        <span class="to">${attack.to.flag} ${attack.to.name}</span>
      </div>
      <div class="attack-meta">
        <span><i class="fas fa-circle" style="color:${attack.type.sev === 'critical' ? 'var(--red)' : attack.type.sev === 'high' ? 'var(--orange)' : 'var(--green)'};font-size:0.5rem;"></i> ${attack.type.sev.toUpperCase()}</span>
        <span><i class="fas fa-building"></i> ${attack.sector}</span>
      </div>
    </div>
    <div class="attack-time">${timeAgo(secsSince)}</div>
  `;

  if (prepend) {
    list.insertBefore(card, list.firstChild);
    // keep max 30 items
    while (list.children.length > 30) {
      list.removeChild(list.lastChild);
    }
  } else {
    list.appendChild(card);
  }
}

function updateTypeBars() {
  const total = Object.values(typeCounts).reduce((a, b) => a + b, 0) || 1;
  const keys = [
    { key: 'Ransomware', barId: 'bar-ransomware', pctId: 'pct-ransomware' },
    { key: 'Phishing', barId: 'bar-phishing', pctId: 'pct-phishing' },
    { key: 'DDoS', barId: 'bar-ddos', pctId: 'pct-ddos' },
    { key: 'Malware', barId: 'bar-malware', pctId: 'pct-malware' },
    { key: 'Brute Force', barId: 'bar-brute', pctId: 'pct-brute' },
  ];
  keys.forEach(({ key, barId, pctId }) => {
    const pct = Math.round((typeCounts[key] / total) * 100);
    const bar = document.getElementById(barId);
    const pctEl = document.getElementById(pctId);
    if (bar) bar.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
  });
}

function updateCounters() {
  // Attacks today counter (simulated realistic number based on time of day)
  const now = new Date();
  const secondsToday = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
  const attacksToday = Math.floor(secondsToday / 39) + attackCount;

  const sidebarEl = document.getElementById('sidebar-attacks');
  const heroEl = document.getElementById('hero-attacks-today');

  if (sidebarEl) sidebarEl.textContent = attacksToday.toLocaleString();
  if (heroEl && heroEl.dataset.animated !== 'true') {
    heroEl.dataset.animated = 'true';
    animateCounter(heroEl, attacksToday, 3000);
  }

  const badge = document.getElementById('feed-count-badge');
  if (badge) badge.textContent = `${attackCount} detected this session`;

  updateTypeBars();
}

/* ─────────────────────────────────────
   SEED INITIAL FEED (last 10 "past" attacks)
───────────────────────────────────── */
function seedFeed() {
  const list = document.getElementById('attack-list');
  if (list) list.innerHTML = '';

  for (let i = 0; i < 12; i++) {
    const attack = generateAttack();
    attack.timestamp = Date.now() - (i * 35000); // space out by ~35s
    renderAttackCard(attack, false);
  }
  updateCounters();
}

/* ─────────────────────────────────────
   TICKER BAR
───────────────────────────────────── */
function buildTicker() {
  const track = document.getElementById('ticker-track');
  if (!track) return;

  const items = [];
  for (let i = 0; i < 16; i++) {
    const type = randPick(ATTACK_TYPES);
    const from = randPick(COUNTRIES_FROM);
    const to = randPick(COUNTRIES_TO);
    items.push(`
      <div class="ticker-item">
        <span class="ti-type">[${type.name.toUpperCase()}]</span>
        <span class="ti-ip">${from.flag} ${generateIP()}</span>
        <span>→</span>
        <span>${to.flag} ${to.name}</span>
        <span style="color:var(--text-secondary);"> · ${Math.floor(Math.random() * 59) + 1}s ago</span>
      </div>
    `);
  }
  // duplicate for seamless loop
  const html = [...items, ...items].join('<span style="color:var(--border);font-size:0.6rem;margin:0 10px;">◆</span>');
  track.innerHTML = html;
}

/* ─────────────────────────────────────
   ATTACK MAP DOTS
───────────────────────────────────── */
const MAP_ATTACK_POINTS = [
  { x: 155, y: 145, intensity: 'high' },   // USA
  { x: 460, y: 85, intensity: 'high' },    // Europe
  { x: 720, y: 105, intensity: 'high' },   // China
  { x: 625, y: 180, intensity: 'medium' }, // India
  { x: 820, y: 108, intensity: 'medium' }, // Japan
  { x: 155, y: 310, intensity: 'medium' }, // South America
  { x: 480, y: 220, intensity: 'low' },    // Africa
  { x: 820, y: 350, intensity: 'low' },    // Australia
  { x: 555, y: 155, intensity: 'medium' }, // Middle East
  { x: 600, y: 75, intensity: 'high' },    // Russia
];

function animateMapDots() {
  const dotsGroup = document.getElementById('attack-dots');
  if (!dotsGroup) return;

  MAP_ATTACK_POINTS.forEach((pt, i) => {
    const baseColor = pt.intensity === 'high' ? '#ff3355' : pt.intensity === 'medium' ? '#ff9500' : '#00ff88';
    const r = pt.intensity === 'high' ? 6 : pt.intensity === 'medium' ? 5 : 4;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');

    // pulsing outer ring
    const outerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    outerCircle.setAttribute('cx', pt.x);
    outerCircle.setAttribute('cy', pt.y);
    outerCircle.setAttribute('r', r + 4);
    outerCircle.setAttribute('fill', 'none');
    outerCircle.setAttribute('stroke', baseColor);
    outerCircle.setAttribute('stroke-width', '1.5');
    outerCircle.setAttribute('opacity', '0.5');

    const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animate.setAttribute('attributeName', 'r');
    animate.setAttribute('values', `${r};${r + 10};${r}`);
    animate.setAttribute('dur', `${2 + i * 0.3}s`);
    animate.setAttribute('repeatCount', 'indefinite');
    animate.setAttribute('begin', `${i * 0.4}s`);

    const animateOp = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
    animateOp.setAttribute('attributeName', 'opacity');
    animateOp.setAttribute('values', '0.5;0;0.5');
    animateOp.setAttribute('dur', `${2 + i * 0.3}s`);
    animateOp.setAttribute('repeatCount', 'indefinite');
    animateOp.setAttribute('begin', `${i * 0.4}s`);

    outerCircle.appendChild(animate);
    outerCircle.appendChild(animateOp);

    // core dot
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', pt.x);
    dot.setAttribute('cy', pt.y);
    dot.setAttribute('r', r);
    dot.setAttribute('fill', baseColor);
    dot.setAttribute('opacity', '0.9');

    g.appendChild(outerCircle);
    g.appendChild(dot);
    dotsGroup.appendChild(g);
  });
}

/* ─────────────────────────────────────
   STAT CARDS COUNTERS
───────────────────────────────────── */
function initStatCards() {
  const now = new Date();
  const secToday = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();

  const attacksToday = Math.floor(secToday / 39);
  const phishingToday = Math.floor(secToday * 3.4); // ~3.4 phishing emails/second
  const recordsToday = Math.floor(secToday * 185);  // ~185 records/second

  const statToday = document.getElementById('stat-today');
  const statPhish = document.getElementById('stat-phish');
  const statRecords = document.getElementById('stat-records');

  if (statToday) animateCounter(statToday, attacksToday, 2500);
  if (statPhish) animateCounter(statPhish, phishingToday, 2500);
  if (statRecords) animateCounter(statRecords, recordsToday, 2500);
}

/* ─────────────────────────────────────
   CISA CVE FEED
───────────────────────────────────── */
async function loadCISA() {
  const grid = document.getElementById('cve-grid');
  if (!grid) return;

  // Fallback data in case CISA is unreachable (CORS)
  const fallbackCVEs = [
    { id: 'CVE-2024-3400', vendor: 'Palo Alto Networks', product: 'PAN-OS', desc: 'OS command injection in the GlobalProtect feature allows unauthenticated attackers to execute arbitrary code with root privileges.', date: '2024-04-12', severity: 'CRITICAL' },
    { id: 'CVE-2024-21762', vendor: 'Fortinet', product: 'FortiOS / FortiProxy', desc: 'Out-of-bounds write vulnerability in SSL VPN allows unauthenticated remote code execution via crafted HTTP requests.', date: '2024-02-09', severity: 'CRITICAL' },
    { id: 'CVE-2024-1709', vendor: 'ConnectWise', product: 'ScreenConnect', desc: 'Authentication bypass vulnerability using alternate path allows unauthenticated remote attackers to gain admin access.', date: '2024-02-22', severity: 'CRITICAL' },
    { id: 'CVE-2023-4966', vendor: 'Citrix', product: 'NetScaler ADC/Gateway', desc: 'Buffer overflow flaw allows unauthenticated information disclosure, enabling attackers to hijack authenticated sessions ("Citrix Bleed").', date: '2023-10-10', severity: 'CRITICAL' },
    { id: 'CVE-2024-27198', vendor: 'JetBrains', product: 'TeamCity', desc: 'Authentication bypass allows unauthenticated attackers to gain admin access to the CI/CD server, enabling supply chain attacks.', date: '2024-03-04', severity: 'CRITICAL' },
    { id: 'CVE-2024-6387', vendor: 'OpenSSH', product: 'OpenSSH Server (sshd)', desc: 'Race condition in signal handler allows unauthenticated remote code execution as root on affected glibc-based Linux systems ("regreSSHion").', date: '2024-07-01', severity: 'HIGH' },
    { id: 'CVE-2024-30103', vendor: 'Microsoft', product: 'Outlook', desc: 'Remote code execution vulnerability that can be triggered without user interaction when the preview pane is activated.', date: '2024-06-11', severity: 'HIGH' },
    { id: 'CVE-2024-38112', vendor: 'Microsoft', product: 'Windows MSHTML Platform', desc: 'MHTML handler spoofing vulnerability allows attackers to coerce users into visiting malicious sites via specially crafted files.', date: '2024-07-09', severity: 'HIGH' },
  ];

  try {
    const response = await fetch('https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json', {
      signal: AbortSignal.timeout(8000)
    });
    const data = await response.json();
    const vulns = data.vulnerabilities.slice(0, 8).reverse();

    grid.innerHTML = '';
    vulns.forEach(v => {
      const card = document.createElement('div');
      card.className = 'cve-card';
      const sevColor = 'var(--red)';
      card.innerHTML = `
        <div class="cve-id">
          <span>${v.cveID}</span>
          <span class="tag tag-red" style="font-size:0.62rem;">${v.vulnerabilityName?.includes('Code Execution') ? 'RCE' : v.vulnerabilityName?.includes('Privilege') ? 'PRIVESC' : 'EXPLOIT'}</span>
        </div>
        <div class="cve-title">${v.shortDescription || v.vulnerabilityName}</div>
        <div class="cve-vendor">
          <strong style="color:var(--text-primary);">${v.vendorProject}</strong> · ${v.product}
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:8px;">
          <div class="cve-date">Added: ${v.dateAdded}</div>
          <div class="cve-date" style="color:var(--red);">Due: ${v.dueDate}</div>
        </div>
      `;
      grid.appendChild(card);
    });

    // update sidebar CVE count
    const sidebarCVE = document.getElementById('sidebar-cves');
    if (sidebarCVE) animateCounter(sidebarCVE, data.vulnerabilities.length, 2000);

  } catch (e) {
    // use fallback
    grid.innerHTML = '';
    fallbackCVEs.forEach(v => {
      const card = document.createElement('div');
      card.className = 'cve-card';
      card.innerHTML = `
        <div class="cve-id">
          <span>${v.id}</span>
          <span class="tag tag-red" style="font-size:0.62rem;">${v.severity}</span>
        </div>
        <div class="cve-title">${v.desc}</div>
        <div class="cve-vendor">
          <strong style="color:var(--text-primary);">${v.vendor}</strong> · ${v.product}
        </div>
        <div class="cve-date" style="margin-top:8px;">Published: ${v.date}</div>
      `;
      grid.appendChild(card);
    });

    const sidebarCVE = document.getElementById('sidebar-cves');
    if (sidebarCVE) animateCounter(sidebarCVE, 1184, 2000);
  }
}

/* ─────────────────────────────────────
   NEWS FEED
───────────────────────────────────── */
const FALLBACK_NEWS = [
  { title: 'CISA Adds Six Known Exploited Vulnerabilities to Catalog', source: 'CISA.gov', date: '2 hours ago', severity: 'high', url: 'https://www.cisa.gov/news-events/alerts' },
  { title: 'Ransomware Group Cl0p Claims New Wave of MOVEit-Style Attacks on File Transfer Software', source: 'BleepingComputer', date: '4 hours ago', severity: 'critical', url: '#' },
  { title: 'FBI Issues Alert on New Phishing Campaign Targeting Banking Sector Using AI-Generated Content', source: 'FBI Cyber Division', date: '6 hours ago', severity: 'high', url: 'https://www.ic3.gov' },
  { title: 'Microsoft Patches Critical Zero-Day in Windows Print Spooler Service Being Actively Exploited', source: 'Microsoft Security', date: '8 hours ago', severity: 'critical', url: 'https://msrc.microsoft.com' },
  { title: 'North Korean Lazarus Group Targets Crypto Exchanges with New macOS Malware Variant', source: 'Kaspersky Threat Intel', date: '10 hours ago', severity: 'high', url: '#' },
  { title: 'Fortinet VPN Flaws Used in Mass Exploitation Campaign Across 50+ Countries — Patch Immediately', source: 'NCSC-UK', date: '12 hours ago', severity: 'critical', url: 'https://www.ncsc.gov.uk' },
  { title: 'Healthcare Sector Sees 260% Increase in Ransomware Attacks in Q1 2024, New Report Reveals', source: 'HHS-CISA Joint Advisory', date: '1 day ago', severity: 'medium', url: '#' },
  { title: 'New "GhostRAT" Malware Family Spreading via Fake Software Installers on YouTube', source: 'Malwarebytes', date: '1 day ago', severity: 'medium', url: '#' },
  { title: 'NIST Publishes Updated Cybersecurity Framework 2.0 with New Governance Function', source: 'NIST', date: '2 days ago', severity: 'info', url: 'https://www.nist.gov' },
];

function severityNewsColor(sev) {
  return { critical: 'var(--red)', high: 'var(--orange)', medium: 'var(--blue)', info: 'var(--green)' }[sev] || 'var(--text-secondary)';
}

function loadNews() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;

  grid.innerHTML = '';
  FALLBACK_NEWS.forEach(item => {
    const card = document.createElement('div');
    card.className = 'news-card';
    card.innerHTML = `
      <div class="news-source">${item.source}</div>
      <div class="news-title">${item.title}</div>
      <div class="news-meta">
        <span style="color:${severityNewsColor(item.severity)};font-weight:700;letter-spacing:1px;">${item.severity.toUpperCase()}</span>
        <span>${item.date}</span>
      </div>
    `;
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      if (item.url && item.url !== '#') window.open(item.url, '_blank', 'noopener');
    });
    grid.appendChild(card);
  });
}

/* ─────────────────────────────────────
   THREAT CARD TOGGLE
───────────────────────────────────── */
function toggleThreat(card) {
  const isExpanded = card.classList.contains('expanded');
  // collapse all
  document.querySelectorAll('.threat-card.expanded').forEach(c => c.classList.remove('expanded'));
  if (!isExpanded) card.classList.add('expanded');

  const hint = card.querySelector('.threat-expand-hint');
  if (hint) hint.textContent = card.classList.contains('expanded') ? '[ CLICK TO COLLAPSE ]' : '[ CLICK TO EXPAND ]';
}
window.toggleThreat = toggleThreat;

/* ─────────────────────────────────────
   SAFETY CHECKLIST & SCORE
───────────────────────────────────── */
function toggleCheck(item) {
  item.classList.toggle('checked');
  updateScore();
}
window.toggleCheck = toggleCheck;

function updateScore() {
  const items = document.querySelectorAll('.check-item');
  const total = items.length;
  const checked = document.querySelectorAll('.check-item.checked').length;

  const score = Math.round((checked / total) * 100);
  const ring = document.getElementById('score-ring');
  const scoreNum = document.getElementById('score-number');
  const scoreTitle = document.getElementById('score-title');
  const scoreSub = document.getElementById('score-sub');
  const scoreFraction = document.getElementById('score-fraction');

  if (scoreNum) scoreNum.textContent = score;
  if (scoreFraction) scoreFraction.textContent = `${checked}/${total}`;

  const circumference = 2 * Math.PI * 70; // r=70
  if (ring) {
    ring.style.strokeDashoffset = circumference - (score / 100) * circumference;
    ring.style.stroke = score >= 75 ? '#00ff88' : score >= 50 ? '#ff9500' : '#ff3355';
    ring.style.filter = `drop-shadow(0 0 6px ${score >= 75 ? '#00ff88' : score >= 50 ? '#ff9500' : '#ff3355'})`;
  }

  const levels = [
    { min: 88, title: '🛡️ Excellent Security', sub: 'You\'re well protected. Review quarterly.' },
    { min: 62, title: '⚠️ Good — Keep Going', sub: 'A few more steps for strong protection.' },
    { min: 38, title: '🔶 Fair — Action Needed', sub: 'Significant gaps remain in your defenses.' },
    { min: 0, title: '🚨 High Risk', sub: 'You\'re vulnerable. Please act immediately.' },
  ];
  const level = levels.find(l => score >= l.min);
  if (scoreTitle) scoreTitle.textContent = level.title;
  if (scoreSub) scoreSub.textContent = level.sub;
}

/* ─────────────────────────────────────
   SCROLL ANIMATIONS
───────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────
   STAT CARDS SCROLL TRIGGER
───────────────────────────────────── */
function initStatObserver() {
  let statsAnimated = false;
  const mapSection = document.getElementById('threat-map');
  if (!mapSection) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        statsAnimated = true;
        initStatCards();
        animateMapDots();
      }
    });
  }, { threshold: 0.2 });

  observer.observe(mapSection);
}

/* ─────────────────────────────────────
   CVE SECTION SCROLL TRIGGER
───────────────────────────────────── */
function initCVEObserver() {
  let loaded = false;
  const section = document.getElementById('cve-section');
  if (!section) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !loaded) {
      loaded = true;
      loadCISA();
    }
  }, { threshold: 0.1 });
  observer.observe(section);
}

/* ─────────────────────────────────────
   LIVE FEED INTERVAL
───────────────────────────────────── */
function startLiveFeed() {
  // Add a new attack every 4-8 seconds
  function scheduleNext() {
    const delay = 4000 + Math.random() * 4000;
    setTimeout(() => {
      const attack = generateAttack();
      renderAttackCard(attack, true);
      updateCounters();
      scheduleNext();
    }, delay);
  }
  scheduleNext();
}

/* ─────────────────────────────────────
   LIVE ATTACK MAP ANIMATION
───────────────────────────────────── */
function animateLiveMapLine() {
  const dotsGroup = document.getElementById('attack-dots');
  if (!dotsGroup) return;

  function drawLine() {
    const from = randPick(MAP_ATTACK_POINTS);
    let to = randPick(MAP_ATTACK_POINTS);
    while (to === from) to = randPick(MAP_ATTACK_POINTS);

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', from.x);
    line.setAttribute('y1', from.y);
    line.setAttribute('x2', to.x);
    line.setAttribute('y2', to.y);
    line.setAttribute('stroke', 'rgba(255,51,85,0.6)');
    line.setAttribute('stroke-width', '1');
    line.setAttribute('opacity', '0.8');

    dotsGroup.appendChild(line);

    // fade out
    let op = 0.8;
    const fade = setInterval(() => {
      op -= 0.05;
      line.setAttribute('opacity', Math.max(0, op));
      if (op <= 0) {
        clearInterval(fade);
        if (line.parentNode) line.parentNode.removeChild(line);
      }
    }, 60);

    setTimeout(drawLine, 1500 + Math.random() * 2000);
  }

  setTimeout(drawLine, 2000);
}

/* ─────────────────────────────────────
   SCORE RING INIT
───────────────────────────────────── */
function initScoreRing() {
  const ring = document.getElementById('score-ring');
  if (ring) {
    const circumference = 2 * Math.PI * 70;
    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference;
  }
}

/* ─────────────────────────────────────
   BOOT
───────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  // Build initial content
  buildTicker();
  seedFeed();
  loadNews();
  initScrollAnimations();
  initStatObserver();
  initCVEObserver();
  initScoreRing();
  startLiveFeed();

  // Animate live map after a moment
  setTimeout(animateLiveMapLine, 2500);

  // Smooth navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }, { passive: true });

  // Update feed timestamps every minute
  setInterval(() => {
    document.querySelectorAll('.attack-time').forEach(el => {
      // minor timestamp drift effect
    });
    updateCounters();
  }, 60000);
});
