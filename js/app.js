/* ==========================================================================
   app.js — Routing, State (localStorage), Search, Problems, Quiz, Flashcards
   ========================================================================== */
(function () {
  'use strict';

  const FM = window.FM;
  const STORAGE_KEY = 'fm_study_state_v1';

  const ROUTE_TITLES = {
    dashboard: 'Tổng quan & Lộ trình ôn thi',
    ch1: 'Chuyên đề 01: Mở đầu & Tính chất',
    ch2: 'Chuyên đề 02: Tĩnh học chất lỏng',
    ch3: 'Chuyên đề 03: Động học & PT Liên tục',
    ch4: 'Chuyên đề 04: Bernoulli, Năng lượng & Enthalpy',
    ch5: 'Chuyên đề 05: N–S, Reynolds & Saint-Venant FDM',
    theory: 'Đề cương Lý thuyết & Chứng minh thi',
    problems: 'Bài tập tự luận (31 bài • 4 mức độ)',
    labs: 'Phòng thí nghiệm ảo (7 mô phỏng)',
    quiz: 'Trắc nghiệm & Thi thử (56 câu)',
    flashcards: 'Flashcards công thức (36 thẻ)',
    cheatsheet: 'Sổ tay công thức 1 trang'
  };

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        theme: s.theme === 'dark' ? 'dark' : 'light',
        checks: s.checks || {},
        solved: s.solved || {},
        theoryDone: s.theoryDone || {},
        fcKnown: s.fcKnown || {},
        bestQuiz: typeof s.bestQuiz === 'number' ? s.bestQuiz : null
      };
    } catch (e) {
      return { theme: 'light', checks: {}, solved: {}, theoryDone: {}, fcKnown: {}, bestQuiz: null };
    }
  }

  const state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // DOM refs
  const mainEl = document.getElementById('mainContent');
  const titleEl = document.getElementById('topbarTitle');
  const sidebarEl = document.getElementById('sidebar');
  const overlayEl = document.getElementById('sidebarOverlay');
  const toastEl = document.getElementById('toast');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  let currentRoute = '';
  let toastTimer = 0;
  let quizTimerId = 0;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.dispatchEvent(new CustomEvent('fm:theme', { detail: state.theme }));
  }

  function openSidebar() {
    sidebarEl.classList.add('open');
    overlayEl.classList.add('open');
  }
  function closeSidebar() {
    sidebarEl.classList.remove('open');
    overlayEl.classList.remove('open');
  }

  function stripVN(s) {
    return String(s).toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  /* ---------------- Progress Sync ---------------- */
  function updateProgressUI() {
    const chIds = Object.keys(FM.CHECKLISTS);
    let total = 0, done = 0;
    chIds.forEach(function (ch) {
      const items = FM.CHECKLISTS[ch];
      let cDone = 0;
      items.forEach(function (_, idx) {
        total++;
        if (state.checks[ch + '_' + idx]) { done++; cDone++; }
      });
      const dot = document.querySelector('[data-done-dot="' + ch + '"]');
      if (dot) {
        dot.className = 'nav-dot' + (cDone === items.length && cDone > 0 ? ' done' : cDone > 0 ? ' partial' : '');
      }
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    const bar = document.getElementById('sidebarBar');
    const lbl = document.getElementById('sidebarPct');
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = pct + '%';

    const sp = document.getElementById('statPct');
    const sc = document.getElementById('statChecks');
    const ss = document.getElementById('statSolved');
    const sq = document.getElementById('statQuiz');
    const sf = document.getElementById('statFc');
    if (sp) sp.textContent = pct + '%';
    if (sc) sc.textContent = done + '/' + total;
    if (ss) {
      const sCount = Object.keys(state.solved).filter(function (k) { return state.solved[k]; }).length;
      ss.textContent = sCount + '/' + FM.PROBLEMS.length;
    }
    if (sq) sq.textContent = state.bestQuiz !== null ? state.bestQuiz + '%' : '—';
    if (sf) {
      const kCount = Object.keys(state.fcKnown).filter(function (k) { return state.fcKnown[k]; }).length;
      sf.textContent = kCount + '/' + FM.FLASHCARDS.length;
    }
  }

  /* ---------------- Unit Converter (Ch.1) ---------------- */
  function bindConverter() {
    const catEl = document.getElementById('convCat');
    if (!catEl) return;
    const valEl = document.getElementById('convVal');
    const fromEl = document.getElementById('convFrom');
    const toEl = document.getElementById('convTo');
    const outEl = document.getElementById('convOut');

    const UNITS = {
      pressure: [
        { k: 'Pa', f: 1, name: 'Pa (N/m²)' },
        { k: 'kPa', f: 1000, name: 'kPa' },
        { k: 'bar', f: 100000, name: 'bar' },
        { k: 'atm', f: 101325, name: 'atm (chuẩn)' },
        { k: 'mmHg', f: 133.322, name: 'mmHg (torr)' },
        { k: 'mH2O', f: 9810, name: 'm H₂O' }
      ],
      area: [
        { k: 'm²', f: 1, name: 'm²' },
        { k: 'dm²', f: 0.01, name: 'dm²' },
        { k: 'cm²', f: 0.0001, name: 'cm²' },
        { k: 'mm²', f: 0.000001, name: 'mm²' }
      ],
      volume: [
        { k: 'm³', f: 1, name: 'm³' },
        { k: 'lít', f: 0.001, name: 'lít (dm³)' },
        { k: 'cm³', f: 0.000001, name: 'cm³ (mL)' }
      ],
      flow: [
        { k: 'm³/s', f: 1, name: 'm³/s' },
        { k: 'lít/s', f: 0.001, name: 'lít/s' },
        { k: 'lít/phút', f: 0.001 / 60, name: 'lít/phút' },
        { k: 'm³/h', f: 1 / 3600, name: 'm³/h' }
      ]
    };

    function populate() {
      const list = UNITS[catEl.value];
      const opts = list.map(function (u, i) { return '<option value="' + i + '">' + u.name + '</option>'; }).join('');
      fromEl.innerHTML = opts;
      toEl.innerHTML = opts;
      if (catEl.value === 'pressure') { fromEl.value = '3'; toEl.value = '0'; valEl.value = '1'; }
      else if (catEl.value === 'area') { fromEl.value = '2'; toEl.value = '0'; valEl.value = '200'; }
      else if (catEl.value === 'volume') { fromEl.value = '1'; toEl.value = '0'; valEl.value = '3'; }
      else { fromEl.value = '0'; toEl.value = '1'; valEl.value = '0.05'; }
      calc();
    }

    function calc() {
      const list = UNITS[catEl.value];
      const v = parseFloat(valEl.value);
      const u1 = list[parseInt(fromEl.value, 10)];
      const u2 = list[parseInt(toEl.value, 10)];
      if (!isFinite(v)) { outEl.textContent = '—'; return; }
      const res = v * u1.f / u2.f;
      const str = (Math.abs(res) > 0 && (Math.abs(res) < 1e-4 || Math.abs(res) >= 1e7))
        ? res.toExponential(4)
        : Number(res.toPrecision(7)).toString();
      outEl.textContent = str.replace('.', ',') + ' ' + u2.k;
    }

    catEl.addEventListener('change', populate);
    valEl.addEventListener('input', calc);
    fromEl.addEventListener('change', calc);
    toEl.addEventListener('change', calc);
    populate();
  }

  /* ---------------- N-S Equation Explorer & Lamb Switches (Ch.5) ---------------- */
  function bindCh5Interactive() {
    const exp = document.getElementById('nsExplorer');
    if (exp) {
      const detail = document.getElementById('nsDetail');
      const INFO = {
        local: '<strong>Lực quán tính cục bộ:</strong> Đặc trưng cho chuyển động <em>không ổn định</em> (vận tốc đổi theo thời gian tại 1 điểm cố định). Triệt tiêu bằng 0 khi dòng ổn định! (Trong slide p.7: xuất hiện khi đổi biên độ, đổi phương — như sóng trọng lực nước sâu — hoặc đổi cả hai như dòng rối.)',
        conv: '<strong>Lực quán tính đối lưu (phi tuyến!):</strong> Đặc trưng cho chuyển động <em>không đều</em> (vận tốc đổi theo vị trí không gian). Chính tích $u\\frac{\\partial w}{\\partial x}$ làm hệ Navier–Stokes trở nên <strong>phi tuyến</strong> và rất khó giải tích phân!',
        press: '<strong>Lực do gradient áp suất:</strong> Chất lỏng bị đẩy từ nơi áp suất cao sang nơi áp suất thấp (do đó có dấu trừ). Đây là lực mặt phân bố trên hai mặt đối diện $dx\\,dy$.',
        grav: '<strong>Trọng lực (lực khối):</strong> Theo trục $Oz$ hướng lên trên, $G_z = -\\rho g\\,dx\\,dy\\,dz$ (với $\\rho = \\text{const}$, $-\\frac{\\partial(\\rho g z)}{\\partial z} = -\\rho g$). Trên trục $Ox, Oy$ nằm ngang thì thành phần này bằng 0.',
        visc: '<strong>Lực ma sát nhớt động lực (cấp 2!):</strong> Sinh ra do độ nhớt $\\mu$ và trao đổi động lượng phân tử (ứng suất pháp $\\sigma_{ii}$ và tiếp $\\tau_{ij}$). Bỏ qua khi xét chất lỏng lý tưởng ($\\mu = 0$ → thu được <em>phương trình Euler</em>!).'
      };
      exp.querySelectorAll('.eq-term').forEach(function (btn) {
        btn.addEventListener('click', function () {
          exp.querySelectorAll('.eq-term').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          const k = btn.getAttribute('data-term');
          detail.innerHTML = FM.renderMath(INFO[k] || '');
        });
      });
    }

    const sw = document.getElementById('lambSwitches');
    if (sw) {
      const res = document.getElementById('lambResult');
      function updateLamb() {
        const s = sw.querySelector('[data-lamb="steady"]').checked;
        const r = sw.querySelector('[data-lamb="irrot"]').checked;
        const i = sw.querySelector('[data-lamb="inviscid"]').checked;
        sw.querySelectorAll('.switch-pill').forEach(function (lbl) {
          lbl.classList.toggle('on', lbl.querySelector('input').checked);
        });
        document.getElementById('lt-steady').classList.toggle('crossed', s);
        document.getElementById('lt-irrot').classList.toggle('crossed', r);
        document.getElementById('lt-inviscid').classList.toggle('crossed', i);

        if (s && r && i) {
          res.innerHTML = FM.renderMath('🎉 <strong>Cả 3 số hạng vế phải đều bằng 0!</strong> Ta thu được $\\operatorname{grad}\\!\\left(\\rho\\frac{V^2}{2} + p + \\rho g z\\right) = \\mathbf{0} \\implies \\mathbf{p + \\frac{1}{2}\\rho V^2 + \\rho g z = \\text{const}}$ trên <strong>toàn bộ</strong> miền dòng chảy — chính là <strong>Định lý Bernoulli</strong>!');
        } else if (i && !s && !r) {
          res.innerHTML = 'Bỏ qua độ nhớt ($\\mu = 0$) → thu được <strong>phương trình Euler</strong> cho chất lỏng lý tưởng không ổn định, có xoáy.';
          res.innerHTML = FM.renderMath(res.innerHTML);
        } else if (s && i && !r) {
          res.innerHTML = FM.renderMath('Khi ổn định + lý tưởng (còn xoáy): chiếu lên phương đường dòng $\\mathbf{V}$ thì $[(\\operatorname{curl}\\mathbf{V})\\times\\mathbf{V}]\\cdot\\mathbf{V} = 0$, nên Bernoulli vẫn đúng <strong>dọc theo từng đường dòng</strong> (hằng số khác nhau giữa các đường dòng)!');
        } else {
          res.innerHTML = 'Đã bật ' + ((s ? 1 : 0) + (r ? 1 : 0) + (i ? 1 : 0)) + '/3 giả thiết. Hãy bật đủ cả 3 để rút ra phương trình Bernoulli toàn miền!';
        }
      }
      sw.addEventListener('change', updateLamb);
    }
  }

  /* ---------------- Theory & Proofs Page ---------------- */
  let theoryFilter = 'all';
  const theoryOpen = {};

  function renderTheoryPage() {
    const list = FM.THEORY_QUESTIONS || [];
    const cats = [
      { id: 'all', l: 'Tất cả (' + list.length + ')' },
      { id: 'ch5', l: 'Ch.5 N–S & FDM (' + list.filter(function (x) { return x.chapter === 'ch5'; }).length + ')' },
      { id: 'ch2', l: 'Ch.2 Tĩnh học (' + list.filter(function (x) { return x.chapter === 'ch2'; }).length + ')' },
      { id: 'ch3', l: 'Ch.3 Động học (' + list.filter(function (x) { return x.chapter === 'ch3'; }).length + ')' },
      { id: 'ch4', l: 'Ch.4 Bernoulli (' + list.filter(function (x) { return x.chapter === 'ch4'; }).length + ')' }
    ];
    const filtered = list.filter(function (q) { return theoryFilter === 'all' || q.chapter === theoryFilter; });
    const doneCnt = list.filter(function (q) { return state.theoryDone[q.id]; }).length;

    const cards = filtered.map(function (q) {
      const open = !!theoryOpen[q.id];
      const done = !!state.theoryDone[q.id];
      const svgHtml = (open && q.useSvg && FM.svg && FM.svg[q.useSvg]) ? FM.svg[q.useSvg]() : '';
      const rubricHtml = '<div class="rubric-box"><div class="rubric-title">✓ Thang ý bắt buộc để ăn trọn điểm (' + q.rubric.length + ' ý)</div>' +
        q.rubric.map(function (r) {
          return '<label class="rubric-item"><input type="checkbox"><span>' + r + '</span></label>';
        }).join('') + '</div>';
      return '<article class="problem-card' + (done ? ' is-solved' : '') + '" id="' + q.id + '">' +
        '<div class="problem-head">' +
          '<div>' +
            '<div class="eyebrow-row" style="margin-bottom:4px">' +
              '<span class="badge indigo">' + q.priority + '</span>' +
              '<span class="badge muted">' + q.chLabel + '</span>' +
              (done ? '<span class="badge green">✓ Đã ôn kỹ</span>' : '') +
            '</div>' +
            '<div class="problem-title">' + q.num + '. ' + q.title + '</div>' +
          '</div>' +
          '<a class="btn btn-sm" href="' + q.refHref + '">📖 Xem bài giảng</a>' +
        '</div>' +
        '<p style="color:var(--ink)"><strong>Đề bài:</strong> ' + q.prompt + '</p>' +
        rubricHtml +
        '<div class="btn-row" style="margin-top:12px">' +
          '<button class="btn btn-sm btn-primary" data-topen="' + q.id + '">' + (open ? 'Thu gọn đáp án chuẩn' : '▼ Xem đáp án chuẩn thi') + '</button>' +
          '<button class="btn btn-sm ' + (done ? 'btn-teal' : '') + '" data-tdone="' + q.id + '">' + (done ? '✓ Đã thuộc' : 'Đánh dấu đã ôn kỹ') + '</button>' +
        '</div>' +
        (open ? '<div class="sol-step" style="margin-top:12px;border-left-color:var(--indigo)"><div class="sol-step-title" style="color:var(--indigo)">Bài giải lý thuyết chuẩn (mẫu trình bày)</div>' + svgHtml + q.answer + '</div>' : '') +
      '</article>';
    }).join('');

    const html =
      '<div class="page-head">' +
        '<div class="eyebrow-row"><span class="badge indigo">' + list.length + ' câu tự luận lý thuyết tủ</span><span class="badge green">Đã ôn kỹ: ' + doneCnt + '/' + list.length + '</span></div>' +
        '<h1>Đề cương Lý thuyết &amp; Chứng minh tự luận</h1>' +
        '<p class="lead">Tập trung vào các câu hỏi thiết lập phương trình và chứng minh rất hay ra trong đề thi cuối kỳ — nổi bật là <strong>lập Navier–Stokes 3D</strong>, <strong>rời rạc Saint-Venant bằng sai phân hữu hạn (FDM)</strong>, <strong>Reynolds (RANS)</strong> và <strong>tấm phẳng / Bernoulli / Taylor</strong>. Hãy tự nháp theo thang ý trước khi mở đáp án!</p>' +
      '</div>' +
      '<div class="filter-bar">' +
        cats.map(function (c) {
          return '<button class="filter-pill' + (theoryFilter === c.id ? ' active' : '') + '" data-tfilter="' + c.id + '">' + c.l + '</button>';
        }).join('') +
      '</div>' +
      cards;

    mainEl.innerHTML = FM.renderMath(html);
    mainEl.querySelectorAll('[data-tfilter]').forEach(function (b) {
      b.addEventListener('click', function () { theoryFilter = b.getAttribute('data-tfilter'); renderTheoryPage(); });
    });
    mainEl.querySelectorAll('[data-topen]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-topen');
        const y = window.scrollY;
        theoryOpen[id] = !theoryOpen[id];
        renderTheoryPage();
        window.scrollTo(0, y);
      });
    });
    mainEl.querySelectorAll('[data-tdone]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-tdone');
        const y = window.scrollY;
        state.theoryDone[id] = !state.theoryDone[id];
        saveState();
        renderTheoryPage();
        window.scrollTo(0, y);
      });
    });
  }

  /* ---------------- Problems Page (4 Bloom levels + 5x4 Matrix) ---------------- */
  const LEVEL_META = {
    nb: { label: 'Nhận biết', cls: 'lv-nb' },
    th: { label: 'Thông hiểu', cls: 'lv-th' },
    vd: { label: 'Vận dụng', cls: 'lv-vd' },
    vdc: { label: 'Vận dụng cao', cls: 'lv-vdc' }
  };
  let probFilter = 'all';
  let probLevel = 'all';
  const probReveal = {};
  const probHint = {};

  function renderProblemsPage() {
    const allP = FM.PROBLEMS;
    const chRows = [
      { id: 'ch1', name: 'Ch.1 Mở đầu & Tính chất' },
      { id: 'ch2', name: 'Ch.2 Tĩnh học (gồm 3 bài đề mẫu)' },
      { id: 'ch3', name: 'Ch.3 Động học & PT Liên tục' },
      { id: 'ch4', name: 'Ch.4 Bernoulli & Enthalpy' },
      { id: 'ch5', name: 'Ch.5 N–S, Reynolds & FDM' }
    ];
    const lvIds = ['nb', 'th', 'vd', 'vdc'];
    const matrixHtml = '<div class="table-wrap"><table class="matrix-table"><thead><tr>' +
      '<th>Ma trận bài tập (bấm ô để lọc)</th>' +
      '<th><span class="badge lv-nb">Nhận biết</span></th>' +
      '<th><span class="badge lv-th">Thông hiểu</span></th>' +
      '<th><span class="badge lv-vd">Vận dụng</span></th>' +
      '<th><span class="badge lv-vdc">Vận dụng cao</span></th>' +
      '<th>Tổng</th>' +
      '</tr></thead><tbody>' +
      chRows.map(function (r) {
        const rowP = allP.filter(function (p) { return p.category === r.id; });
        return '<tr><td>' + r.name + '</td>' +
          lvIds.map(function (lv) {
            const sub = rowP.filter(function (p) { return p.level === lv; });
            const dn = sub.filter(function (p) { return state.solved[p.id]; }).length;
            const act = (probFilter === r.id && probLevel === lv) ? ' active' : '';
            return '<td><button type="button" class="matrix-btn' + act + '" data-mx-ch="' + r.id + '" data-mx-lv="' + lv + '">' + dn + '/' + sub.length + ' bài</button></td>';
          }).join('') +
          '<td><strong>' + rowP.length + '</strong></td></tr>';
      }).join('') +
      '</tbody></table></div>';

    const cntCh = function (id) { return allP.filter(function (p) { return p.category === id; }).length; };
    const cats = [
      { id: 'all', label: 'Tất cả (' + allP.length + ')' },
      { id: 'exam', label: '★ Đề mẫu gốc (3)' },
      { id: 'ch1', label: 'Ch.1 (' + cntCh('ch1') + ')' },
      { id: 'ch2', label: 'Ch.2 (' + cntCh('ch2') + ')' },
      { id: 'ch3', label: 'Ch.3 (' + cntCh('ch3') + ')' },
      { id: 'ch4', label: 'Ch.4 (' + cntCh('ch4') + ')' },
      { id: 'ch5', label: 'Ch.5 (' + cntCh('ch5') + ')' }
    ];
    const levels = [
      { id: 'all', label: 'Mọi mức độ' },
      { id: 'nb', label: 'Nhận biết (' + allP.filter(function (p) { return p.level === 'nb'; }).length + ')' },
      { id: 'th', label: 'Thông hiểu (' + allP.filter(function (p) { return p.level === 'th'; }).length + ')' },
      { id: 'vd', label: 'Vận dụng (' + allP.filter(function (p) { return p.level === 'vd'; }).length + ')' },
      { id: 'vdc', label: 'Vận dụng cao (' + allP.filter(function (p) { return p.level === 'vdc'; }).length + ')' }
    ];
    const filtered = allP.filter(function (p) {
      const okCat = probFilter === 'all' || (probFilter === 'exam' ? p.isExam : p.category === probFilter);
      const okLv = probLevel === 'all' || p.level === probLevel;
      return okCat && okLv;
    });

    const cards = filtered.length ? filtered.map(function (p) {
      const rev = probReveal[p.id] || 0;
      const showHint = !!probHint[p.id];
      const isSolved = !!state.solved[p.id];
      const lm = LEVEL_META[p.level] || LEVEL_META.vd;
      const figHtml = p.figure
        ? '<figure class="problem-fig"><img src="' + p.figure.src + '" alt="' + p.figure.caption + '"><figcaption>' + p.figure.caption + '</figcaption></figure>'
        : '';
      const checksHtml = (p.checks && p.checks.length)
        ? '<div class="checker-box"><div class="checker-title">✓ Tự kiểm tra đáp số (nhập dấu phẩy hoặc dấu chấm đều được)</div>' +
          p.checks.map(function (c, idx) {
            return '<div class="checker-row">' +
              '<span class="checker-label">' + c.label + ':</span>' +
              '<input class="checker-input" type="text" inputmode="decimal" placeholder="Nhập số..." data-chk-p="' + p.id + '" data-chk-i="' + idx + '">' +
              '<span style="font-size:0.79rem;color:var(--ink-3)">' + c.unit + '</span>' +
              '<span class="checker-msg" data-chk-msg="' + p.id + '_' + idx + '"></span>' +
              '</div>';
          }).join('') +
          '<button class="btn btn-sm btn-soft" style="margin-top:6px" data-check-btn="' + p.id + '">Kiểm tra đáp số</button>' +
          '</div>'
        : '';
      const hintHtml = showHint
        ? '<div class="hint-box"><strong>💡 Gợi ý hướng làm:</strong><br>' + p.hint + '</div>'
        : '';
      let stepsHtml = '';
      if (rev > 0) {
        stepsHtml = '<div class="sol-steps">' +
          p.steps.slice(0, rev).map(function (st) {
            return '<div class="sol-step"><div class="sol-step-title">' + st.title + '</div>' + st.body + '</div>';
          }).join('') +
          (rev >= p.steps.length && p.trap
            ? '<div class="callout trap" style="margin-top:10px"><div class="callout-title">⚠ Bẫy hay mất điểm</div><p>' + p.trap + '</p></div>'
            : '') +
          '</div>';
      }

      return '<article class="problem-card' + (p.isExam ? ' exam-sample' : '') + (isSolved ? ' is-solved' : '') + '" id="' + p.id + '">' +
        '<div class="problem-head">' +
          '<div>' +
            '<div class="eyebrow-row" style="margin-bottom:4px">' +
              '<span class="badge ' + lm.cls + '">' + lm.label + '</span>' +
              '<span class="badge ' + (p.isExam ? 'amber' : 'muted') + '">' + p.points + '</span>' +
              '<span class="badge muted">' + p.catLabel + '</span>' +
              (isSolved ? '<span class="badge green">✓ Đã làm</span>' : '') +
            '</div>' +
            '<div class="problem-title">' + p.num + '. ' + p.title + '</div>' +
          '</div>' +
          (p.labHref ? '<a class="btn btn-sm" href="' + p.labHref + '">◈ Mở mô phỏng</a>' : '') +
        '</div>' +
        '<div class="problem-stmt">' + p.statement + '</div>' +
        figHtml +
        checksHtml +
        '<div class="btn-row" style="margin-top:10px">' +
          '<button class="btn btn-sm" data-hint-btn="' + p.id + '">' + (showHint ? 'Ẩn gợi ý' : '💡 Gợi ý') + '</button>' +
          (rev < p.steps.length
            ? '<button class="btn btn-sm btn-primary" data-step-btn="' + p.id + '">Hiện bước ' + (rev + 1) + '/' + p.steps.length + '</button>'
            : '') +
          (rev < p.steps.length
            ? '<button class="btn btn-sm btn-teal" data-all-btn="' + p.id + '">Hiện toàn bộ lời giải</button>'
            : '<button class="btn btn-sm" data-hide-btn="' + p.id + '">Thu gọn lời giải</button>') +
          '<button class="btn btn-sm" style="margin-left:auto" data-solve-btn="' + p.id + '">' + (isSolved ? '✓ Bỏ đánh dấu' : '☐ Đánh dấu đã làm') + '</button>' +
        '</div>' +
        hintHtml +
        stepsHtml +
      '</article>';
    }).join('') : '<div class="card" style="text-align:center;padding:28px">Không có bài tập nào khớp bộ lọc. <button class="btn btn-sm btn-primary" id="btnResetProbFilter" style="margin-left:8px">Xem tất cả</button></div>';

    const solvedTotal = allP.filter(function (p) { return state.solved[p.id]; }).length;
    const html =
      '<div class="page-head">' +
        '<div class="eyebrow-row"><span class="badge primary">' + allP.length + ' bài tự luận • 4 mức độ</span><span class="badge amber">Dùng chung: g = 9,81 m/s² • ρₙ = 1000 kg/m³</span><span class="badge green">Đã làm: ' + solvedTotal + '/' + allP.length + '</span></div>' +
        '<h1>Ngân hàng Bài tập tự luận &amp; Đề mẫu</h1>' +
        '<p class="lead">Phân loại đầy đủ theo <strong>5 chuyên đề × 4 mức độ (Nhận biết → Thông hiểu → Vận dụng → Vận dụng cao)</strong>, bao gồm nguyên văn 3 bài đề thi mẫu Tĩnh học (6 điểm) và các bài tính tay sai phân hữu hạn Saint-Venant (Lax–Friedrichs, Preissmann, CFL).</p>' +
      '</div>' +
      matrixHtml +
      '<div class="filter-bar" style="margin-bottom:8px"><span class="filter-row-lbl">Chương:</span>' +
        cats.map(function (c) {
          return '<button class="filter-pill' + (probFilter === c.id ? ' active' : '') + '" data-pfilter="' + c.id + '">' + c.label + '</button>';
        }).join('') +
      '</div>' +
      '<div class="filter-bar"><span class="filter-row-lbl">Mức độ:</span>' +
        levels.map(function (l) {
          return '<button class="filter-pill' + (probLevel === l.id ? ' active' : '') + '" data-plevel="' + l.id + '">' + l.label + '</button>';
        }).join('') +
      '</div>' +
      cards;

    mainEl.innerHTML = FM.renderMath(html);

    mainEl.querySelectorAll('[data-mx-ch]').forEach(function (b) {
      b.addEventListener('click', function () {
        const ch = b.getAttribute('data-mx-ch');
        const lv = b.getAttribute('data-mx-lv');
        if (probFilter === ch && probLevel === lv) { probFilter = 'all'; probLevel = 'all'; }
        else { probFilter = ch; probLevel = lv; }
        renderProblemsPage();
      });
    });
    mainEl.querySelectorAll('[data-pfilter]').forEach(function (b) {
      b.addEventListener('click', function () {
        probFilter = b.getAttribute('data-pfilter');
        renderProblemsPage();
      });
    });
    mainEl.querySelectorAll('[data-plevel]').forEach(function (b) {
      b.addEventListener('click', function () {
        probLevel = b.getAttribute('data-plevel');
        renderProblemsPage();
      });
    });
    const rpf = document.getElementById('btnResetProbFilter');
    if (rpf) rpf.addEventListener('click', function () { probFilter = 'all'; probLevel = 'all'; renderProblemsPage(); });
    mainEl.querySelectorAll('[data-solve-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-solve-btn');
        state.solved[id] = !state.solved[id];
        saveState();
        updateProgressUI();
        reRenderProblem();
      });
    });
    mainEl.querySelectorAll('[data-hint-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-hint-btn');
        probHint[id] = !probHint[id];
        reRenderProblem(id);
      });
    });
    mainEl.querySelectorAll('[data-step-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-step-btn');
        const p = FM.PROBLEMS.find(function (x) { return x.id === id; });
        probReveal[id] = Math.min(p.steps.length, (probReveal[id] || 0) + 1);
        reRenderProblem(id);
      });
    });
    mainEl.querySelectorAll('[data-all-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-all-btn');
        const p = FM.PROBLEMS.find(function (x) { return x.id === id; });
        probReveal[id] = p.steps.length;
        reRenderProblem(id);
      });
    });
    mainEl.querySelectorAll('[data-hide-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-hide-btn');
        probReveal[id] = 0;
        reRenderProblem(id);
      });
    });
    mainEl.querySelectorAll('[data-check-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-check-btn');
        const p = FM.PROBLEMS.find(function (x) { return x.id === id; });
        let allOk = true;
        p.checks.forEach(function (c, idx) {
          const inp = mainEl.querySelector('[data-chk-p="' + id + '"][data-chk-i="' + idx + '"]');
          const msg = mainEl.querySelector('[data-chk-msg="' + id + '_' + idx + '"]');
          const rawVal = (inp.value || '').trim().replace(/\s+/g, '').replace(',', '.');
          const num = parseFloat(rawVal);
          if (!rawVal || !isFinite(num)) {
            msg.textContent = 'Chưa nhập số';
            msg.className = 'checker-msg bad';
            allOk = false;
          } else if (Math.abs(num - c.answer) <= c.tol) {
            msg.textContent = '✓ Chính xác!';
            msg.className = 'checker-msg ok';
          } else {
            msg.textContent = '✕ Chưa khớp (xem lại đơn vị/dấu)';
            msg.className = 'checker-msg bad';
            allOk = false;
          }
        });
        if (allOk) showToast('Xuất sắc! Bạn đã giải đúng tất cả các ý của ' + p.num + '!');
      });
    });
  }

  function reRenderProblem() {
    const y = window.scrollY;
    const saved = {};
    const msgs = {};
    mainEl.querySelectorAll('.checker-input').forEach(function (inp) {
      const k = inp.getAttribute('data-chk-p') + '_' + inp.getAttribute('data-chk-i');
      if (inp.value) saved[k] = inp.value;
    });
    mainEl.querySelectorAll('[data-chk-msg]').forEach(function (sp) {
      const k = sp.getAttribute('data-chk-msg');
      if (sp.textContent) msgs[k] = { text: sp.textContent, cls: sp.className };
    });
    renderProblemsPage();
    Object.keys(saved).forEach(function (k) {
      const parts = k.split('_');
      const inp = mainEl.querySelector('[data-chk-p="' + parts[0] + '"][data-chk-i="' + parts[1] + '"]');
      if (inp) inp.value = saved[k];
    });
    Object.keys(msgs).forEach(function (k) {
      const sp = mainEl.querySelector('[data-chk-msg="' + k + '"]');
      if (sp) { sp.textContent = msgs[k].text; sp.className = msgs[k].cls; }
    });
    window.scrollTo(0, y);
  }

  /* ---------------- Quiz Page ---------------- */
  let quizMode = 'practice'; // practice | exam
  let quizCat = 'all';
  let quizLevel = 'all';
  let quizList = [];
  let quizAnswers = {};
  let quizSubmitted = false;
  let quizSeconds = 20 * 60;

  function stopQuizTimer() {
    if (quizTimerId) { clearInterval(quizTimerId); quizTimerId = 0; }
  }

  function startQuiz(mode) {
    stopQuizTimer();
    quizMode = mode;
    quizAnswers = {};
    quizSubmitted = false;
    if (mode === 'exam') {
      const pool = FM.QUIZ.slice().sort(function () { return Math.random() - 0.5; });
      quizList = pool.slice(0, 20);
      quizSeconds = 20 * 60;
      quizTimerId = setInterval(function () {
        quizSeconds--;
        const tEl = document.getElementById('quizTimer');
        if (tEl) {
          tEl.textContent = formatClock(quizSeconds);
          tEl.classList.toggle('low', quizSeconds <= 120);
        }
        if (quizSeconds <= 0) {
          stopQuizTimer();
          quizSubmitted = true;
          renderQuizPage();
          showToast('Hết giờ làm bài thi thử!');
        }
      }, 1000);
    } else {
      quizList = FM.QUIZ.filter(function (q) {
        return (quizCat === 'all' || q.cat === quizCat) && (quizLevel === 'all' || q.level === quizLevel);
      });
    }
    renderQuizPage();
  }

  function formatClock(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function renderQuizPage() {
    if (!quizList.length && quizCat === 'all' && quizLevel === 'all') {
      quizList = FM.QUIZ.slice();
    }
    const letters = ['A', 'B', 'C', 'D'];
    const answeredCount = Object.keys(quizAnswers).length;
    let correctCount = 0;
    quizList.forEach(function (q, i) { if (quizAnswers[i] === q.ans) correctCount++; });

    const cntQ = function (id) { return FM.QUIZ.filter(function (q) { return q.cat === id; }).length; };
    const cats = [
      { id: 'all', l: 'Tất cả (' + FM.QUIZ.length + ')' },
      { id: 'ch1', l: 'Ch.1 (' + cntQ('ch1') + ')' },
      { id: 'ch2', l: 'Ch.2 (' + cntQ('ch2') + ')' },
      { id: 'ch3', l: 'Ch.3 (' + cntQ('ch3') + ')' },
      { id: 'ch4', l: 'Ch.4 (' + cntQ('ch4') + ')' },
      { id: 'ch5', l: 'Ch.5 (' + cntQ('ch5') + ')' }
    ];
    const qLevels = [
      { id: 'all', l: 'Mọi mức độ' },
      { id: 'nb', l: 'Nhận biết' },
      { id: 'th', l: 'Thông hiểu' },
      { id: 'vd', l: 'Vận dụng' },
      { id: 'vdc', l: 'Vận dụng cao' }
    ];

    const summaryHtml = (quizSubmitted || (quizMode === 'practice' && answeredCount === quizList.length && quizList.length > 0))
      ? '<div class="callout tip" style="margin-bottom:18px"><div class="callout-title">🏆 Kết quả: ' + correctCount + ' / ' + quizList.length + ' câu đúng (' + Math.round(correctCount / quizList.length * 100) + '%)</div><p>Xem lại giải thích chi tiết bên dưới ở những câu bạn chọn sai.</p></div>'
      : '';

    const itemsHtml = quizList.map(function (q, i) {
      const picked = quizAnswers[i];
      const showKey = (quizMode === 'practice' && picked !== undefined) || quizSubmitted;
      return '<div class="quiz-q">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">' +
          '<strong>Câu ' + (i + 1) + '</strong>' +
          '<div class="btn-row" style="gap:5px"><span class="badge ' + ((LEVEL_META[q.level] || LEVEL_META.th).cls) + '">' + ((LEVEL_META[q.level] || LEVEL_META.th).label) + '</span><span class="badge muted">' + q.catLabel + '</span></div>' +
        '</div>' +
        '<div style="color:var(--ink)">' + q.q + '</div>' +
        '<div class="quiz-opts">' +
          q.opts.map(function (opt, oi) {
            let cls = 'quiz-opt';
            if (showKey) {
              if (oi === q.ans) cls += ' correct';
              else if (oi === picked) cls += ' wrong';
            } else if (oi === picked) {
              cls += ' selected';
            }
            return '<button type="button" class="' + cls + '" data-qi="' + i + '" data-oi="' + oi + '"' + (showKey ? ' disabled' : '') + '>' +
              '<span class="quiz-letter">' + letters[oi] + '</span>' +
              '<span>' + opt + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        (showKey ? '<div class="quiz-explain"><strong>Giải thích:</strong> ' + q.exp + '</div>' : '') +
      '</div>';
    }).join('');

    const html =
      '<div class="page-head" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">' +
        '<div>' +
          '<div class="eyebrow-row"><span class="badge primary">Ngân hàng ' + FM.QUIZ.length + ' câu</span><span class="badge crimson">✕ Không gồm thành cong</span></div>' +
          '<h1>Trắc nghiệm &amp; Thi thử nhanh</h1>' +
          '<p class="lead" style="margin-bottom:0">Lọc theo <strong>chương &amp; 4 mức độ (NB–VDC)</strong>, hoặc bật <strong>Thi thử 20 phút</strong> (20 câu trộn ngẫu nhiên).</p>' +
        '</div>' +
        '<div class="btn-row">' +
          (quizMode === 'exam' && !quizSubmitted ? '<span class="timer-pill" id="quizTimer">' + formatClock(quizSeconds) + '</span>' : '') +
          '<button class="btn ' + (quizMode === 'practice' ? 'btn-primary' : '') + '" id="btnPractice">Luyện tập</button>' +
          '<button class="btn ' + (quizMode === 'exam' ? 'btn-teal' : '') + '" id="btnExam">⏱ Thi thử 20 phút</button>' +
        '</div>' +
      '</div>' +
      (quizMode === 'practice'
        ? '<div class="filter-bar" style="margin-bottom:8px"><span class="filter-row-lbl">Chương:</span>' + cats.map(function (c) {
            return '<button class="filter-pill' + (quizCat === c.id ? ' active' : '') + '" data-qcat="' + c.id + '">' + c.l + '</button>';
          }).join('') +
          '<button class="btn btn-sm" id="btnResetQuiz" style="margin-left:auto">Làm lại</button></div>' +
          '<div class="filter-bar"><span class="filter-row-lbl">Mức độ:</span>' + qLevels.map(function (l) {
            return '<button class="filter-pill' + (quizLevel === l.id ? ' active' : '') + '" data-qlv="' + l.id + '">' + l.l + '</button>';
          }).join('') + '</div>'
        : '') +
      summaryHtml +
      itemsHtml +
      (quizMode === 'exam' && !quizSubmitted
        ? '<div style="text-align:center;margin-top:20px"><button class="btn btn-primary" id="btnSubmitExam">Nộp bài (' + answeredCount + '/' + quizList.length + ' câu đã chọn)</button></div>'
        : '');

    mainEl.innerHTML = FM.renderMath(html);

    document.getElementById('btnPractice').addEventListener('click', function () { startQuiz('practice'); });
    document.getElementById('btnExam').addEventListener('click', function () { startQuiz('exam'); });
    const rst = document.getElementById('btnResetQuiz');
    if (rst) rst.addEventListener('click', function () { startQuiz('practice'); });

    mainEl.querySelectorAll('[data-qcat]').forEach(function (b) {
      b.addEventListener('click', function () {
        quizCat = b.getAttribute('data-qcat');
        startQuiz('practice');
      });
    });
    mainEl.querySelectorAll('[data-qlv]').forEach(function (b) {
      b.addEventListener('click', function () {
        quizLevel = b.getAttribute('data-qlv');
        startQuiz('practice');
      });
    });

    mainEl.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const qi = parseInt(btn.getAttribute('data-qi'), 10);
        const oi = parseInt(btn.getAttribute('data-oi'), 10);
        quizAnswers[qi] = oi;
        if (quizMode === 'practice' && Object.keys(quizAnswers).length === quizList.length) {
          let cc = 0;
          quizList.forEach(function (q, idx) { if (quizAnswers[idx] === q.ans) cc++; });
          const pct = Math.round(cc / quizList.length * 100);
          if (state.bestQuiz === null || pct > state.bestQuiz) { state.bestQuiz = pct; saveState(); }
        }
        const y = window.scrollY;
        renderQuizPage();
        window.scrollTo(0, y);
      });
    });

    const sub = document.getElementById('btnSubmitExam');
    if (sub) {
      sub.addEventListener('click', function () {
        stopQuizTimer();
        quizSubmitted = true;
        let cc = 0;
        quizList.forEach(function (q, idx) { if (quizAnswers[idx] === q.ans) cc++; });
        const pct = Math.round(cc / quizList.length * 100);
        if (state.bestQuiz === null || pct > state.bestQuiz) { state.bestQuiz = pct; saveState(); }
        renderQuizPage();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------------- Flashcards Page ---------------- */
  let fcIdx = 0;
  let fcFlipped = false;
  let fcOnlyUnknown = false;

  function getFcIndices() {
    const all = FM.FLASHCARDS.map(function (_, i) { return i; });
    if (!fcOnlyUnknown) return all;
    const unk = all.filter(function (i) { return !state.fcKnown[i]; });
    return unk.length ? unk : all;
  }

  function renderFlashcardsPage() {
    const deck = getFcIndices();
    if (fcIdx >= deck.length) fcIdx = 0;
    const realIdx = deck[fcIdx];
    const card = FM.FLASHCARDS[realIdx];
    const isKnown = !!state.fcKnown[realIdx];
    const knownCount = Object.keys(state.fcKnown).filter(function (k) { return state.fcKnown[k]; }).length;

    const html =
      '<div class="page-head">' +
        '<div class="eyebrow-row"><span class="badge primary">' + FM.FLASHCARDS.length + ' thẻ ghi nhớ nhanh</span><span class="badge green">Đã thuộc: ' + knownCount + '/' + FM.FLASHCARDS.length + '</span></div>' +
        '<h1>Flashcards công thức &amp; khái niệm dễ nhầm</h1>' +
        '<p class="lead">Bấm vào thẻ (hoặc nhấn phím <kbd>Space</kbd>) để lật xem đáp án. Dùng <kbd>←</kbd> <kbd>→</kbd> để chuyển thẻ.</p>' +
      '</div>' +
      '<div class="fc-wrap">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:0.86rem">' +
          '<strong>Thẻ ' + (fcIdx + 1) + ' / ' + deck.length + '</strong>' +
          '<label class="ctrl-check"><input type="checkbox" id="fcFilterUnk"' + (fcOnlyUnknown ? ' checked' : '') + '> Chỉ xem thẻ chưa thuộc</label>' +
        '</div>' +
        '<div class="fc-scene" id="fcScene">' +
          '<div class="fc-card' + (fcFlipped ? ' flipped' : '') + '" id="fcCard">' +
            '<div class="fc-face fc-front">' +
              '<span class="fc-side-lbl">Câu hỏi</span>' +
              '<span class="badge primary fc-cat-lbl">' + card.cat + '</span>' +
              '<div class="fc-front-text">' + card.q + '</div>' +
              '<span class="fc-hint">Bấm để lật xem đáp án ↻</span>' +
            '</div>' +
            '<div class="fc-face fc-back">' +
              '<span class="fc-side-lbl">Đáp án</span>' +
              '<span class="badge teal fc-cat-lbl">' + (isKnown ? '✓ Đã thuộc' : 'Đang ôn') + '</span>' +
              '<div class="fc-back-text">' + card.a + '</div>' +
              '<span class="fc-hint">Bấm để quay lại câu hỏi ↻</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="btn-row" style="justify-content:center;margin-top:16px">' +
          '<button class="btn" id="fcPrev">← Trước</button>' +
          '<button class="btn ' + (isKnown ? 'btn-teal' : 'btn-soft') + '" id="fcToggleKnown">' + (isKnown ? '✓ Đã thuộc (bỏ dấu)' : '✓ Đánh dấu đã thuộc') + '</button>' +
          '<button class="btn btn-primary" id="fcNext">Tiếp →</button>' +
        '</div>' +
      '</div>';

    mainEl.innerHTML = FM.renderMath(html);

    document.getElementById('fcScene').addEventListener('click', function () {
      fcFlipped = !fcFlipped;
      document.getElementById('fcCard').classList.toggle('flipped', fcFlipped);
    });
    document.getElementById('fcPrev').addEventListener('click', function () {
      fcIdx = (fcIdx - 1 + deck.length) % deck.length;
      fcFlipped = false;
      renderFlashcardsPage();
    });
    document.getElementById('fcNext').addEventListener('click', function () {
      fcIdx = (fcIdx + 1) % deck.length;
      fcFlipped = false;
      renderFlashcardsPage();
    });
    document.getElementById('fcToggleKnown').addEventListener('click', function () {
      state.fcKnown[realIdx] = !state.fcKnown[realIdx];
      saveState();
      updateProgressUI();
      if (state.fcKnown[realIdx]) {
        fcIdx = (fcIdx + 1) % deck.length;
        fcFlipped = false;
      }
      renderFlashcardsPage();
    });
    document.getElementById('fcFilterUnk').addEventListener('change', function (e) {
      fcOnlyUnknown = e.target.checked;
      fcIdx = 0;
      fcFlipped = false;
      renderFlashcardsPage();
    });
  }

  /* ---------------- Quick Search ---------------- */
  const SEARCH_INDEX = [
    { title: 'Áp suất thủy tĩnh & 3 loại áp suất', meta: 'Chuyên đề 02 • p = p₀ + ρgh', href: '#ch2-hydro', kw: 'ap suat du tuyet doi chan khong thuy tinh' },
    { title: 'Bình thông nhau & Áp kế chữ U', meta: 'Chuyên đề 02 • Mặt đẳng áp, Pascal', href: '#ch2-utube', kw: 'binh thong nhau ap ke chu u dau nuoc pit tong manometry' },
    { title: 'Áp lực lên tấm phẳng ngập nước', meta: 'Chuyên đề 02 • F = ρghCA, yD, Ixx', href: '#ch2-plane', kw: 'tam phang cua van tam ap luc momen quan tinh nghieng' },
    { title: 'Khí quyển tĩnh & Sai phân tiến / trung tâm', meta: 'Chuyên đề 02 • Tầng đối lưu, Taylor', href: '#ch2-atm', kw: 'khi quyen doi luu sai phan tien trung tam lui dao ham' },
    { title: 'Lực đẩy Archimedes (bổ trợ)', meta: 'Chuyên đề 02 • White §2.8', href: '#ch2-buoy', kw: 'archimedes noi luc day' },
    { title: 'Độ nhớt & Định luật Newton (μ vs ν)', meta: 'Chuyên đề 01 • Couette', href: '#ch1-visc', kw: 'do nhot newton dong luc dong hoc couette mu nu' },
    { title: 'Công cụ đổi đơn vị & Hằng số', meta: 'Chuyên đề 01 • Pa, atm, lít, cm²', href: '#ch1-conv', kw: 'doi don vi hang so kpa bar atm mmhg' },
    { title: 'Quỹ đạo, đường dòng, đường gân', meta: 'Chuyên đề 03 • Mục 4.1.1', href: '#ch3-411', kw: 'quy dao duong dong duong gan pathline streamline streakline' },
    { title: 'Phân loại dòng chảy', meta: 'Chuyên đề 03 • Mục 4.1.2', href: '#ch3-412', kw: 'phan loai on dinh deu tang roi reynolds' },
    { title: 'Vận tốc & Gia tốc (cục bộ, đối lưu)', meta: 'Chuyên đề 03 • Mục 4.1.4', href: '#ch3-414', kw: 'gia toc cuc bo doi luu dao ham vat chat euler lagrange' },
    { title: 'Hàm dòng ψ (Stream function)', meta: 'Chuyên đề 03 • Mục 4.1.5', href: '#ch3-415', kw: 'ham dong psi stream function luu luong don vi' },
    { title: 'Thế vận tốc φ & PT Laplace', meta: 'Chuyên đề 03 • Mục 4.1.6', href: '#ch3-416', kw: 'the van toc phi laplace cauchy riemann truc giao' },
    { title: 'Phương trình liên tục (3D & 5 TH đặc biệt)', meta: 'Chuyên đề 03 • Mục 4.2', href: '#ch3-42', kw: 'lien tuc bao toan khoi luong continuity' },
    { title: 'Độ xoáy, dòng không xoáy & Hoàn lưu', meta: 'Chuyên đề 03 • Mục 4.3', href: '#ch3-43', kw: 'do xoay khong xoay hoan luu vorticity circulation curl stokes tu do cuong buc' },
    { title: 'Định lý Bernoulli, Venturi, Pitot, Torricelli', meta: 'Chuyên đề 04 • Mục 4.4', href: '#ch4', kw: 'bernoulli venturi pitot torricelli egl hgl cot ap ton that' },
    { title: 'Enthalpy & Bảng chuyển đổi các loại Enthalpy (h, h₀, H, cột áp)', meta: 'Chuyên đề 04 • White §1.6 & §3.6 + Công cụ đổi', href: '#ch4-enthalpy', kw: 'enthalpy enthapy entanpi tinh ham toan phan noi nang cp cv gibbs doi don vi rothalpy cong day flow work' },
    { title: 'PT năng lượng vi phân: đổi û → h → h₀ → T → s & tiêu tán Φ', meta: 'Chuyên đề 05 • White §4.5', href: '#ch5-energy', kw: 'enthalpy enthapy nang luong vi phan tieu tan nhot dissipation entropy gibbs fourier' },
    { title: 'Câu LT 11: Phân biệt & chuyển đổi các loại Enthalpy', meta: 'Lý thuyết & Chứng minh', href: '#t11', kw: 'cau lt 11 enthalpy enthapy chung minh' },
    { title: 'Hệ phương trình Navier–Stokes 3D', meta: 'Chuyên đề 05 • Slide p.1–12', href: '#ch5-ns', kw: 'navier stokes vi phan cap 2 phi tuyen tensor ung suat' },
    { title: 'Suy ra Bernoulli từ Navier–Stokes (Lamb)', meta: 'Chuyên đề 05 • Slide p.13', href: '#ch5-lamb', kw: 'lamb vector grad curl bernoulli suy ra' },
    { title: 'Hệ phương trình Reynolds (RANS) & Ứng suất rối', meta: 'Chuyên đề 05 • Slide p.14–18', href: '#ch5-rans', kw: 'reynolds rans trung binh thoi gian ung suat roi dao dong' },
    { title: 'Hệ phương trình sóng nước nông 2D & 1D (Saint-Venant)', meta: 'Chuyên đề 05 • Slide p.20–27', href: '#ch5-swe', kw: 'song nuoc nong saint venant leibniz manning coriolis mua tham dong luc khuech tan dong hoc' },
    { title: 'Sai phân hữu hạn (FDM) cho Saint-Venant: FTCS, Lax–Friedrichs, Preissmann, CFL', meta: 'Chuyên đề 05 • Mục 5.4 + Lab 7', href: '#ch5-fdm', kw: 'sai phan huu han fdm ftcs lax friedrichs maccormack upwind preissmann cfl courant froude on dinh luoi so le arakawa' },
    { title: 'Đề cương 10 câu Lý thuyết & Chứng minh tự luận', meta: 'Luyện thi lý thuyết', href: '#theory', kw: 'ly thuyet chung minh lap navier stokes tu luan de cuong thang diem' },
    { title: 'Lab 7: Mô phỏng sóng lũ Saint-Venant 1D (FDM & CFL)', meta: 'Phòng thí nghiệm ảo', href: '#lab-svfdm', kw: 'lab 7 mo phong song lu cfl no fdm' },
    { title: 'Bài 5.4: Tính tay 1 bước Lax–Friedrichs Saint-Venant 1D', meta: 'Bài tập tự luận • Vận dụng', href: '#p5_vd2', kw: 'bai 5.4 lax friedrichs tinh tay sai phan saint venant' },
    { title: 'Bài 5.6: Sơ đồ ẩn 4 điểm Preissmann', meta: 'Bài tập tự luận • Vận dụng cao', href: '#p5_vdc2', kw: 'bai 5.6 preissmann an 4 diem theta' },
    { title: 'Bài 2.6: Cửa van phẳng bể kín có khí nén', meta: 'Bài tập tự luận • Vận dụng cao', href: '#p2_vdc1', kw: 'bai 2.6 be kin khi nen mat thoang tuong duong' },
    { title: 'Bài 2.7: Khí quyển 2 tầng & sai phân tiến bậc 2', meta: 'Bài tập tự luận • Vận dụng cao', href: '#p2_vdc2', kw: 'bai 2.7 2 tang binh luu sai phan bac 2' },
    { title: 'Mô hình toán thủy động lực ĐBSCL', meta: 'Chuyên đề 05 • Slide p.28–32', href: '#ch5-mekong', kw: 'mike sobek telemac hydrogis delta dbscl me kong' },
    { title: 'Bài 1 (Đề mẫu): Bình thông nhau nước – dầu – pít-tông', meta: 'Bài tập tự luận • 2,0 điểm', href: '#p1', kw: 'bai 1 de mau binh thong nhau 4.8 6 cm 8 cm 16 cm' },
    { title: 'Bài 2 (Đề mẫu): Cửa van phẳng AB nghiêng 30°', meta: 'Bài tập tự luận • 2,0 điểm', href: '#p2', kw: 'bai 2 de mau cua van tam phang 103005 58860' },
    { title: 'Bài 3 (Đề mẫu): Áp suất khí quyển & sai phân', meta: 'Bài tập tự luận • 2,0 điểm', href: '#p3', kw: 'bai 3 de mau khi quyen 2000 79475 sai phan' },
    { title: 'Sổ tay công thức 1 trang (In PDF)', meta: 'Tóm tắt nhanh', href: '#cheatsheet', kw: 'so tay cheat sheet in pdf bang cong thuc' }
  ];

  function openSearch() {
    searchModal.hidden = false;
    searchModal.setAttribute('aria-hidden', 'false');
    searchInput.value = '';
    renderSearch('');
    setTimeout(function () { searchInput.focus(); }, 20);
  }
  function closeSearch() {
    searchModal.hidden = true;
    searchModal.setAttribute('aria-hidden', 'true');
  }
  function renderSearch(q) {
    const nq = stripVN(q).trim();
    const hits = nq
      ? SEARCH_INDEX.filter(function (item) {
          return stripVN(item.title + ' ' + item.meta + ' ' + item.kw).indexOf(nq) !== -1;
        })
      : SEARCH_INDEX.slice(0, 8);
    if (!hits.length) {
      searchResults.innerHTML = '<div style="padding:18px;text-align:center;color:var(--ink-3);font-size:0.88rem">Không tìm thấy nội dung phù hợp.</div>';
      return;
    }
    searchResults.innerHTML = hits.map(function (h) {
      return '<a class="search-hit" href="' + h.href + '">' +
        '<span class="search-hit-title">' + h.title + '</span>' +
        '<span class="search-hit-meta">' + h.meta + '</span>' +
      '</a>';
    }).join('');
    searchResults.querySelectorAll('.search-hit').forEach(function (a) {
      a.addEventListener('click', function () { closeSearch(); });
    });
  }

  /* ---------------- Router ---------------- */
  function resolveHash(hash) {
    const h = (hash || '').replace(/^#/, '').trim();
    if (!h || ROUTE_TITLES[h]) return { route: h || 'dashboard', anchor: null };
    if (/^ch[1-5]-/.test(h)) return { route: h.slice(0, 3), anchor: h };
    if (/^lab-/.test(h)) return { route: 'labs', anchor: h };
    if (/^p[1-9](_[a-z0-9]+)*$/.test(h)) return { route: 'problems', anchor: h };
    if (/^t[0-9]+$/.test(h)) return { route: 'theory', anchor: h };
    return { route: 'dashboard', anchor: null };
  }

  function navigate(hash) {
    const res = resolveHash(hash);
    const route = res.route;
    const anchor = res.anchor;
    closeSidebar();

    if (route === currentRoute && anchor) {
      const target = document.getElementById(anchor);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    stopQuizTimer();
    FM.destroyLabs();
    currentRoute = route;
    titleEl.textContent = ROUTE_TITLES[route] || ROUTE_TITLES.dashboard;

    document.querySelectorAll('.nav-item').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === route);
    });

    if (route === 'problems') {
      if (anchor) { probFilter = 'all'; probLevel = 'all'; }
      renderProblemsPage();
    } else if (route === 'theory') {
      if (anchor) theoryFilter = 'all';
      renderTheoryPage();
    } else if (route === 'quiz') {
      renderQuizPage();
    } else if (route === 'flashcards') {
      renderFlashcardsPage();
    } else {
      const fn = FM.sections[route] || FM.sections.dashboard;
      mainEl.innerHTML = FM.renderMath(fn());
      FM.mountLabs(mainEl);
      bindConverter();
      bindCh5Interactive();
      bindChecklists();
    }

    updateProgressUI();

    if (anchor) {
      setTimeout(function () {
        const target = document.getElementById(anchor);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo(0, 0);
    }
  }

  function bindChecklists() {
    mainEl.querySelectorAll('[data-check]').forEach(function (cb) {
      const key = cb.getAttribute('data-check');
      cb.checked = !!state.checks[key];
      const wrap = mainEl.querySelector('[data-check-wrap="' + key + '"]');
      if (wrap) wrap.classList.toggle('checked', cb.checked);
      cb.addEventListener('change', function () {
        state.checks[key] = cb.checked;
        if (wrap) wrap.classList.toggle('checked', cb.checked);
        saveState();
        updateProgressUI();
      });
    });
  }

  /* ---------------- Global Events ---------------- */
  document.getElementById('menuBtn').addEventListener('click', openSidebar);
  document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
  overlayEl.addEventListener('click', closeSidebar);

  document.getElementById('themeBtn').addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
  });

  document.getElementById('searchTrigger').addEventListener('click', openSearch);
  document.getElementById('searchClose').addEventListener('click', closeSearch);
  searchModal.addEventListener('click', function (e) { if (e.target === searchModal) closeSearch(); });
  searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
      return;
    }
    if (e.key === 'Escape' && !searchModal.hidden) {
      closeSearch();
      return;
    }
    if (currentRoute === 'flashcards' && searchModal.hidden && document.activeElement.tagName !== 'INPUT') {
      if (e.code === 'Space') {
        e.preventDefault();
        const sc = document.getElementById('fcScene');
        if (sc) sc.click();
      } else if (e.key === 'ArrowRight') {
        const nx = document.getElementById('fcNext');
        if (nx) nx.click();
      } else if (e.key === 'ArrowLeft') {
        const pr = document.getElementById('fcPrev');
        if (pr) pr.click();
      }
    }
  });

  window.addEventListener('hashchange', function () { navigate(location.hash); });

  // Boot
  applyTheme();
  navigate(location.hash || '#dashboard');
})();
