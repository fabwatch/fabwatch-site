// 2026-11-20 여러 페이지 구조: 예전 한 페이지 주소(#demo 등)로 들어오면 새 페이지로 보낸다
(function() {
  var p = location.pathname, h = location.hash;
  if ((p === '/' || p === '/index.html') && h) {
    var M = {'#demo': '/monitoring/#demo', '#map': '/monitoring/#map', '#how-it-works': '/monitoring/#how-it-works',
             '#coverage': '/monitoring/#coverage', '#pricing': '/pricing/', '#insights': '/reports/',
             '#team': '/about/#team', '#usecases': '/about/#usecases'};
    if (M[h]) location.replace(M[h]);
  }
  document.addEventListener('DOMContentLoaded', function() {
    var seg = p.split('/')[1];
    document.querySelectorAll('[data-nav]').forEach(function(a) {
      if (a.getAttribute('data-nav') === seg) { a.style.color = '#FFFFFF'; a.setAttribute('aria-current', 'page'); }
    });
  });
})();
function getLang() {
  // 주소에 ?lang=ko 처럼 붙이면 그 언어로 연다 (링크 공유·화면 캡처용)
  var q = (location.search.match(/[?&]lang=(en|ko|ja)(?![a-z])/) || [])[1];
  if (q) { try { localStorage.setItem('fabwatch-lang', q); } catch(e) {} return q; }
  try { var l = localStorage.getItem('fabwatch-lang'); return (l === 'ko' || l === 'ja' || l === 'en') ? l : 'en'; } catch(e) { return 'en'; }
}
function setLang(lang) {
  document.documentElement.setAttribute('data-lang', lang);
  try { localStorage.setItem('fabwatch-lang', lang); } catch(e) {}
  document.documentElement.lang = lang;
  var sel = document.querySelector('.lang-toggle');
  if (sel) sel.value = lang;
  Auth.relang();
}
function toggleLang() {
  var order = ['en', 'ko', 'ja'];
  setLang(order[(order.indexOf(getLang()) + 1) % order.length]);
}
setLang(getLang());

// ── 회원 가입·로그인 (창과 동작은 assets/auth.js) ──
function openModal() {
  if (!Auth.user()) track('waitlist_open', {});
  Auth.open();
}
var WAITLIST_URL = 'https://script.google.com/macros/s/AKfycbwQedyRMu-3L6hMMCZF2pfdlQxqGkHwvk7kiREP1zBTs5Xwxp_q6xO0Q8vMIvNZebeY/exec';
var GOOGLE_CLIENT_ID = '108336093756-0hh798ug7rpvaqpfhls3qbu4ggv3ktpt.apps.googleusercontent.com';   // 구글 클라우드 웹 클라이언트 ID. Apps Script 설정과 같은 값. 비어 있으면 이메일 인증코드만 보인다
function updateNavUser(u) {
  document.querySelectorAll('.nav-login').forEach(function(a) { a.style.display = u ? 'none' : ''; });
  document.querySelectorAll('.nav-member').forEach(function(a) { a.style.display = u ? '' : 'none'; });
  document.querySelectorAll('.nav-member-name').forEach(function(s) { s.textContent = u ? u.name : ''; });
}
/* GA4 이벤트 (태그가 없거나 막혀도 사이트 동작에는 영향 없음) */
function track(name, params) {
  try { if (typeof gtag === 'function') gtag('event', name, params || {}); } catch (e) {}
}
Auth.init({
  api: WAITLIST_URL, clientId: GOOGLE_CLIENT_ID, key: 'fw_session',
  lang: function() { return document.documentElement.getAttribute('data-lang') || 'en'; },
  desc: {
    en: 'Free through March 31, 2027. Members get the monthly report, before/after images, the data file and change alerts by email.',
    ko: '출시 기념으로 2027년 3월 31일까지 무료입니다. 회원은 월간 리포트·전후 영상·데이터 파일·변화 알림을 이메일로 받습니다.',
    ja: 'リリース記念として2027年3月31日まで無料です。会員には月次レポート・前後画像・データファイル・変化アラートをメールでお届けします。' },
  fields: [
    { id: 'role', label: { en: 'Role (optional)', ko: '직종 (선택)', ja: '職種（任意）' }, options: [
      ['', { en: 'Not specified', ko: '선택 안 함', ja: '選択しない' }], ['analyst', { en: 'Analyst', ko: '애널리스트', ja: 'アナリスト' }],
      ['researcher', { en: 'Researcher', ko: '연구원', ja: '研究者' }], ['journalist', { en: 'Journalist', ko: '기자', ja: '記者' }], ['corporate', { en: 'Corporate', ko: '기업 담당자', ja: '企業担当者' }],
      ['government', { en: 'Government', ko: '정부·공공', ja: '政府・公共' }], ['other', { en: 'Other', ko: '기타', ja: 'その他' }]] },
    { id: 'company', label: { en: 'Company (optional)', ko: '소속 (선택)', ja: '所属（任意）' }, auto: 'organization' }
  ],
  consent: {
    en: 'We collect your name and email (required), and role and company (optional), to run your account and send the reports and alerts. We keep them until you delete your account. You may decline, but you cannot join without this. <a href="#" onclick="openLegal(\'privacyModal\');return false;">Privacy policy</a> · <a href="#" onclick="openLegal(\'termsModal\');return false;">Terms</a>',
    ko: '수집 항목: 이름·이메일(필수), 직종·소속(선택) · 목적: 회원 확인과 리포트·알림 발송 · 보유: 탈퇴할 때까지 · 동의하지 않을 수 있으나 이 경우 가입할 수 없습니다. <a href="#" onclick="openLegal(\'privacyModal\');return false;">개인정보처리방침</a> · <a href="#" onclick="openLegal(\'termsModal\');return false;">이용약관</a>',
    ja: '収集項目：お名前・メールアドレス（必須）、職種・所属（任意）。目的：会員確認およびレポート・アラートの送信。保有期間：退会まで。同意しないこともできますが、その場合は登録できません。<a href="#" onclick="openLegal(\'privacyModal\');return false;">プライバシーポリシー</a> · <a href="#" onclick="openLegal(\'termsModal\');return false;">利用規約</a>' },
  memberNote: {
    en: 'Your membership is free through March 31, 2027. Monthly reports and alerts are sent to this email address.',
    ko: '2027년 3월 31일까지 무료 회원입니다. 월간 리포트와 알림은 이 이메일로 보내 드립니다.',
    ja: '2027年3月31日まで無料の会員です。月次レポートとアラートはこのメールアドレスにお送りします。' },
  onChange: updateNavUser, track: track,
  onSignup: function(u) { track('generate_lead', { form: 'waitlist', role: u.role || '' }); }
});

function openLegal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLegal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('privacyModal').addEventListener('click', function(e) {
  if (e.target === this) closeLegal('privacyModal');
});
document.getElementById('termsModal').addEventListener('click', function(e) {
  if (e.target === this) closeLegal('termsModal');
});
document.getElementById('refundModal').addEventListener('click', function(e) {
  if (e.target === this) closeLegal('refundModal');
});

// /#privacy, /#terms 주소로 바로 열기 (구글 로그인 화면이 이 주소로 안내한다)
function openLegalFromHash() {
  var id = { '#privacy': 'privacyModal', '#terms': 'termsModal', '#refund': 'refundModal' }[location.hash];
  if (id) openLegal(id);
}
openLegalFromHash();
window.addEventListener('hashchange', openLegalFromHash);

// Pricing member tabs
function switchMember(type) {
  document.getElementById('tab-individual').classList.toggle('active', type === 'individual');
  document.getElementById('tab-corporate').classList.toggle('active', type === 'corporate');
  document.getElementById('note-individual').style.display = type === 'individual' ? '' : 'none';
  document.getElementById('note-corporate').style.display = type === 'corporate' ? '' : 'none';
}

// FAQ accordion
function toggleFaq(btn) {
  var item = btn.closest('.faq-item');
  var wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(function(el) { el.classList.remove('open'); });
  if (!wasOpen) item.classList.add('open');
}

// Demo tab switching
function switchDemoTab(el, tab) {
  document.querySelectorAll('.demo-nav-item').forEach(function(n) { n.classList.remove('active'); });
  el.classList.add('active');
  document.querySelectorAll('.demo-view').forEach(function(v) { v.classList.remove('active'); });
  var target = document.getElementById('demo-' + tab);
  if (target) target.classList.add('active');
}

// Fab list filter (data-driven)
function filterFabs(btn, country) {
  document.querySelectorAll('.demo-filter-btn').forEach(function(b) { b.classList.remove('active'); });
  btn.classList.add('active');
  renderFabList(country);
}

// Newsletter
function handleNewsletter() {
  var email = document.getElementById('nl-email').value.trim();
  if (!email || email.indexOf('@') < 1) {
    alert(({ko:'이메일을 입력해주세요.', ja:'メールアドレスを入力してください。'})[getLang()] || 'Please enter a valid email.');
    return;
  }
  var btn = document.querySelector('.nl-btn');
  btn.disabled = true;
  btn.style.opacity = '0.6';
  Auth.post({ type: 'newsletter', email: email }).then(function() {
    track('newsletter_signup', {});
    document.getElementById('nl-success').classList.add('show');
    document.getElementById('nl-email').value = '';
  }).catch(function() {
    alert(({ko:'구독 신청을 저장하지 못했습니다. 잠시 뒤 다시 시도해 주세요.', ja:'登録できませんでした。しばらくしてからもう一度お試しください。'})[getLang()] || 'Your subscription could not be saved. Please try again shortly.');
  }).then(function() { btn.disabled = false; btn.style.opacity = ''; });
}

// Scroll reveal animation
(function() {
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function(el) { observer.observe(el); });
})();

// ── FabWatch Demo Data (24 fabs × 6 channels, from GEE pipeline simulation) ──
var FABS = [
{id:"samsung-pyeongtaek",name:"Samsung Pyeongtaek P1-P4",company:"Samsung",country:"kr",status:"operating",score:74.2,nl:[57.3,62.0,63.2,69.5,68.4,69.0,58.5,59.5,53.8,54.5,57.2,54.0],sar:-10.9,thermal:32.9,no2:7.9,ndvi:0.126,nlChange:-5.8},
{id:"samsung-hwaseong",name:"Samsung Hwaseong",company:"Samsung",country:"kr",status:"operating",score:74.1,nl:[67.8,69.6,65.5,64.0,66.8,64.7,61.9,66.9,64.1,57.6,60.9,59.7],sar:-7.2,thermal:30.5,no2:6.9,ndvi:0.121,nlChange:-11.9},
{id:"samsung-giheung",name:"Samsung Giheung",company:"Samsung",country:"kr",status:"operating",score:75.5,nl:[33.1,35.4,37.0,34.9,33.0,36.0,33.9,27.3,27.1,24.3,27.3,28.6],sar:-11.5,thermal:34.0,no2:7.5,ndvi:0.117,nlChange:-13.6},
{id:"sk-icheon",name:"SK hynix Icheon M16",company:"SK hynix",country:"kr",status:"operating",score:76.3,nl:[51.8,52.9,54.4,61.3,56.5,58.6,53.6,47.0,52.5,50.1,51.2,52.2],sar:-8.0,thermal:32.4,no2:8.3,ndvi:0.131,nlChange:0.8},
{id:"sk-cheongju",name:"SK hynix Cheongju M15",company:"SK hynix",country:"kr",status:"operating",score:74.6,nl:[33.4,38.9,40.8,36.0,36.4,35.2,36.7,33.8,31.6,28.1,27.2,31.7],sar:-8.5,thermal:31.7,no2:4.1,ndvi:0.132,nlChange:-5.1},
{id:"tsmc-fab18",name:"TSMC Fab 18 Tainan",company:"TSMC",country:"tw",status:"operating",score:80.2,nl:[73.1,78.1,74.1,84.6,83.3,83.1,78.6,76.9,65.1,71.9,67.5,75.5],sar:-8.1,thermal:37.4,no2:4.5,ndvi:0.121,nlChange:3.3},
{id:"tsmc-fab15",name:"TSMC Fab 15 Taichung",company:"TSMC",country:"tw",status:"operating",score:77.1,nl:[48.2,49.8,48.3,49.1,49.5,47.9,44.9,41.3,41.4,43.7,42.1,44.9],sar:-9.1,thermal:33.8,no2:5.3,ndvi:0.129,nlChange:-6.8},
{id:"tsmc-fab12",name:"TSMC Fab 12 Hsinchu",company:"TSMC",country:"tw",status:"operating",score:77.9,nl:[80.6,87.7,88.8,85.9,86.9,82.5,84.3,78.2,80.4,77.4,74.3,72.9],sar:-10.6,thermal:37.5,no2:7.2,ndvi:0.127,nlChange:-9.6},
{id:"tsmc-kaohsiung",name:"TSMC Fab 2 Kaohsiung",company:"TSMC",country:"tw",status:"construction",score:73.8,nl:[3.3,3.3,3.8,3.9,4.4,4.5,4.9,5.6,5.5,6.2,6.6,6.3],sar:-11.1,thermal:26.2,no2:3.6,ndvi:0.209,nlChange:90.9},
{id:"tsmc-arizona",name:"TSMC Fab 21 Arizona",company:"TSMC",country:"us",status:"construction",score:66.9,nl:[9.2,9.3,9.2,10.0,10.7,9.8,11.0,10.9,11.1,11.3,12.2,11.6],sar:-8.6,thermal:23.6,no2:4.1,ndvi:0.13,nlChange:26.1},
{id:"samsung-austin",name:"Samsung Austin",company:"Samsung",country:"us",status:"operating",score:77.6,nl:[41.3,44.3,46.2,46.6,44.9,47.4,43.2,45.6,40.7,40.5,37.0,43.0],sar:-9.6,thermal:34.2,no2:5.6,ndvi:0.132,nlChange:4.1},
{id:"intel-d1x",name:"Intel D1X Hillsboro",company:"Intel",country:"us",status:"operating",score:74.4,nl:[62.8,68.1,64.7,66.7,67.3,68.4,65.2,55.4,54.4,54.6,58.7,58.4],sar:-10.3,thermal:31.4,no2:5.1,ndvi:0.123,nlChange:-7.0},
{id:"intel-ohio",name:"Intel Ohio Fab",company:"Intel",country:"us",status:"construction",score:67.4,nl:[4.6,5.2,5.4,5.8,5.6,6.2,6.9,6.7,7.3,6.9,8.3,8.1],sar:-10.8,thermal:22.8,no2:3.8,ndvi:0.18,nlChange:76.1},
{id:"micron-hiroshima",name:"Micron Hiroshima",company:"Micron",country:"jp",status:"operating",score:76.7,nl:[66.4,70.6,67.3,63.1,67.8,67.1,67.7,65.1,58.8,58.5,58.0,61.8],sar:-9.8,thermal:33.8,no2:7.6,ndvi:0.135,nlChange:-6.9},
{id:"tsmc-jasm",name:"TSMC JASM Kumamoto",company:"TSMC",country:"jp",status:"ramping",score:83.4,nl:[27.0,31.8,34.7,39.6,43.5,45.5,47.6,56.0,53.8,58.9,63.4,64.2],sar:-9.1,thermal:43.6,no2:9.9,ndvi:0.167,nlChange:137.8},
{id:"smic-shanghai",name:"SMIC Shanghai",company:"SMIC",country:"cn",status:"operating",score:77.5,nl:[82.8,83.6,88.9,89.5,86.9,79.6,82.7,70.6,75.0,72.9,75.6,76.9],sar:-9.3,thermal:35.2,no2:9.3,ndvi:0.129,nlChange:-7.1},
{id:"smic-beijing",name:"SMIC Beijing",company:"SMIC",country:"cn",status:"operating",score:75.3,nl:[63.0,59.5,69.3,64.3,62.6,65.8,58.5,62.9,55.6,54.6,60.7,57.0],sar:-11.1,thermal:33.2,no2:3.7,ndvi:0.115,nlChange:-9.5},
{id:"ymtc-wuhan",name:"YMTC Wuhan",company:"YMTC",country:"cn",status:"operating",score:76.0,nl:[68.8,69.1,72.3,72.5,66.5,67.5,62.9,61.7,60.9,59.4,56.4,60.8],sar:-8.7,thermal:33.2,no2:7.3,ndvi:0.123,nlChange:-11.6},
{id:"cxmt-hefei",name:"CXMT Hefei",company:"CXMT",country:"cn",status:"operating",score:73.3,nl:[37.9,36.5,42.9,40.2,41.1,39.1,37.0,36.6,34.8,32.5,30.1,31.2],sar:-11.3,thermal:32.0,no2:8.1,ndvi:0.115,nlChange:-17.7},
{id:"infineon-dresden",name:"Infineon Dresden",company:"Infineon",country:"eu",status:"operating",score:74.6,nl:[69.3,75.7,76.7,75.9,74.4,73.3,71.0,66.7,68.6,63.2,67.5,73.2],sar:-10.2,thermal:28.1,no2:5.3,ndvi:0.115,nlChange:5.6},
{id:"globalfoundries-malta",name:"GlobalFoundries Malta",company:"GlobalFoundries",country:"us",status:"operating",score:75.2,nl:[73.1,80.0,79.2,75.8,76.3,77.2,74.9,73.5,67.3,68.6,67.7,70.4],sar:-10.2,thermal:31.8,no2:7.1,ndvi:0.116,nlChange:-3.7},
{id:"stmicro-crolles",name:"STMicroelectronics Crolles",company:"STMicro",country:"eu",status:"operating",score:74.0,nl:[46.2,54.0,55.3,56.5,50.5,51.3,48.8,48.4,43.2,43.6,42.5,47.1],sar:-9.8,thermal:29.2,no2:7.2,ndvi:0.116,nlChange:1.9},
{id:"umc-tainan",name:"UMC Fab 12A Tainan",company:"UMC",country:"tw",status:"operating",score:76.7,nl:[64.7,62.3,64.8,67.5,73.6,68.8,68.4,63.8,57.7,58.3,58.6,57.3],sar:-9.8,thermal:36.1,no2:9.3,ndvi:0.117,nlChange:-11.4},
{id:"micron-singapore",name:"Micron Singapore Fab 10N",company:"Micron",country:"sg",status:"operating",score:69.3,nl:[34.3,34.6,39.1,37.3,35.2,36.5,31.2,29.6,29.6,28.8,26.6,26.9],sar:-9.9,thermal:27.4,no2:7.6,ndvi:0.122,nlChange:-21.6}
];

var MONTHS = ['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'];
var selectedFabIdx = 0;
var currentChannel = 0;
var channelTimer = null;
var CHANNELS = [
  {key:'nl', labelEn:'Site lighting (ref.)', labelKo:'부지 조명 (참고)', labelJa:'敷地照明（参考）', color:'var(--accent)', unit:'nW/cm²/sr'},
  {key:'sarArr', labelEn:'SAR Backscatter', labelKo:'SAR 백스캐터', labelJa:'SAR 後方散乱', color:'var(--accent-warm)', unit:'dB'},
  {key:'thermalArr', labelEn:'Thermal IR (ref.)', labelKo:'열적외선 (참고)', labelJa:'熱赤外（参考）', color:'#EF4444', unit:'°C'},
  {key:'no2Arr', labelEn:'NO₂ Emissions', labelKo:'NO₂ 배출량', labelJa:'NO₂ 排出量', color:'#A78BFA', unit:'×10⁻⁵'},
  {key:'ndviArr', labelEn:'NDVI Vegetation', labelKo:'NDVI 식생지수', labelJa:'NDVI 植生指数', color:'#4ADE80', unit:''}
];

function renderDemoData() {
  renderStats();
  renderChart(selectedFabIdx, currentChannel);
  var activeBtn = document.querySelector('.demo-filter-btn.active');
  var activeCountry = 'all';
  if (activeBtn) {
    var m = (activeBtn.getAttribute('onclick')||'').match(/'(\w+)'/);
    if (m) activeCountry = m[1];
  }
  renderFabList(activeCountry);
  renderSignals(selectedFabIdx);
  renderAlerts();
  startChannelRotation();
}

function startChannelRotation() {
  if (channelTimer) clearInterval(channelTimer);
  channelTimer = setInterval(function() {
    currentChannel = (currentChannel + 1) % CHANNELS.length;
    renderChart(selectedFabIdx, currentChannel);
    updateChannelIndicator();
    var activeBtn = document.querySelector('.demo-filter-btn.active');
    var activeCountry = 'all';
    if (activeBtn) {
      var m = (activeBtn.getAttribute('onclick')||'').match(/'(\w+)'/);
      if (m) activeCountry = m[1];
    }
    renderFabList(activeCountry, currentChannel);
  }, 4000);
}

function updateChannelIndicator() {
  var el = document.getElementById('demo-channel-dots');
  if (!el) return;
  var html = '';
  CHANNELS.forEach(function(ch, i) {
    var active = i === currentChannel;
    html += '<span style="display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 3px;cursor:pointer;transition:all 0.3s;' +
      'background:' + (active ? ch.color : 'var(--fg-muted)') + ';opacity:' + (active ? '1' : '0.3') + ';" onclick="switchChannel(' + i + ')"></span>';
  });
  el.innerHTML = html;
}

function renderStats() {
  var op = FABS.filter(function(f){return f.status==='operating';}).length;
  var con = FABS.filter(function(f){return f.status==='construction';}).length;
  var ramp = FABS.filter(function(f){return f.status==='ramping';}).length;
  var nAlert = FABS.filter(function(f){return alertLevel(f)==='alert';}).length;
  var nWatch = FABS.filter(function(f){return alertLevel(f)==='watch';}).length;
  document.getElementById('demo-stats-row').innerHTML =
    '<div class="demo-stat-card">' +
      '<div class="demo-stat-label"><span class="en">In production (public)</span><span class="ko">양산 중 (공개 자료)</span><span class="ja">量産中（公開情報）</span></div>' +
      '<div class="demo-stat-val">' + op + '</div>' +
      '<div class="demo-stat-delta" style="color:var(--accent-green);"><span class="en">+' + ramp + ' ramping</span><span class="ko">' + ramp + '곳 램프업</span><span class="ja">' + ramp + 'か所ランプアップ</span></div>' +
    '</div>' +
    '<div class="demo-stat-card">' +
      '<div class="demo-stat-label"><span class="en">Under Construction</span><span class="ko">건설 중</span><span class="ja">建設中</span></div>' +
      '<div class="demo-stat-val">' + con + '</div>' +
      '<div class="demo-stat-delta" style="color:var(--accent-warm);"><span class="en">' + con + ' new fabs</span><span class="ko">' + con + '곳 신규</span><span class="ja">' + con + 'か所新規</span></div>' +
    '</div>' +
    '<div class="demo-stat-card">' +
      '<div class="demo-stat-label"><span class="en">Alerts this month</span><span class="ko">이번 달 알림</span><span class="ja">今月のアラート</span></div>' +
      '<div class="demo-stat-val" style="color:var(--accent-warm);">' + (nAlert + nWatch) + '</div>' +
      '<div class="demo-stat-delta" style="color:var(--accent-red);"><span class="en">' + nAlert + ' alert · ' + nWatch + ' watch</span><span class="ko">경보 ' + nAlert + ' · 주의 ' + nWatch + '</span><span class="ja">警報 ' + nAlert + ' · 注意 ' + nWatch + '</span></div>' +
    '</div>';
}

function switchChannel(idx) {
  currentChannel = idx;
  renderChart(selectedFabIdx, currentChannel);
  updateChannelIndicator();
  var activeBtn = document.querySelector('.demo-filter-btn.active');
  var activeCountry = 'all';
  if (activeBtn) {
    var m = (activeBtn.getAttribute('onclick')||'').match(/'(\w+)'/);
    if (m) activeCountry = m[1];
  }
  renderFabList(activeCountry, currentChannel);
  startChannelRotation();
}

function renderChart(idx, chIdx) {
  if (chIdx === undefined) chIdx = currentChannel;
  var fab = FABS[idx];
  var ch = CHANNELS[chIdx];
  var vals = fab[ch.key] || [];
  if (vals.length === 0) {
    for (var ci = 0; ci < CHANNELS.length; ci++) {
      vals = fab[CHANNELS[ci].key] || [];
      if (vals.length > 0) { ch = CHANNELS[ci]; break; }
    }
  }
  if (vals.length === 0) return;
  var maxVal = Math.max.apply(null, vals.map(function(v){return Math.abs(v);}));
  if (maxVal === 0) maxVal = 1;
  var titleEl = document.getElementById('demo-chart-title');
  if (titleEl) {
    titleEl.innerHTML = '<span class="en">' + ch.labelEn + ' — ' + fab.name + '</span><span class="ko">' + ch.labelKo + ' — ' + fab.name + '</span><span class="ja">' + ch.labelJa + ' — ' + fab.name + '</span>';
  }
  var barsEl = document.getElementById('demo-chart-bars');
  var html = '';
  var hasNeg = vals.some(function(v){return v < 0;});
  vals.forEach(function(val, i) {
    var absVal = Math.abs(val);
    var h = Math.max(5, (absVal / maxVal) * 95);
    var op = (0.4 + (absVal / maxVal) * 0.6).toFixed(1);
    var label = i < MONTHS.length ? MONTHS[i] : '';
    var dispVal = hasNeg ? val.toFixed(1) : val;
    html += '<div class="demo-bar" style="height:' + h.toFixed(0) + '%;background:' + ch.color + ';opacity:' + op + ';" data-val="' + val + '"><span class="demo-bar-tooltip">' + label + ': ' + dispVal + (ch.unit ? ' ' + ch.unit : '') + '</span></div>';
  });
  barsEl.innerHTML = html;
  animateChartBars();
}

function animateChartBars() {
  var bars = document.getElementById('demo-chart-bars');
  if (!bars) return;
  var children = bars.querySelectorAll('.demo-bar');
  children.forEach(function(bar, i) {
    var h = bar.style.height;
    bar.style.height = '0%';
    bar.style.transition = 'height 0.5s ease ' + (i * 0.04) + 's';
    requestAnimationFrame(function() {
      requestAnimationFrame(function() { bar.style.height = h; });
    });
  });
}

function getChannelVal(fab, chIdx) {
  var ch = CHANNELS[chIdx];
  var arr = fab[ch.key] || [];
  if (arr.length === 0) return {val: 0, change: 0};
  var latest = arr[arr.length - 1];
  var prev = arr.length >= 2 ? arr[arr.length - 2] : latest;
  var change = (prev !== 0 && arr.length >= 2) ? Math.round((latest - prev) / Math.abs(prev) * 1000) / 10 : 0;
  return {val: Math.round(latest * 100) / 100, change: change};
}

// 표 머리: 참고 채널은 괄호만 떼고, 나머지는 첫 단어 (2026-12-08)
function colLabel(l) { return /[(（]/.test(l) ? l.replace(/\s*[(（].*$/, '') : l.split(' ')[0]; }
function renderFabList(country, chIdx) {
  if (chIdx === undefined) chIdx = currentChannel;
  var el = document.getElementById('demo-fab-table');
  var ch = CHANNELS[chIdx];
  var headerHTML = '<div class="demo-fab-header">' +
    '<span><span class="en">Fab</span><span class="ko">팹</span><span class="ja">ファブ</span></span>' +
    '<span><span class="en">Status</span><span class="ko">상태</span><span class="ja">ステータス</span></span>' +
    '<span><span class="en">' + colLabel(ch.labelEn) + '</span><span class="ko">' + colLabel(ch.labelKo) + '</span><span class="ja">' + colLabel(ch.labelJa) + '</span></span>' +
    '<span><span class="en">MoM</span><span class="ko">전월비</span><span class="ja">前月比</span></span>' +
  '</div>';
  var fabs = country === 'all' ? FABS : FABS.filter(function(f){return f.country===country;});
  var html = headerHTML;
  fabs.forEach(function(fab) {
    var statusColor, statusEn, statusKo, statusJa;
    if (fab.status === 'operating') { statusColor='var(--accent-green)'; statusEn='In production'; statusKo='양산 중'; statusJa='量産中'; }
    else if (fab.status === 'construction') { statusColor='var(--accent-warm)'; statusEn='Building'; statusKo='건설 중'; statusJa='建設中'; }
    else { statusColor='var(--accent)'; statusEn='Ramping'; statusKo='램프업'; statusJa='ランプアップ'; }
    var cv = getChannelVal(fab, chIdx);
    var valColor = ch.color;
    var chgColor = cv.change > 5 ? 'var(--accent-green)' : cv.change < -5 ? 'var(--accent-red)' : 'var(--fg-muted)';
    var chgStr = (cv.change > 0 ? '+' : '') + cv.change + '%';
    var idx = FABS.indexOf(fab);
    html += '<div class="demo-fab-row" data-country="' + fab.country + '" onclick="selectFab(' + idx + ')" style="cursor:pointer;">' +
      '<span>' + fab.name + '</span>' +
      '<span class="demo-status"><span class="dot" style="background:' + statusColor + ';"></span> <span class="en">' + statusEn + '</span><span class="ko">' + statusKo + '</span><span class="ja">' + statusJa + '</span></span>' +
      '<span style="color:' + valColor + ';">' + cv.val + '</span>' +
      '<span style="color:' + chgColor + ';">' + chgStr + '</span>' +
    '</div>';
  });
  el.innerHTML = html;
}

function selectFab(idx) {
  selectedFabIdx = idx;
  currentChannel = 0;
  renderChart(idx, 0);
  renderSignals(idx);
  updateChannelIndicator();
  startChannelRotation();
}

function renderSignals(idx) {
  var fab = FABS[idx];
  var nlVal = fab.nl.length > 0 ? fab.nl[fab.nl.length - 1] : 0;
  var nlChg = fab.nlChange;
  var nlChgStr = (nlChg > 0 ? '+' : '') + nlChg + '%';
  var nlChgColor = nlChg > 0 ? 'var(--accent-green)' : 'var(--accent-red)';
  document.getElementById('demo-signals').innerHTML =
    '<div style="font-size:13px;color:var(--fg-muted);margin-bottom:12px;font-weight:600;">' + fab.name + '</div>' +
    '<div class="demo-stat-card" style="margin-bottom:12px;">' +
      '<div class="demo-stat-label">VIIRS NIGHTLIGHT</div>' +
      '<div class="demo-stat-val" style="color:var(--accent);">' + nlVal + ' <span style="font-size:14px;color:' + nlChgColor + ';">' + nlChgStr + '</span></div>' +
    '</div>' +
    '<div class="demo-stat-card" style="margin-bottom:12px;">' +
      '<div class="demo-stat-label">SAR BACKSCATTER</div>' +
      '<div class="demo-stat-val" style="color:var(--accent-warm);">' + fab.sar + ' dB</div>' +
    '</div>' +
    '<div class="demo-stat-card" style="margin-bottom:12px;">' +
      '<div class="demo-stat-label">THERMAL IR</div>' +
      '<div class="demo-stat-val" style="color:#EF4444;">' + fab.thermal + '°C</div>' +
    '</div>' +
    '<div class="demo-stat-card" style="margin-bottom:12px;">' +
      '<div class="demo-stat-label">NO₂ EMISSIONS</div>' +
      '<div class="demo-stat-val" style="color:#A78BFA;">' + fab.no2 + '×10⁻⁵ mol/m²</div>' +
    '</div>' +
    '<div class="demo-stat-card">' +
      '<div class="demo-stat-label">NDVI VEGETATION</div>' +
      '<div class="demo-stat-val" style="color:#4ADE80;">' + fab.ndvi + '</div>' +
    '</div>';
}

// 2026-11-30: 알림을 주의·경보 2단계로 정리 (1단계 — 야간조명 전월 대비 기준, 다중 센서 이상치 지수는 준비 중)
// 경보: 전월 대비 -15% 이하, 또는 2개월 연속 -10% 이하 / 주의: 전월 대비 -10% 이하
// 건설 중인 팹은 하락 판정에서 빼고 건설 진척으로만 본다
function momSeries(fab) {
  var nl = fab.nl || [], out = [];
  for (var i = 1; i < nl.length; i++) out.push(nl[i-1] ? (nl[i] - nl[i-1]) / Math.abs(nl[i-1]) * 100 : 0);
  return out;
}
function alertLevel(fab) {
  if (fab.status === 'construction') return null;
  var m = momSeries(fab), last = m.length ? m[m.length-1] : fab.nlChange, prev = m.length > 1 ? m[m.length-2] : 0;
  if (last <= -15 || (last <= -10 && prev <= -10)) return 'alert';
  if (last <= -10) return 'watch';
  return null;
}

function renderAlerts() {
  var el = document.getElementById('demo-alerts');
  if (!el) return;
  var alerts = [];
  FABS.forEach(function(fab) {
    var lv = alertLevel(fab);
    if (lv === 'alert') {
      alerts.push({fab:fab, rank:0, icon:'⚠', color:'#EF4444', bgColor:'rgba(239,68,68,0.08)', borderColor:'rgba(239,68,68,0.2)',
        tagEn:'BIG CHANGE', tagKo:'큰 변화', tagJa:'大きな変化',
        en:'Nightlight ' + fab.nlChange + '% MoM', ko:'야간조명 전월 대비 ' + fab.nlChange + '%', ja:'夜間光 前月比 ' + fab.nlChange + '%',
        detailEn:'Site lighting fell sharply — check the imagery; not a production signal', detailKo:'부지 조명이 크게 줄었음 — 영상 확인 필요, 생산 신호 아님', detailJa:'敷地の照明が大きく減少 — 画像の確認が必要、生産シグナルではありません'});
    } else if (lv === 'watch') {
      alerts.push({fab:fab, rank:1, icon:'◐', color:'#FBBF24', bgColor:'rgba(245,158,11,0.08)', borderColor:'rgba(245,158,11,0.2)',
        tagEn:'CHANGE', tagKo:'변화', tagJa:'変化',
        en:'Nightlight ' + fab.nlChange + '% MoM', ko:'야간조명 전월 대비 ' + fab.nlChange + '%', ja:'夜間光 前月比 ' + fab.nlChange + '%',
        detailEn:'May be one-off — watching next month', detailKo:'일회성일 수 있음 — 다음 달 관찰', detailJa:'一時的な可能性 — 翌月を観察'});
    } else if (fab.status === 'ramping' && fab.nlChange > 30) {
      alerts.push({fab:fab, rank:2, icon:'📊', color:'#38BDF8', bgColor:'rgba(56,189,248,0.08)', borderColor:'rgba(56,189,248,0.2)',
        tagEn:'INFO', tagKo:'정보', tagJa:'情報',
        en:'Site lighting +' + fab.nlChange + '%', ko:'부지 조명 +' + fab.nlChange + '%', ja:'敷地の照明 +' + fab.nlChange + '%',
        detailEn:'More of a ramping site is lit', detailKo:'램프업 중인 부지의 조명이 늘었음', detailJa:'ランプアップ中の敷地で照明が増加'});
    } else if (fab.status === 'construction' && fab.nlChange > 25) {
      alerts.push({fab:fab, rank:2, icon:'⚡', color:'#38BDF8', bgColor:'rgba(56,189,248,0.08)', borderColor:'rgba(56,189,248,0.2)',
        tagEn:'INFO', tagKo:'정보', tagJa:'情報',
        en:'Construction signal +' + fab.nlChange + '%', ko:'건설 신호 +' + fab.nlChange + '%', ja:'建設シグナル +' + fab.nlChange + '%',
        detailEn:'Tracked by site change, not activity drops', detailKo:'가동 하락이 아닌 부지 변화로 추적', detailJa:'稼働低下ではなく敷地の変化で追跡'});
    }
  });
  var stableFabs = FABS.filter(function(f){return Math.abs(f.nlChange)<3 && f.status==='operating' && !alertLevel(f);});
  if (stableFabs.length > 0) {
    var sf = stableFabs[0];
    alerts.push({fab:sf, rank:3, icon:'✓', color:'#4ADE80', bgColor:'rgba(34,197,94,0.08)', borderColor:'rgba(34,197,94,0.2)',
      tagEn:'NORMAL', tagKo:'정상', tagJa:'正常',
      en:'Lighting steady (' + (sf.nlChange > 0 ? '+' : '') + sf.nlChange + '% MoM)', ko:'조명 변화 없음 (전월 대비 ' + (sf.nlChange > 0 ? '+' : '') + sf.nlChange + '%)', ja:'照明に変化なし（前月比 ' + (sf.nlChange > 0 ? '+' : '') + sf.nlChange + '%）',
      detailEn:'No change', detailKo:'변동 없음', detailJa:'変化なし'});
  }
  alerts.sort(function(a, b){ return a.rank - b.rank; });
  // 2026-11-20: 데모 알림은 모의 수치라 실명 대신 익명 예시로 표시
  var CN = {kr:['Korea','한국','韓国'], tw:['Taiwan','대만','台湾'], us:['USA','미국','米国'], cn:['China','중국','中国'], jp:['Japan','일본','日本'], eu:['EU','EU','EU'], sg:['Singapore','싱가포르','シンガポール']};
  var html = '<div style="display:flex;flex-direction:column;gap:8px;">' +
    '<div style="font-size:11px;color:#94A3B8;line-height:1.6;padding:0 2px 4px;">' +
      '<span class="en"><b style="color:#F87171;">Big change</b> — site lighting down 15%+ month on month, or 10%+ two months in a row · <b style="color:#FBBF24;">Change</b> — down 10%+ this month · Fabs under construction are tracked by progress. <i>Nightlight shows whether a site is lit and in use, not how much it produces: in our checks against public shutdowns (a six-week fab stoppage, a fab fire), site lighting did not fall. Treat these as prompts to look at the site, not as production or utilization signals.</i></span>' +
      '<span class="ko"><b style="color:#F87171;">큰 변화</b> — 부지 조명이 전월 대비 15% 이상 감소, 또는 2개월 연속 10% 이상 감소 · <b style="color:#FBBF24;">변화</b> — 이번 달 10% 이상 감소 · 건설 중인 팹은 진척으로 봅니다. <i>야간조명은 부지에 불이 켜져 쓰이고 있는지를 보여 줄 뿐, 생산량을 보여 주지 않습니다. 공개된 정지 사례(6주간 생산 중단, 공장 화재)로 점검했을 때 부지 조명은 줄지 않았습니다. 생산·가동률 신호가 아니라 ‘영상을 확인해 볼 곳’으로 봐 주세요.</i></span>' +
      '<span class="ja"><b style="color:#F87171;">大きな変化</b> — 敷地の照明が前月比15%以上減少、または2か月連続で10%以上減少 · <b style="color:#FBBF24;">変化</b> — 今月10%以上減少 · 建設中のファブは進捗で判断します。<i>夜間光は敷地に明かりがともり使われているかを示すだけで、生産量は示しません。公開された停止事例（6週間の生産停止、工場火災）で確認したところ、敷地の照明は減りませんでした。生産・稼働率のシグナルではなく「画像を確認すべき箇所」としてご覧ください。</i></span>' +
    '</div>';
  alerts.slice(0, 5).forEach(function(a, ai) {
    var c = CN[a.fab.country] || ['', '', ''], L = String.fromCharCode(65 + ai);
    var anon = '<span class="en">[Example] Fab ' + L + (c[0] ? ' (' + c[0] + ')' : '') + '</span><span class="ko">[예시] 팹 ' + L + (c[1] ? ' (' + c[1] + ')' : '') + '</span><span class="ja">［例］ファブ' + L + (c[2] ? '（' + c[2] + '）' : '') + '</span>';
    var tag = '<span style="display:inline-block;font-size:10px;font-weight:700;letter-spacing:.5px;padding:1px 6px;border-radius:4px;border:1px solid ' + a.borderColor + ';margin-right:6px;"><span class="en">' + a.tagEn + '</span><span class="ko">' + a.tagKo + '</span><span class="ja">' + a.tagJa + '</span></span>';
    html += '<div style="padding:10px 12px;background:' + a.bgColor + ';border:1px solid ' + a.borderColor + ';border-radius:8px;font-size:13px;">' +
      '<div style="color:' + a.color + ';font-weight:600;margin-bottom:2px;">' + tag + a.icon + ' ' + anon + ' — <span class="en">' + a.en + '</span><span class="ko">' + a.ko + '</span><span class="ja">' + a.ja + '</span></div>' +
      '<div style="color:#94A3B8;font-size:11px;">2026-11 · <span class="en">' + a.detailEn + '</span><span class="ko">' + a.detailKo + '</span><span class="ja">' + a.detailJa + '</span></div>' +
    '</div>';
  });
  html += '</div>';
  el.innerHTML = html;
}

// ── Live data fetch (GitHub Pages 배포 시 GEE 파이프라인 JSON 연동) ──
var LIVE_DATA_URL = '/fabwatch_data.json';

function applyLiveData(data) {
  if (!data || !data.fabs || data.fabs.length === 0) return false;
  FABS = data.fabs.map(function(f) {
    var nl = [], nlChange = 0;
    var ch = f.channels || {};
    if (ch.nightlight && ch.nightlight.length > 0) {
      nl = ch.nightlight.map(function(p) {
        var v = p.properties ? p.properties.value : p.value;
        return v != null ? Math.round(v * 10) / 10 : 0;
      });
      if (nl.length >= 2 && nl[0] > 0) {
        var nlPrev = nl.length >= 2 ? nl[nl.length - 2] : nl[0];
        nlChange = nlPrev !== 0 ? Math.round((nl[nl.length - 1] - nlPrev) / Math.abs(nlPrev) * 1000) / 10 : 0;
      }
    }
    var sarVals = (ch.sar || []).map(function(p) {
      return p.properties ? p.properties.value : p.value;
    }).filter(function(v) { return v != null; });
    var thermalVals = (ch.thermal || []).map(function(p) {
      return p.properties ? p.properties.value : p.value;
    }).filter(function(v) { return v != null; });
    var no2Vals = (ch.no2 || []).map(function(p) {
      return p.properties ? p.properties.value : p.value;
    }).filter(function(v) { return v != null; });
    var ndviVals = (ch.ndvi || []).map(function(p) {
      return p.properties ? p.properties.value : p.value;
    }).filter(function(v) { return v != null; });
    var sarArr = (ch.sar || []).map(function(p) {
      var v = p.properties ? p.properties.value : p.value;
      return v != null ? Math.round(v * 10) / 10 : null;
    }).filter(function(v) { return v != null; });
    var thermalArr = (function() {
      var raw = (ch.thermal || []).map(function(p) {
        var props = p.properties || p;
        return {date: (props.date || '').substring(0, 7), value: props.value};
      }).filter(function(r) { return r.value != null && r.date; });
      var byMonth = {};
      raw.forEach(function(r) {
        if (!byMonth[r.date]) byMonth[r.date] = [];
        byMonth[r.date].push(r.value);
      });
      var months = Object.keys(byMonth).sort();
      return months.map(function(m) {
        var vals = byMonth[m];
        return Math.round(vals.reduce(function(a,b){return a+b;},0) / vals.length * 10) / 10;
      });
    })();
    var no2Arr = (ch.no2 || []).map(function(p) {
      var v = p.properties ? p.properties.value : p.value;
      return v != null ? Math.round(v * 1e7) / 100 : null;
    }).filter(function(v) { return v != null; });
    var ndviArr = (ch.ndvi || []).map(function(p) {
      var v = p.properties ? p.properties.value : p.value;
      return v != null ? Math.round(v * 1000) / 1000 : null;
    }).filter(function(v) { return v != null; });
    return {
      id: f.id, name: f.name, company: f.company, country: f.country.toLowerCase(),
      status: f.status, score: f.composite_score || 0,
      nl: nl,
      sarArr: sarArr, thermalArr: thermalArr, no2Arr: no2Arr, ndviArr: ndviArr,
      sar: sarVals.length > 0 ? Math.round(sarVals[sarVals.length - 1] * 10) / 10 : 0,
      thermal: thermalVals.length > 0 ? Math.round(thermalVals[thermalVals.length - 1] * 10) / 10 : 0,
      no2: no2Vals.length > 0 ? Math.round(no2Vals[no2Vals.length - 1] * 100000) / 10 : 0,
      ndvi: ndviVals.length > 0 ? Math.round(ndviVals[ndviVals.length - 1] * 1000) / 1000 : 0,
      nlChange: nlChange
    };
  });
  console.log('[FabWatch] Live data loaded:', FABS.length, 'fabs from GEE pipeline');
  if (data.datacenters && data.datacenters.length > 0) {
    console.log('[FabWatch] DC data available:', data.datacenters.length, 'sites');
  }
  return true;
}

function initDemoData() {
  fetch(LIVE_DATA_URL).then(function(r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }).then(function(data) {
    applyLiveData(data);
    renderDemoData();
  }).catch(function() {
    console.log('[FabWatch] Live data not available, using embedded sample data');
    renderDemoData();
  });
}

// Chart bar animation on scroll
(function() {
  var bars = document.getElementById('demo-chart-bars');
  if (!bars) return;
  var observer = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting) {
      initDemoData();
      observer.disconnect();
    }
  }, { threshold: 0.3 });
  observer.observe(bars);
})();

// 2026-11-20 휴대폰 접는 메뉴
function toggleNavMenu(force) {
  var nav = document.querySelector('nav'); if (!nav) return;
  var open = (typeof force === 'boolean') ? force : !nav.classList.contains('menu-open');
  nav.classList.toggle('menu-open', open);
  var b = document.querySelector('.nav-burger'); if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
}
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') toggleNavMenu(false); });
window.addEventListener('resize', function() { if (innerWidth > 820) toggleNavMenu(false); });

/* 2026-11-24 redesign: before/after slider + stat count-up */
(function () {
  document.querySelectorAll('[data-ba]').forEach(function (fig) {
    var r = fig.querySelector('.ba-range');
    if (!r) return;
    var set = function () { fig.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });
  var nums = document.querySelectorAll('[data-count]');
  if (!nums.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      var el = e.target, end = parseInt(el.getAttribute('data-count'), 10), t0 = null;
      var step = function (t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / 1100);
        el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.4 });
  nums.forEach(function (n) { io.observe(n); });
})();
