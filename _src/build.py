"""FabWatch 사이트 페이지 조립 (2026-11-20부터 여러 페이지 구조).
문구 수정은 _src/parts/*.html, 디자인은 assets/site.css, 동작은 assets/site.js에서 한다.
실행: python -I _src/build.py  → index.html, monitoring/, reports/, pricing/, about/ 의 index.html
(_src 폴더는 GitHub Pages가 공개하지 않는다 — 밑줄로 시작하는 폴더)
"""
import os, sys, hashlib
sys.stdout.reconfigure(encoding='utf-8')
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P = f'{R}/_src/parts'
def part(n): return open(f'{P}/{n}.html', encoding='utf-8').read()
def T(en, ko, ja): return f'<span class="en">{en}</span><span class="ko">{ko}</span><span class="ja">{ja}</span>'

# 하위 페이지 배너 영상 (2026-11-24 리디자인) — slug: (파일, 영상 설명)
BANNERS = {
 'monitoring': ('pyeongtaek-wide-2026-11.jpg', 'PYEONGTAEK, KR · SENTINEL-2 · 2026-11-07'),
 'reports':    ('hefei-2026-10.jpg',           'HEFEI, CN · SENTINEL-2 · 2026-10-12'),
 'pricing':    ('hwaseong-2026-06.jpg',        'HWASEONG, KR · SENTINEL-2 · 2026-06-15'),
 'about':      ('hero-arizona-2026-11.jpg',    'PHOENIX, US · SENTINEL-2 · 2026-11-07'),
 'sites/micron-singapore': ('singapore-woodlands-wide-2026-11.jpg', 'WOODLANDS, SG · SENTINEL-2 · 2025-12–2026-11 COMPOSITE'),
}

def intro(label, title, desc):
    """하위 페이지 맨 위 머리말 — 위성 영상 배너"""
    return f'''
<!-- PAGE INTRO (satellite banner) -->
<section class="hero page-hero" style="--banner:url(/assets/img/sat/__BANNER_IMG__);">
  <div class="page-hero-shade" aria-hidden="true"></div>
  <div class="inner">
    <div class="section-label">{label}</div>
    <h1>{title}</h1>
    <p>{desc}</p>
  </div>
  <div class="page-hero-tag">__BANNER_TAG__</div>
</section>
'''

PAGES = {
 '': ('FabWatch — Satellite Intelligence for Semiconductor Fabs & AI Data Centers',
      ['hero', 'trust', 'proof', 'services', 'why', 'faq', 'cta']),
 'monitoring': ('Monitoring Dashboard — FabWatch',
      [intro(T('Product 1 · Platform', '상품 1 · 플랫폼', '商品1 · プラットフォーム'),
             T('Monitoring Dashboard', '모니터링 대시보드', 'モニタリング・ダッシュボード'),
             T('24 fabs and 9 AI data centers, tracked from public satellite data. Try the live demo below, then see coverage and how the signals are built.',
               '24개 팹과 9개 AI 데이터센터를 공개 위성 데이터로 추적합니다. 아래 데모를 직접 써 보고, 커버리지와 신호를 만드는 방법을 확인하세요.',
               '24のファブと9つのAIデータセンターを公開衛星データで追跡します。下のデモを実際に操作し、カバレッジとシグナルの作り方をご確認ください。')),
       'demo', 'map', 'scope', 'channels', 'pipeline', 'lifecycle', 'cta']),
 'reports': ('Sample Reports — FabWatch',
      [intro(T('Product 2 · Reports', '상품 2 · 리포트', '商品2 · レポート'),
             T('Analysis Reports', '분석 리포트', '分析レポート'),
             T('Satellite records checked against company filings, broker estimates and news. Download the samples in English, Korean or Japanese.',
               '위성 기록을 기업 공시·증권사 추정·언론 보도와 맞대어 봅니다. 샘플은 영어·한국어·일본어 PDF로 받아 보실 수 있습니다.',
               '衛星の記録を企業の開示・証券会社の推定・報道と突き合わせます。サンプルは英語・韓国語・日本語のPDFでご覧いただけます。')),
       'insights', 'cta']),
 'pricing': ('Pricing — FabWatch',
      [intro(T('Pricing', '요금제', '料金'),
             T('Plans for reports and data', '리포트와 데이터 요금제', 'レポートとデータの料金'),
             T('Launch offer through March 2027: join free and receive the full monthly report with named sites, the data file and change alerts by email.',
               '출시 기념으로 2027년 3월까지 무료입니다. 무료로 가입하면 실명 월간 리포트, 데이터 파일, 변화 알림을 이메일로 받습니다.',
               'リリース記念として2027年3月まで無料です。無料で登録すると、実名の月次レポート・データファイル・変化アラートをメールで受け取れます。')),
       'pricing', 'cta']),
 'about': ('About — FabWatch',
      [intro(T('About', '회사 소개', '会社概要'),
             T('Why satellites, and who we are', '왜 위성인가, 그리고 우리는 누구인가', 'なぜ衛星なのか、そして私たちについて'),
             T('The gap in today\'s semiconductor intelligence, where satellite data fills it, who uses it, and the team behind FabWatch.',
               '지금의 반도체 정보가 놓치는 부분, 위성이 그 빈틈을 채우는 곳, 활용하는 사람들, 그리고 FabWatch를 만드는 팀을 소개합니다.',
               '今の半導体情報が見落とす部分、衛星がその隙間を埋める場所、活用する人々、そしてFabWatchをつくるチームをご紹介します。')),
       'problem', 'where', 'compare', 'usecases', 'team', 'cta']),
}

# 현장 노트 (2026-12-24) — 팹 한 곳의 위성 전후 영상과 공개 자료 맥락. 새 현장은 BANNERS·여기·insights.html의 목록·sitemap.xml에 더한다.
PAGES['sites/micron-singapore'] = ('Micron Singapore site change, seen by satellite — FabWatch',
      [intro(T('Site note', '현장 노트', '拠点ノート'),
             T('Micron Singapore', '마이크론 싱가포르', 'マイクロン・シンガポール'),
             T('What changed on the ground at Micron\'s Woodlands complex between 2024 and November 2026, and how it lines up with public announcements.',
               '2024년부터 2026년 11월 사이 마이크론 우드랜즈 단지에서 땅 위에 무엇이 달라졌는지, 공개 발표와 어떻게 맞는지 정리했습니다.',
               '2024年から2026年11月までに、マイクロンのウッドランズ拠点で地上の何が変わったのか、公開発表とどう対応するのかをまとめました。')),
       'site-micron-singapore', 'cta'])

head, nav, modals, footer = part('head'), part('nav'), part('modals'), part('footer')

# 약관·처리방침·환불정책의 게시일과 시행일 (2026-12-24). 약관 12조·처리방침 11조에 따라 게시 후 7일 뒤에 시행한다.
# 푸시하는 날에 맞춰 이 두 줄만 고친다. modals.html의 __POSTED_*__ / __EFFECTIVE_*__ 자리에 들어간다.
LEGAL_POSTED, LEGAL_EFFECTIVE = (2026, 12, 28), (2027, 1, 4)
_MON = 'January February March April May June July August September October November December'.split()
for key, (y, mo, d) in (('POSTED', LEGAL_POSTED), ('EFFECTIVE', LEGAL_EFFECTIVE)):
    modals = (modals.replace(f'__{key}_EN__', f'{_MON[mo - 1]} {d}, {y}')
                    .replace(f'__{key}_KO__', f'{y}년 {mo}월 {d}일')
                    .replace(f'__{key}_JA__', f'{y}年{mo}月{d}日'))

def legal(key):
    """modals.html의 <!--LEGAL:key--> 구간을 독립 주소 페이지 본문으로 꺼낸다 (문구는 팝업과 한 벌)."""
    a, b = f'<!--LEGAL:{key}-->', f'<!--/LEGAL:{key}-->'
    return ('<section class="section"><div class="inner"><div class="legal-content legal-page">'
            + modals[modals.index(a) + len(a):modals.index(b)] + '</div></div></section>')

_LEGAL_DESC = T('Operated by ATS Inc. The same text opens from the footer of every page.',
                '운영: 주식회사 에이티에스(ATS). 모든 페이지 아래쪽 링크에서도 같은 내용을 볼 수 있습니다.',
                '運営：株式会社エイティーエス（ATS）。すべてのページ下部のリンクからも同じ内容をご覧いただけます。')
for slug, en, ko, ja in (('terms', 'Terms of Service', '이용약관', '利用規約'),
                         ('privacy', 'Privacy Policy', '개인정보처리방침', 'プライバシーポリシー'),
                         ('refund', 'Refund Policy', '환불정책', '返金ポリシー')):
    PAGES[slug] = (f'{en} — FabWatch',
                   [intro(T('Legal', '법적 고지', '法的情報'), T(en, ko, ja), _LEGAL_DESC), legal(slug)])
# 캐시 무효화: CSS·JS 내용이 바뀌면 주소 뒤 ?v= 값이 바뀌어 방문자 브라우저가 새 파일을 받는다
def ver(f): return hashlib.md5(open(f'{R}/assets/{f}', 'rb').read()).hexdigest()[:8]
head = head.replace('/assets/site.css"', f'/assets/site.css?v={ver("site.css")}"')
for slug, (title, blocks) in PAGES.items():
    path = f'/{slug}/' if slug else ''
    body = ''.join(b if b.lstrip().startswith('<') else part(b) for b in blocks)
    html = (head.replace('{TITLE}', title).replace('{PATH}', path) + '</head>\n<body>\n' + nav + body + modals + footer
            + f'<script src="/assets/auth.js?v={ver("auth.js")}"></script>\n<script src="/assets/site.js?v={ver("site.js")}"></script>\n</body>\n</html>\n')
    img, tag = BANNERS.get(slug, ('hero-arizona-2026-11.jpg', 'SENTINEL-2'))
    html = html.replace('__BANNER_IMG__', img).replace('__BANNER_TAG__', tag)
    d = f'{R}/{slug}' if slug else R; os.makedirs(d, exist_ok=True)
    open(f'{d}/index.html', 'w', encoding='utf-8', newline='\n').write(html)
    print(f'/{slug}', len(html) // 1024, 'KB')

# 404 페이지 (GitHub Pages는 루트의 404.html을 쓴다, 2026-12-08)
NF_LINKS = [('/', T('Home', '홈', 'ホーム')), ('/monitoring/', T('Dashboard demo', '대시보드 데모', 'ダッシュボードのデモ')),
            ('/reports/', T('Sample reports', '샘플 리포트', 'サンプルレポート')), ('/pricing/', T('Pricing', '요금제', '料金'))]
nf = (intro(T('404', '404', '404'), T('Page not found', '페이지를 찾을 수 없습니다', 'ページが見つかりません'),
            T('The address may have changed. Pick a destination below.', '주소가 바뀌었거나 없는 페이지입니다. 아래에서 이동하세요.', 'アドレスが変わったか、存在しないページです。下から移動してください。'))
      + '<section class="section"><div class="inner" style="display:flex;gap:12px;flex-wrap:wrap;">'
      + ''.join(f'<a class="btn {"btn-primary" if i == 0 else "btn-outline"}" href="{h}">{t}</a>' for i, (h, t) in enumerate(NF_LINKS))
      + '</div></section>')
html = (head.replace('{TITLE}', 'Page not found — FabWatch').replace('{PATH}', '') + '<meta name="robots" content="noindex">\n</head>\n<body>\n' + nav + nf + modals + footer
        + f'<script src="/assets/auth.js?v={ver("auth.js")}"></script>\n<script src="/assets/site.js?v={ver("site.js")}"></script>\n</body>\n</html>\n')
html = html.replace('__BANNER_IMG__', 'hero-arizona-2026-11.jpg').replace('__BANNER_TAG__', 'PHOENIX, US · SENTINEL-2')
open(f'{R}/404.html', 'w', encoding='utf-8', newline='\n').write(html)
print('/404.html')
