/* ==========================================================================
   labs.js — Interactive Canvas/SVG Fluid Mechanics Simulations
   100% client-side, accurate physics, clean animation disposal on navigation.
   ========================================================================== */
(function (root) {
  'use strict';

  const activeCleanups = [];
  const G = 9.81;

  function fmt(n, d) {
    if (d === undefined) d = 2;
    if (!isFinite(n)) return '—';
    return Number(n).toFixed(d).replace('.', ',');
  }

  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  function palette() {
    if (isDark()) {
      return {
        bg: '#0d1826',
        panel: '#122234',
        grid: '#1e334b',
        ink: '#e8f1fa',
        muted: '#8ea6c2',
        water: '#2b82c9',
        waterFill: 'rgba(56, 152, 236, 0.42)',
        waterStroke: '#4fb0ff',
        oilFill: 'rgba(240, 179, 66, 0.72)',
        oilStroke: '#f4b942',
        wall: '#9db4cc',
        wallFill: '#243a54',
        primary: '#49aff0',
        teal: '#2ec4b6',
        amber: '#f39c42',
        crimson: '#f2636f',
        green: '#3dd68c',
        hatch: '#395370'
      };
    }
    return {
      bg: '#f8fbff',
      panel: '#ffffff',
      grid: '#dde7f2',
      ink: '#0e2036',
      muted: '#5b728d',
      water: '#0077b6',
      waterFill: '#cde7f9',
      waterStroke: '#0b6aa2',
      oilFill: '#f1d07a',
      oilStroke: '#b88214',
      wall: '#1e293b',
      wallFill: '#cbd5e1',
      primary: '#0066a4',
      teal: '#008275',
      amber: '#c26510',
      crimson: '#ba2532',
      green: '#18794e',
      hatch: '#64748b'
    };
  }

  function destroyLabs() {
    while (activeCleanups.length) {
      try { activeCleanups.pop()(); } catch (e) {}
    }
  }

  function setupCanvasDPR(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.aspectRatio = w + ' / ' + h;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  /* ------------------------------------------------------------------------
     LAB 1: BÌNH THÔNG NHAU (Bài 1 đề mẫu)
     ------------------------------------------------------------------------ */
  function mountUtube(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 1</span> Bình thông nhau (Nước – Dầu – Pít-tông)</div>' +
          '<div class="btn-row">' +
            '<button class="btn btn-sm btn-soft" data-preset="exam">Nạp số liệu Đề thi Bài 1</button>' +
            '<button class="btn btn-sm" data-preset="level">Cân bằng mực nước (câu c)</button>' +
          '</div>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<svg viewBox="0 0 460 320" data-svg aria-label="Mô phỏng bình thông nhau"></svg>' +
            '<div class="lab-caption" data-warn>Đường nét đứt đỏ: mức nước ban đầu H. Đường nét đứt xanh: mặt đẳng áp phân cách dầu – nước.</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            slider('s1', 'Tiết diện bình 1 (S₁)', 50, 350, 10, 200, 'cm²') +
            slider('s2', 'Tiết diện bình 2 (S₂)', 50, 250, 10, 100, 'cm²') +
            slider('vd', 'Thể tích dầu rót (Vd)', 0, 5, 0.25, 3, 'lít') +
            slider('rhod', 'Khối lượng riêng dầu (ρd)', 600, 950, 10, 800, 'kg/m³') +
            slider('H', 'Mực nước ban đầu (H)', 20, 55, 1, 40, 'cm') +
            '<label class="ctrl-check"><input type="checkbox" data-in="piston"> Đặt pít-tông lên bình 1</label>' +
            '<div data-piston-wrap style="display:none">' +
              slider('m', 'Khối lượng pít-tông + vật (m)', 0, 10, 0.1, 4.8, 'kg') +
            '</div>' +
            '<div class="readout-grid">' +
              readout('hd', 'Chiều cao cột dầu hd', '30,0 cm', 'amber') +
              readout('dh', 'Chênh mặt thoáng Δh', '6,0 cm', 'accent') +
              readout('x1', 'Bình 1 dâng (x₁)', '8,0 cm', 'teal') +
              readout('x2', 'Mặt p/cách hạ (x₂)', '16,0 cm', 'crimson') +
            '</div>' +
            '<div class="readout" style="margin-top:2px">' +
              '<div class="readout-k">Khối lượng m cần để 2 mực nước ngang nhau</div>' +
              '<div class="readout-v accent" data-out="mreq">4,80 kg</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const svg = el.querySelector('[data-svg]');
    const warn = el.querySelector('[data-warn]');
    const pWrap = el.querySelector('[data-piston-wrap]');
    const rhoN = 1000;

    function val(k) {
      const inp = el.querySelector('[data-in="' + k + '"]');
      return inp.type === 'checkbox' ? inp.checked : parseFloat(inp.value);
    }
    function setVal(k, v) {
      const inp = el.querySelector('[data-in="' + k + '"]');
      if (inp.type === 'checkbox') inp.checked = !!v;
      else inp.value = v;
    }
    function setOut(k, txt) { el.querySelector('[data-out="' + k + '"]').textContent = txt; }

    function update() {
      const S1 = val('s1') * 1e-4;
      const S2 = val('s2') * 1e-4;
      const Vd = val('vd') * 1e-3;
      const rhoD = val('rhod');
      const H = val('H') * 0.01;
      const hasPiston = val('piston');
      const m = hasPiston ? val('m') : 0;

      el.querySelector('[data-lbl="s1"]').textContent = fmt(val('s1'), 0) + ' cm²';
      el.querySelector('[data-lbl="s2"]').textContent = fmt(val('s2'), 0) + ' cm²';
      el.querySelector('[data-lbl="vd"]').textContent = fmt(val('vd'), 2) + ' lít';
      el.querySelector('[data-lbl="rhod"]').textContent = fmt(rhoD, 0) + ' kg/m³';
      el.querySelector('[data-lbl="H"]').textContent = fmt(val('H'), 0) + ' cm';
      el.querySelector('[data-lbl="m"]').textContent = fmt(val('m'), 1) + ' kg';
      pWrap.style.display = hasPiston ? 'block' : 'none';

      const hd = Vd / S2;
      // Pressure balance at oil-water interface:
      // m*g/S1 + rhoN*g*(x1 + x2) = rhoD*g*hd  (where x1 = rise in tube 1, x2 = drop of interface in tube 2)
      const hn_eff = (rhoD * hd - m / S1) / rhoN; // h_water1 - h_interface2
      let x1 = hn_eff * S2 / (S1 + S2);
      let x2 = hn_eff * S1 / (S1 + S2);

      let note = 'Đường nét đứt đỏ: mức nước ban đầu H. Đường nét đứt xanh: mặt đẳng áp.';
      let clamped = false;
      if (H - x2 < 0.02) {
        x2 = H - 0.02;
        x1 = x2 * S2 / S1;
        clamped = true;
        note = '⚠ Cột dầu quá nặng đẩy nước chạm gần ống đáy (H − x₂ ≤ 2 cm)!';
      }
      if (H + x1 < 0.02) {
        x1 = 0.02 - H;
        x2 = x1 * S1 / S2;
        clamped = true;
        note = '⚠ Pít-tông quá nặng ép nước sát đáy bình 1!';
      }

      const hW1 = H + x1;
      const hW2 = H - x2;
      const hTop2 = hW2 + hd;
      const dh = hTop2 - hW1;
      const mReq = rhoD * hd * S1;

      setOut('hd', fmt(hd * 100, 1) + ' cm');
      setOut('dh', (dh >= 0 ? '+' : '−') + fmt(Math.abs(dh) * 100, 1) + ' cm');
      setOut('x1', (x1 >= 0 ? '↑ ' : '↓ ') + fmt(Math.abs(x1) * 100, 1) + ' cm');
      setOut('x2', (x2 >= 0 ? '↓ ' : '↑ ') + fmt(Math.abs(x2) * 100, 1) + ' cm');
      setOut('mreq', fmt(mReq, 2) + ' kg (so với khối lượng dầu ' + fmt(rhoD * Vd, 2) + ' kg)');
      warn.textContent = note;
      warn.style.color = clamped ? 'var(--crimson)' : '';

      // Render SVG
      const c = palette();
      const baseY = 278;
      const maxH = Math.max(0.85, H + 0.35, hTop2 + 0.14, hW1 + 0.22);
      const scaleY = 230 / maxH; // px per meter
      const w1 = 56 + (val('s1') / 350) * 68;
      const w2 = 50 + (val('s2') / 250) * 58;
      const gap = 64;
      const cx = 225;
      const leftX1 = cx - gap / 2 - w1;
      const leftX2 = cx + gap / 2;
      const pipeH = 14;
      const topY = 28;

      const yH = baseY - H * scaleY;
      const yW1 = baseY - hW1 * scaleY;
      const yW2 = baseY - hW2 * scaleY;
      const yTop2 = baseY - hTop2 * scaleY;

      let out = '';
      out += '<rect x="0" y="0" width="460" height="320" fill="' + c.bg + '" rx="8"/>';
      // Ground
      out += '<line x1="40" y1="' + baseY + '" x2="420" y2="' + baseY + '" stroke="' + c.wall + '" stroke-width="2.5"/>';
      for (let gx = 48; gx < 416; gx += 12) {
        out += '<line x1="' + gx + '" y1="' + baseY + '" x2="' + (gx - 8) + '" y2="' + (baseY + 10) + '" stroke="' + c.hatch + '" stroke-width="1.5"/>';
      }
      // Water in tube 1, connecting pipe, tube 2
      out += '<rect x="' + leftX1 + '" y="' + yW1 + '" width="' + w1 + '" height="' + (baseY - yW1) + '" fill="' + c.waterFill + '"/>';
      out += '<rect x="' + (leftX1 + w1 - 1) + '" y="' + (baseY - pipeH) + '" width="' + (gap + 2) + '" height="' + pipeH + '" fill="' + c.waterFill + '"/>';
      out += '<rect x="' + leftX2 + '" y="' + yW2 + '" width="' + w2 + '" height="' + (baseY - yW2) + '" fill="' + c.waterFill + '"/>';
      // Oil in tube 2
      if (hd > 0.001) {
        out += '<rect x="' + leftX2 + '" y="' + yTop2 + '" width="' + w2 + '" height="' + (yW2 - yTop2) + '" fill="' + c.oilFill + '"/>';
        out += '<line x1="' + leftX2 + '" y1="' + yTop2 + '" x2="' + (leftX2 + w2) + '" y2="' + yTop2 + '" stroke="' + c.oilStroke + '" stroke-width="2"/>';
        if (yW2 - yTop2 > 22) {
          out += '<text x="' + (leftX2 + w2 / 2) + '" y="' + ((yW2 + yTop2) / 2 + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#5c3d00">dầu</text>';
        }
      }
      // Water surface lines
      out += '<line x1="' + leftX1 + '" y1="' + yW1 + '" x2="' + (leftX1 + w1) + '" y2="' + yW1 + '" stroke="' + c.waterStroke + '" stroke-width="2.2"/>';
      out += '<line x1="' + leftX2 + '" y1="' + yW2 + '" x2="' + (leftX2 + w2) + '" y2="' + yW2 + '" stroke="' + c.waterStroke + '" stroke-width="2.2"/>';
      // Water triangles
      if (!hasPiston) out += tri(leftX1 + w1 / 2, yW1, c.waterStroke);
      out += tri(leftX2 + w2 / 2, hd > 0.001 ? yTop2 : yW2, hd > 0.001 ? c.oilStroke : c.waterStroke);

      // Piston if enabled
      if (hasPiston) {
        const py = yW1 - 12;
        const mw = Math.min(w1 - 12, 26 + m * 4.5);
        out += '<rect x="' + (leftX1 + 2) + '" y="' + py + '" width="' + (w1 - 4) + '" height="12" fill="#64748b" stroke="' + c.wall + '" stroke-width="1.5"/>';
        out += '<rect x="' + (leftX1 + w1 / 2 - 4) + '" y="' + (py - 28) + '" width="8" height="28" fill="#94a3b8" stroke="' + c.wall + '" stroke-width="1.3"/>';
        out += '<rect x="' + (leftX1 + w1 / 2 - mw / 2) + '" y="' + (py - 50) + '" width="' + mw + '" height="22" rx="3" fill="#cbd5e1" stroke="' + c.wall + '" stroke-width="1.5"/>';
        out += '<text x="' + (leftX1 + w1 / 2) + '" y="' + (py - 35) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">' + fmt(m, 1) + ' kg</text>';
      }

      // Container walls
      const wallPath =
        'M ' + leftX1 + ' ' + topY + ' L ' + leftX1 + ' ' + baseY +
        ' L ' + (leftX2 + w2) + ' ' + baseY + ' L ' + (leftX2 + w2) + ' ' + topY +
        ' M ' + (leftX1 + w1) + ' ' + topY + ' L ' + (leftX1 + w1) + ' ' + (baseY - pipeH) +
        ' L ' + leftX2 + ' ' + (baseY - pipeH) + ' L ' + leftX2 + ' ' + topY;
      out += '<path d="' + wallPath + '" fill="none" stroke="' + c.wall + '" stroke-width="2.8" stroke-linejoin="round"/>';

      // Initial level H dashed line
      out += '<line x1="' + (leftX1 - 24) + '" y1="' + yH + '" x2="' + (leftX2 + w2 + 12) + '" y2="' + yH + '" stroke="' + c.crimson + '" stroke-width="1.3" stroke-dasharray="5 4"/>';
      out += '<text x="' + (leftX1 - 28) + '" y="' + (yH + 4) + '" text-anchor="end" font-size="11" font-weight="700" fill="' + c.crimson + '">H</text>';

      // Isobaric line at interface
      const yIso = Math.max(yW1, yW2);
      out += '<line x1="' + leftX1 + '" y1="' + yIso + '" x2="' + (leftX2 + w2) + '" y2="' + yIso + '" stroke="' + c.teal + '" stroke-width="1.4" stroke-dasharray="3 3"/>';

      // Delta h dimension between tubes
      if (Math.abs(yTop2 - yW1) > 4) {
        const dx = cx;
        out += '<line x1="' + (leftX1 + w1) + '" y1="' + yW1 + '" x2="' + (leftX2) + '" y2="' + yW1 + '" stroke="' + c.muted + '" stroke-width="1" stroke-dasharray="3 3"/>';
        out += '<line x1="' + (leftX1 + w1) + '" y1="' + yTop2 + '" x2="' + (leftX2) + '" y2="' + yTop2 + '" stroke="' + c.muted + '" stroke-width="1" stroke-dasharray="3 3"/>';
        out += '<line x1="' + dx + '" y1="' + yW1 + '" x2="' + dx + '" y2="' + yTop2 + '" stroke="' + c.primary + '" stroke-width="2"/>';
        out += '<text x="' + dx + '" y="' + (Math.min(yW1, yTop2) - 6) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + c.primary + '">Δh=' + fmt(Math.abs(dh) * 100, 1) + '</text>';
      }

      // hd dimension on right
      if (hd > 0.01) {
        const rx = leftX2 + w2 + 16;
        out += '<line x1="' + rx + '" y1="' + yTop2 + '" x2="' + rx + '" y2="' + yW2 + '" stroke="' + c.amber + '" stroke-width="1.8"/>';
        out += '<line x1="' + (rx - 4) + '" y1="' + yTop2 + '" x2="' + (rx + 4) + '" y2="' + yTop2 + '" stroke="' + c.amber + '" stroke-width="1.5"/>';
        out += '<line x1="' + (rx - 4) + '" y1="' + yW2 + '" x2="' + (rx + 4) + '" y2="' + yW2 + '" stroke="' + c.amber + '" stroke-width="1.5"/>';
        out += '<text x="' + (rx + 7) + '" y="' + ((yTop2 + yW2) / 2 + 4) + '" font-size="11" font-weight="700" fill="' + c.amber + '">hd=' + fmt(hd * 100, 0) + 'cm</text>';
      }

      // Labels
      if (baseY - yW1 > 34) {
        out += '<text x="' + (leftX1 + w1 / 2) + '" y="' + (baseY - 26) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + c.ink + '">nước</text>';
      }
      out += '<text x="' + (leftX1 + w1 / 2) + '" y="' + (baseY + 25) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + c.ink + '">Bình 1 (S₁)</text>';
      out += '<text x="' + (leftX2 + w2 / 2) + '" y="' + (baseY + 25) + '" text-anchor="middle" font-size="12" font-weight="700" fill="' + c.ink + '">Bình 2 (S₂)</text>';

      svg.innerHTML = out;
    }

    el.addEventListener('input', update);
    el.addEventListener('change', update);
    el.querySelector('[data-preset="exam"]').addEventListener('click', function () {
      setVal('s1', 200); setVal('s2', 100); setVal('vd', 3); setVal('rhod', 800); setVal('H', 40); setVal('piston', false);
      update();
    });
    el.querySelector('[data-preset="level"]').addEventListener('click', function () {
      const S1 = val('s1') * 1e-4, S2 = val('s2') * 1e-4, Vd = val('vd') * 1e-3, rhoD = val('rhod');
      const mReq = rhoD * (Vd / S2) * S1;
      setVal('piston', true);
      setVal('m', Math.min(10, Math.round(mReq * 10) / 10));
      update();
    });
    const onTheme = function () { update(); };
    document.addEventListener('fm:theme', onTheme);
    activeCleanups.push(function () { document.removeEventListener('fm:theme', onTheme); });
    update();
  }

  function tri(x, y, color) {
    return '<polygon points="' + x + ',' + y + ' ' + (x - 6) + ',' + (y - 9) + ' ' + (x + 6) + ',' + (y - 9) + '" fill="none" stroke="' + color + '" stroke-width="1.6"/>';
  }

  /* ------------------------------------------------------------------------
     LAB 2: CỬA VAN PHẲNG NGHIÊNG AB (Bài 2 đề mẫu)
     ------------------------------------------------------------------------ */
  function mountGate(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 2</span> Áp lực lên cửa van phẳng nghiêng AB</div>' +
          '<button class="btn btn-sm btn-soft" data-preset="exam">Nạp số liệu Đề thi Bài 2</button>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<svg viewBox="0 0 480 310" data-svg aria-label="Mô phỏng cửa van phẳng AB"></svg>' +
            '<div class="lab-caption">Quan sát: tâm áp lực D (đỏ) luôn nằm <strong>dưới</strong> trọng tâm C (xanh). Tăng hA sẽ thấy D tiến sát về C!</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            slider('alpha', 'Góc nghiêng α', 20, 90, 5, 30, '°') +
            slider('hA', 'Độ sâu bản lề A (hA)', 0, 5, 0.25, 1, 'm') +
            slider('L', 'Chiều dài tấm AB (L)', 1, 5, 0.25, 3, 'm') +
            slider('b', 'Bề rộng tấm (b)', 0.5, 4, 0.25, 2, 'm') +
            '<div class="readout-grid">' +
              readout('F', 'Áp lực nước F', '103,01 kN', 'accent') +
              readout('T', 'Lực giữ T tại B', '58,86 kN', 'teal') +
              readout('OC', 'Trọng tâm OC (hC)', '3,50 m', '') +
              readout('OD', 'Tâm áp lực OD', '3,714 m', 'crimson') +
              readout('AD', 'Khoảng cách AD', '1,714 m', 'amber') +
              readout('ecc', 'Độ lệch e = CD', '0,214 m', '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const svg = el.querySelector('[data-svg]');
    const rho = 1000;
    function val(k) { return parseFloat(el.querySelector('[data-in="' + k + '"]').value); }
    function setVal(k, v) { el.querySelector('[data-in="' + k + '"]').value = v; }
    function setOut(k, t) { el.querySelector('[data-out="' + k + '"]').textContent = t; }

    function update() {
      const deg = val('alpha');
      const a = deg * Math.PI / 180;
      const hA = val('hA');
      const L = val('L');
      const b = val('b');

      el.querySelector('[data-lbl="alpha"]').textContent = fmt(deg, 0) + '°';
      el.querySelector('[data-lbl="hA"]').textContent = fmt(hA, 2) + ' m';
      el.querySelector('[data-lbl="L"]').textContent = fmt(L, 2) + ' m';
      el.querySelector('[data-lbl="b"]').textContent = fmt(b, 2) + ' m';

      const A = L * b;
      const OA = hA / Math.sin(a);
      const OC = OA + L / 2;
      const hC = OC * Math.sin(a);
      const F = rho * G * hC * A;
      const Ixx = b * L * L * L / 12;
      const ecc = Ixx / (OC * A);
      const OD = OC + ecc;
      const AD = OD - OA;
      const T = F * AD / L;

      setOut('F', fmt(F / 1000, 2) + ' kN (' + Math.round(F) + ' N)');
      setOut('T', fmt(T / 1000, 2) + ' kN');
      setOut('OC', fmt(OC, 2) + ' m (hC=' + fmt(hC, 2) + ' m)');
      setOut('OD', fmt(OD, 3) + ' m');
      setOut('AD', fmt(AD, 3) + ' m');
      setOut('ecc', fmt(ecc, 3) + ' m');

      const c = palette();
      // Place O near upper-right and slope down-left (matching Hình 2 in exam!)
      const OB = OA + L;
      const hB = OB * Math.sin(a);
      const xB_m = OB * Math.cos(a);
      const scale = Math.min(200 / Math.max(hB + 0.5, 2.2), 300 / Math.max(xB_m + 0.8, 2.0));
      const Ox = 380;
      const Oy = 58;

      function pt(s) {
        return { x: Ox - s * Math.cos(a) * scale, y: Oy + s * Math.sin(a) * scale };
      }
      const pA = pt(OA);
      const pB = pt(OB);
      const pC = pt(OC);
      const pD = pt(OD);
      const botY = pB.y + 18;
      const pWallBot = pt(OB + 18 / (Math.sin(a) * scale));
      const pWallTop = pt(-26 / scale);

      // Outward normal into water (up-left from gate)
      const nx = -Math.sin(a);
      const ny = -Math.cos(a);
      const pScale = 58 / Math.max(hB, 1);
      const pA_n = { x: pA.x + nx * hA * pScale, y: pA.y + ny * hA * pScale };
      const pB_n = { x: pB.x + nx * hB * pScale, y: pB.y + ny * hB * pScale };

      let out = '<defs>' +
        '<marker id="arrF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="' + c.crimson + '"/></marker>' +
        '<marker id="arrT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="' + c.green + '"/></marker>' +
        '</defs>';
      out += '<rect x="0" y="0" width="480" height="310" fill="' + c.bg + '" rx="8"/>';
      // Water polygon
      out += '<polygon points="18,' + Oy + ' ' + Ox + ',' + Oy + ' ' + pWallBot.x + ',' + botY + ' 18,' + botY + '" fill="' + c.waterFill + '"/>';
      // Free surface
      out += '<line x1="18" y1="' + Oy + '" x2="' + (Ox + 55) + '" y2="' + Oy + '" stroke="' + c.muted + '" stroke-width="1" stroke-dasharray="4 3"/>';
      out += '<line x1="18" y1="' + Oy + '" x2="' + Ox + '" y2="' + Oy + '" stroke="' + c.waterStroke + '" stroke-width="2.4"/>';
      out += tri(68, Oy, c.waterStroke);

      // Pressure distribution prism (trapezoid/triangle)
      out += '<polygon points="' + pA.x + ',' + pA.y + ' ' + pB.x + ',' + pB.y + ' ' + pB_n.x + ',' + pB_n.y + ' ' + pA_n.x + ',' + pA_n.y + '" fill="rgba(0,102,164,0.18)" stroke="' + c.primary + '" stroke-width="1.3" stroke-dasharray="3 2"/>';
      // Small pressure arrows
      for (let k = 0; k <= 4; k++) {
        const frac = k / 4;
        const sx = pA.x + (pB.x - pA.x) * frac;
        const sy = pA.y + (pB.y - pA.y) * frac;
        const ex = pA_n.x + (pB_n.x - pA_n.x) * frac;
        const ey = pA_n.y + (pB_n.y - pA_n.y) * frac;
        if (Math.hypot(ex - sx, ey - sy) > 5) {
          out += '<line x1="' + ex + '" y1="' + ey + '" x2="' + sx + '" y2="' + sy + '" stroke="' + c.primary + '" stroke-width="1.1" opacity="0.65"/>';
        }
      }

      // Tank floor & wall
      out += '<line x1="18" y1="' + botY + '" x2="' + pWallBot.x + '" y2="' + botY + '" stroke="' + c.wall + '" stroke-width="2.8"/>';
      out += '<line x1="' + pWallTop.x + '" y1="' + pWallTop.y + '" x2="' + pA.x + '" y2="' + pA.y + '" stroke="' + c.wall + '" stroke-width="7" stroke-linecap="butt"/>';
      out += '<line x1="' + pWallTop.x + '" y1="' + pWallTop.y + '" x2="' + pA.x + '" y2="' + pA.y + '" stroke="' + c.wallFill + '" stroke-width="4"/>';
      out += '<line x1="' + pB.x + '" y1="' + pB.y + '" x2="' + pWallBot.x + '" y2="' + botY + '" stroke="' + c.wall + '" stroke-width="7"/>';
      out += '<line x1="' + pB.x + '" y1="' + pB.y + '" x2="' + pWallBot.x + '" y2="' + botY + '" stroke="' + c.wallFill + '" stroke-width="4"/>';

      // Gate AB
      out += '<line x1="' + pA.x + '" y1="' + pA.y + '" x2="' + pB.x + '" y2="' + pB.y + '" stroke="#334155" stroke-width="8" stroke-linecap="butt"/>';
      // Hinge A & point B & O
      out += '<circle cx="' + Ox + '" cy="' + Oy + '" r="3.5" fill="' + c.ink + '"/>';
      out += '<text x="' + (Ox - 6) + '" y="' + (Oy - 10) + '" font-size="12" font-weight="800" fill="' + c.ink + '">O</text>';
      out += '<circle cx="' + pA.x + '" cy="' + pA.y + '" r="6" fill="' + c.panel + '" stroke="' + c.ink + '" stroke-width="2.2"/>';
      out += '<text x="' + (pA.x + 14) + '" y="' + (pA.y + 10) + '" font-size="12" font-weight="800" fill="' + c.ink + '">A (bản lề)</text>';
      out += '<text x="' + (pB.x + 10) + '" y="' + (pB.y + 18) + '" font-size="12" font-weight="800" fill="' + c.ink + '">B</text>';

      // hA dashed indicator
      if (hA > 0.05) {
        out += '<line x1="' + (pA.x - 10) + '" y1="' + Oy + '" x2="' + (pA.x - 10) + '" y2="' + pA.y + '" stroke="' + c.amber + '" stroke-width="1.6"/>';
        out += '<text x="' + (pA.x - 15) + '" y="' + ((Oy + pA.y) / 2 + 4) + '" text-anchor="end" font-size="10.5" font-weight="700" fill="' + c.amber + '">hA=' + fmt(hA, 1) + 'm</text>';
      }

      // Angle arc
      const ar = 36;
      const ax2 = Ox - ar * Math.cos(a);
      const ay2 = Oy + ar * Math.sin(a);
      out += '<path d="M ' + (Ox - ar) + ' ' + Oy + ' A ' + ar + ' ' + ar + ' 0 0 0 ' + ax2 + ' ' + ay2 + '" fill="none" stroke="' + c.ink + '" stroke-width="1.3"/>';
      out += '<text x="' + (Ox - ar - 16) + '" y="' + (Oy + 16) + '" font-size="11" font-weight="700" fill="' + c.ink + '">' + deg + '°</text>';

      // Centroid C & Center of pressure D
      out += '<circle cx="' + pC.x + '" cy="' + pC.y + '" r="4.2" fill="' + c.primary + '" stroke="#fff" stroke-width="1.2"/>';
      out += '<circle cx="' + pD.x + '" cy="' + pD.y + '" r="4.8" fill="' + c.crimson + '" stroke="#fff" stroke-width="1.2"/>';
      // Resultant F arrow pointing onto D (from water side)
      const fLen = 46;
      out += '<line x1="' + (pD.x + nx * fLen) + '" y1="' + (pD.y + ny * fLen) + '" x2="' + (pD.x + nx * 6) + '" y2="' + (pD.y + ny * 6) + '" stroke="' + c.crimson + '" stroke-width="3" marker-end="url(#arrF)"/>';
      out += '<text x="' + (pD.x + nx * (fLen + 12)) + '" y="' + (pD.y + ny * (fLen + 12)) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + c.crimson + '">F</text>';
      // Label C & D slightly on air side
      out += '<text x="' + (pC.x - nx * 16) + '" y="' + (pC.y - ny * 16 + 3) + '" font-size="10.5" font-weight="800" fill="' + c.primary + '">C</text>';
      out += '<text x="' + (pD.x - nx * 16) + '" y="' + (pD.y - ny * 16 + 4) + '" font-size="10.5" font-weight="800" fill="' + c.crimson + '">D</text>';

      // Holding force T arrow at B (from air side pushing back)
      const tLen = 38;
      out += '<line x1="' + (pB.x - nx * tLen) + '" y1="' + (pB.y - ny * tLen) + '" x2="' + (pB.x - nx * 7) + '" y2="' + (pB.y - ny * 7) + '" stroke="' + c.green + '" stroke-width="3" marker-end="url(#arrT)"/>';
      out += '<text x="' + (pB.x - nx * (tLen + 12)) + '" y="' + (pB.y - ny * (tLen + 12) + 4) + '" font-size="12" font-weight="800" fill="' + c.green + '">T</text>';

      out += '<text x="34" y="106" font-size="12" font-weight="700" fill="' + c.ink + '">nước (ρ = 1000)</text>';
      out += '<text x="358" y="218" font-size="11.5" fill="' + c.muted + '">không khí (pₐ)</text>';

      svg.innerHTML = out;
    }

    el.addEventListener('input', update);
    el.querySelector('[data-preset="exam"]').addEventListener('click', function () {
      setVal('alpha', 30); setVal('hA', 1); setVal('L', 3); setVal('b', 2);
      update();
    });
    const onTheme = function () { update(); };
    document.addEventListener('fm:theme', onTheme);
    activeCleanups.push(function () { document.removeEventListener('fm:theme', onTheme); });
    update();
  }

  /* ------------------------------------------------------------------------
     LAB 3: KHÍ QUYỂN TĨNH & SAI PHÂN SỐ (Bài 3 đề mẫu)
     ------------------------------------------------------------------------ */
  function mountAtm(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 3</span> Áp suất khí quyển p(z) &amp; So sánh sai phân</div>' +
          '<button class="btn btn-sm btn-soft" data-preset="exam">Nạp số liệu Đề thi Bài 3</button>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<svg viewBox="0 0 500 285" data-svg aria-label="Đồ thị áp suất khí quyển và sai phân"></svg>' +
            '<div class="lab-caption">Bên trái: đường cong p(z) thật. Bên phải: phóng đại độ cong lân cận zᵢ để thấy cát tuyến trung tâm (xanh) song song tiếp tuyến (đỏ) tốt hơn hẳn cát tuyến tiến (cam).</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            slider('z', 'Độ cao xét zᵢ', 1000, 6000, 250, 2000, 'm') +
            slider('dz', 'Bước sai phân Δz', 100, 1500, 50, 500, 'm') +
            '<div class="readout-grid">' +
              readout('pz', 'Áp suất p(zᵢ)', '79 475 Pa', 'accent') +
              readout('exact', 'Đạo hàm đúng dp/dz', '−9,878 Pa/m', 'crimson') +
              readout('fwd', 'Sai phân tiến', '−9,634 Pa/m', 'amber') +
              readout('efwd', 'Sai số tiến O(Δz)', '2,48%', 'amber') +
              readout('ctr', 'Sai phân trung tâm', '−9,882 Pa/m', 'teal') +
              readout('ectr', 'Sai số trung tâm O(Δz²)', '0,03%', 'teal') +
            '</div>' +
            '<div class="readout" style="margin-top:2px">' +
              '<div class="readout-k">Độ chính xác tương đối</div>' +
              '<div class="readout-v" data-out="ratio">Trung tâm chính xác hơn ~77 lần!</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const svg = el.querySelector('[data-svg]');
    const p0 = 101325, T0 = 288, beta = 0.0065, R = 287;
    const EXP = G / (beta * R);
    function pAtm(z) { return p0 * Math.pow(1 - beta * z / T0, EXP); }
    function dpExact(z) { return -pAtm(z) * G / (R * (T0 - beta * z)); }

    function val(k) { return parseFloat(el.querySelector('[data-in="' + k + '"]').value); }
    function setVal(k, v) { el.querySelector('[data-in="' + k + '"]').value = v; }
    function setOut(k, t) { el.querySelector('[data-out="' + k + '"]').textContent = t; }

    function update() {
      const zi = val('z');
      const dz = Math.min(val('dz'), zi - 100);
      el.querySelector('[data-lbl="z"]').textContent = Math.round(zi) + ' m';
      el.querySelector('[data-lbl="dz"]').textContent = Math.round(dz) + ' m';

      const pm = pAtm(zi - dz);
      const pi = pAtm(zi);
      const pp = pAtm(zi + dz);
      const ex = dpExact(zi);
      const fwd = (pp - pi) / dz;
      const ctr = (pp - pm) / (2 * dz);
      const ef = Math.abs(fwd - ex) / Math.abs(ex) * 100;
      const ec = Math.abs(ctr - ex) / Math.abs(ex) * 100;

      setOut('pz', Math.round(pi).toLocaleString('vi-VN') + ' Pa (T=' + fmt(T0 - beta * zi, 1) + ' K)');
      setOut('exact', fmt(ex, 4) + ' Pa/m');
      setOut('fwd', fmt(fwd, 4) + ' Pa/m');
      setOut('efwd', fmt(ef, 2) + '%');
      setOut('ctr', fmt(ctr, 4) + ' Pa/m');
      setOut('ectr', fmt(ec, 3) + '%');
      setOut('ratio', 'Sai phân trung tâm ít sai số hơn ' + Math.round(ef / Math.max(ec, 1e-6)) + ' lần!');

      const c = palette();
      let out = '<rect x="0" y="0" width="500" height="285" fill="' + c.bg + '" rx="8"/>';

      // Left plot: real p(z) from 0 to 8000 m
      const lx = 44, ly = 32, lw = 188, lh = 206;
      out += '<text x="' + (lx + lw / 2) + '" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + c.ink + '">Đường cong thật p(z)</text>';
      out += '<rect x="' + lx + '" y="' + ly + '" width="' + lw + '" height="' + lh + '" fill="' + c.panel + '" stroke="' + c.grid + '"/>';
      function mapL(z, p) {
        return { x: lx + (z / 8000) * lw, y: ly + lh - ((p - 30000) / 76000) * lh };
      }
      // Highlight [zi-dz, zi+dz]
      const xm = mapL(zi - dz, pi).x, xp = mapL(Math.min(8000, zi + dz), pi).x;
      out += '<rect x="' + xm + '" y="' + ly + '" width="' + Math.max(2, xp - xm) + '" height="' + lh + '" fill="rgba(0,102,164,0.12)"/>';
      let pts = '';
      for (let z = 0; z <= 8000; z += 250) {
        const pt = mapL(z, pAtm(z));
        pts += pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ' ';
      }
      out += '<polyline points="' + pts + '" fill="none" stroke="' + c.primary + '" stroke-width="2.5"/>';
      const piL = mapL(zi, pi);
      out += '<circle cx="' + piL.x + '" cy="' + piL.y + '" r="4.2" fill="' + c.crimson + '"/>';
      out += '<text x="' + (lx + lw / 2) + '" y="' + (ly + lh + 20) + '" text-anchor="middle" font-size="10.5" fill="' + c.muted + '">z (0 → 8 km)</text>';
      out += '<text x="' + (lx - 6) + '" y="' + (ly + 10) + '" text-anchor="end" font-size="9.5" fill="' + c.muted + '">101k</text>';
      out += '<text x="' + (lx - 6) + '" y="' + (ly + lh) + '" text-anchor="end" font-size="9.5" fill="' + c.muted + '">30k</text>';

      // Right plot: exaggerated curvature zoom around zi
      const rx = 266, ry = 32, rw = 212, rh = 206;
      out += '<text x="' + (rx + rw / 2) + '" y="20" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + c.ink + '">Phóng đại độ cong quanh zᵢ</text>';
      out += '<rect x="' + rx + '" y="' + ry + '" width="' + rw + '" height="' + rh + '" fill="' + c.panel + '" stroke="' + c.grid + '"/>';

      // Exaggerate deviation from tangent for visual clarity
      const devP = (pp - (pi + ex * dz));
      const exag = Math.min(22, Math.max(4, (Math.abs(ex) * dz * 0.28) / Math.max(Math.abs(devP), 1)));
      function pVis(z) {
        const lin = pi + ex * (z - zi);
        return lin + (pAtm(z) - lin) * exag;
      }
      const pTop = pVis(zi - dz * 1.15);
      const pBot = pVis(zi + dz * 1.15);
      const span = Math.max(pTop - pBot, 100);
      function mapR(z, pv) {
        const u = (z - (zi - dz * 1.3)) / (2.6 * dz);
        const v = (pv - (pBot - span * 0.14)) / (span * 1.28);
        return { x: rx + u * rw, y: ry + rh - v * rh };
      }

      let rPts = '';
      for (let s = -1.2; s <= 1.201; s += 0.08) {
        const z = zi + s * dz;
        const pt = mapR(z, pVis(z));
        rPts += pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ' ';
      }
      out += '<polyline points="' + rPts + '" fill="none" stroke="' + c.primary + '" stroke-width="2.6"/>';

      // Tangent (red)
      const t1 = mapR(zi - dz * 1.1, pi - ex * dz * 1.1);
      const t2 = mapR(zi + dz * 1.1, pi + ex * dz * 1.1);
      out += '<line x1="' + t1.x + '" y1="' + t1.y + '" x2="' + t2.x + '" y2="' + t2.y + '" stroke="' + c.crimson + '" stroke-width="2.2"/>';

      // Forward secant (amber)
      const A0 = mapR(zi - dz, pVis(zi - dz));
      const A1 = mapR(zi, pVis(zi));
      const A2 = mapR(zi + dz, pVis(zi + dz));
      out += '<line x1="' + A1.x + '" y1="' + A1.y + '" x2="' + A2.x + '" y2="' + A2.y + '" stroke="' + c.amber + '" stroke-width="2" stroke-dasharray="5 3"/>';

      // Central secant (teal/green)
      out += '<line x1="' + A0.x + '" y1="' + A0.y + '" x2="' + A2.x + '" y2="' + A2.y + '" stroke="' + c.teal + '" stroke-width="2" stroke-dasharray="6 3"/>';

      // Points & labels
      [A0, A1, A2].forEach(function (pt, idx) {
        out += '<line x1="' + pt.x + '" y1="' + pt.y + '" x2="' + pt.x + '" y2="' + (ry + rh) + '" stroke="' + c.grid + '" stroke-dasharray="2 2"/>';
        out += '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="4.2" fill="' + c.ink + '"/>';
        const lbl = idx === 0 ? 'zᵢ−Δz' : idx === 1 ? 'zᵢ' : 'zᵢ+Δz';
        out += '<text x="' + pt.x + '" y="' + (ry + rh + 14) + '" text-anchor="middle" font-size="9.5" fill="' + c.muted + '">' + lbl + '</text>';
      });

      // Legend
      out += '<line x1="' + (rx + 96) + '" y1="' + (ry + 18) + '" x2="' + (rx + 114) + '" y2="' + (ry + 18) + '" stroke="' + c.crimson + '" stroke-width="2.2"/>';
      out += '<text x="' + (rx + 118) + '" y="' + (ry + 21) + '" font-size="9.5" fill="' + c.ink + '">Tiếp tuyến (đúng)</text>';
      out += '<line x1="' + (rx + 96) + '" y1="' + (ry + 33) + '" x2="' + (rx + 114) + '" y2="' + (ry + 33) + '" stroke="' + c.teal + '" stroke-width="2" stroke-dasharray="4 2"/>';
      out += '<text x="' + (rx + 118) + '" y="' + (ry + 36) + '" font-size="9.5" fill="' + c.ink + '">Cát tuyến trung tâm</text>';
      out += '<line x1="' + (rx + 96) + '" y1="' + (ry + 48) + '" x2="' + (rx + 114) + '" y2="' + (ry + 48) + '" stroke="' + c.amber + '" stroke-width="2" stroke-dasharray="4 2"/>';
      out += '<text x="' + (rx + 118) + '" y="' + (ry + 51) + '" font-size="9.5" fill="' + c.ink + '">Cát tuyến tiến</text>';

      svg.innerHTML = out;
    }

    el.addEventListener('input', update);
    el.querySelector('[data-preset="exam"]').addEventListener('click', function () {
      setVal('z', 2000); setVal('dz', 500);
      update();
    });
    const onTheme = function () { update(); };
    document.addEventListener('fm:theme', onTheme);
    activeCleanups.push(function () { document.removeEventListener('fm:theme', onTheme); });
    update();
  }

  /* ------------------------------------------------------------------------
     LAB 4: TRƯỜNG DÒNG CHẢY 2D & CHONG CHÓNG ĐỘ XOÁY
     ------------------------------------------------------------------------ */
  function mountFlow2D(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 4</span> Trường dòng chảy 2D &amp; Chong chóng đo độ xoáy</div>' +
          '<span class="badge teal" data-out="status">Không xoáy (ζz = 0)</span>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<canvas data-cv aria-label="Mô phỏng trường dòng chảy 2D"></canvas>' +
            '<div class="lab-caption">👆 Kéo thả <strong>chong chóng đỏ</strong> vào bất kỳ điểm nào! Nó tự quay khi và chỉ khi dòng <strong>có xoáy</strong> (ω = ζz / 2).</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            '<div class="ctrl-row">' +
              '<label class="ctrl-head"><span>Chọn trường dòng chảy</span></label>' +
              '<select class="ctrl-select" data-in="kind">' +
                '<option value="freevortex">Xoáy tự do (vθ = K/r) — KHÔNG xoáy!</option>' +
                '<option value="forcedvortex">Xoáy cưỡng bức (vθ = ωr) — CÓ xoáy!</option>' +
                '<option value="shear">Dòng cắt đơn giản (u = ky) — thẳng nhưng CÓ xoáy!</option>' +
                '<option value="stagnation">Dòng điểm dừng góc vuông (ψ = Axy)</option>' +
                '<option value="uniform">Dòng đều (u = U₀, v = 0)</option>' +
              '</select>' +
            '</div>' +
            slider('strength', 'Cường độ dòng chảy', 0.4, 2.2, 0.1, 1.1, '×') +
            '<label class="ctrl-check"><input type="checkbox" data-in="showPsi" checked> Hiện đường dòng (ψ = const)</label>' +
            '<label class="ctrl-check"><input type="checkbox" data-in="showPhi" checked> Hiện đường đẳng thế (φ = const, nếu có)</label>' +
            '<div class="readout" style="margin-top:2px">' +
              '<div class="readout-k">Công thức trường</div>' +
              '<div class="readout-v" style="font-size:0.82rem;font-weight:600" data-out="formula">—</div>' +
            '</div>' +
            '<div class="readout-grid">' +
              readout('vel', 'Vận tốc tại chong chóng', '—', 'accent') +
              readout('vort', 'Độ xoáy ζz = ∂v/∂x − ∂u/∂y', '0,00 s⁻¹', 'teal') +
              readout('div', '∇·V (liên tục)', '0,00', '') +
              readout('pot', 'Thế vận tốc φ', 'Tồn tại', '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const cv = el.querySelector('[data-cv]');
    const W = 440, H = 310;
    const ctx = setupCanvasDPR(cv, W, H);
    const scale = 64; // px per unit (world x in [-3.4, 3.4], y in [-2.4, 2.4])
    function toWorld(px, py) { return { x: (px - W / 2) / scale, y: -(py - H / 2) / scale }; }
    function toScreen(x, y) { return { x: W / 2 + x * scale, y: H / 2 - y * scale }; }

    const FLOWS = {
      uniform: {
        formula: 'u = U, v = 0  |  ψ = Uy  |  φ = Ux',
        hasPhi: true,
        eval: function (x, y, k) { return { u: k * 1.4, v: 0, zeta: 0, div: 0 }; }
      },
      stagnation: {
        formula: 'u = Ax, v = −Ay  |  ψ = Axy  |  φ = ½A(x²−y²)',
        hasPhi: true,
        eval: function (x, y, k) { return { u: k * x, v: -k * y, zeta: 0, div: 0 }; }
      },
      freevortex: {
        formula: 'vθ = K/r  |  ψ = −K ln r  |  φ = Kθ (r > 0)',
        hasPhi: true,
        eval: function (x, y, k) {
          const r2 = Math.max(x * x + y * y, 0.14);
          return { u: -k * 1.5 * y / r2, v: k * 1.5 * x / r2, zeta: 0, div: 0 };
        }
      },
      forcedvortex: {
        formula: 'u = −ωy, v = ωx  |  ψ = −½ωr²  |  KHÔNG có φ',
        hasPhi: false,
        eval: function (x, y, k) { return { u: -k * 1.2 * y, v: k * 1.2 * x, zeta: 2 * k * 1.2, div: 0 }; }
      },
      shear: {
        formula: 'u = ky, v = 0  |  ψ = ½ky²  |  KHÔNG có φ',
        hasPhi: false,
        eval: function (x, y, k) { return { u: k * 1.2 * y, v: 0, zeta: -k * 1.2, div: 0 }; }
      }
    };

    const particles = [];
    for (let i = 0; i < 85; i++) particles.push(randP());
    function randP() {
      return {
        x: (Math.random() - 0.5) * 6.8,
        y: (Math.random() - 0.5) * 4.8,
        age: Math.random() * 140
      };
    }

    const wheel = { x: 1.4, y: 0.4, angle: 0, dragging: false };

    function pointerPos(ev) {
      const rect = cv.getBoundingClientRect();
      return {
        x: (ev.clientX - rect.left) * (W / rect.width),
        y: (ev.clientY - rect.top) * (H / rect.height)
      };
    }
    cv.addEventListener('pointerdown', function (ev) {
      const pt = pointerPos(ev);
      const w = toWorld(pt.x, pt.y);
      wheel.x = Math.max(-3.0, Math.min(3.0, w.x));
      wheel.y = Math.max(-2.1, Math.min(2.1, w.y));
      wheel.dragging = true;
      cv.setPointerCapture(ev.pointerId);
    });
    cv.addEventListener('pointermove', function (ev) {
      if (!wheel.dragging) return;
      const pt = pointerPos(ev);
      const w = toWorld(pt.x, pt.y);
      wheel.x = Math.max(-3.0, Math.min(3.0, w.x));
      wheel.y = Math.max(-2.1, Math.min(2.1, w.y));
    });
    cv.addEventListener('pointerup', function () { wheel.dragging = false; });

    function drawLines(kind, showPsi, showPhi, c) {
      ctx.save();
      if (showPsi) {
        ctx.strokeStyle = c.primary;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.25;
        ctx.setLineDash([]);
        if (kind === 'uniform' || kind === 'shear') {
          for (let y = -2.0; y <= 2.01; y += 0.5) {
            const p = toScreen(0, y);
            ctx.beginPath(); ctx.moveTo(0, p.y); ctx.lineTo(W, p.y); ctx.stroke();
          }
        } else if (kind === 'freevortex' || kind === 'forcedvortex') {
          for (let r = 0.45; r <= 3.1; r += 0.45) {
            ctx.beginPath(); ctx.arc(W / 2, H / 2, r * scale, 0, Math.PI * 2); ctx.stroke();
          }
        } else if (kind === 'stagnation') {
          // xy = C
          [-3, -1.5, -0.6, -0.2, 0.2, 0.6, 1.5, 3].forEach(function (C) {
            [1, -1].forEach(function (sgn) {
              ctx.beginPath();
              let started = false;
              for (let ax = 0.08; ax <= 3.6; ax += 0.06) {
                const x = sgn * ax, y = C / x;
                if (Math.abs(y) > 2.6) { started = false; continue; }
                const sc = toScreen(x, y);
                if (!started) { ctx.moveTo(sc.x, sc.y); started = true; }
                else ctx.lineTo(sc.x, sc.y);
              }
              ctx.stroke();
            });
          });
        }
      }
      if (showPhi && FLOWS[kind].hasPhi) {
        ctx.strokeStyle = c.teal;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.15;
        ctx.setLineDash([4, 4]);
        if (kind === 'uniform') {
          for (let x = -3.0; x <= 3.01; x += 0.6) {
            const p = toScreen(x, 0);
            ctx.beginPath(); ctx.moveTo(p.x, 0); ctx.lineTo(p.x, H); ctx.stroke();
          }
        } else if (kind === 'freevortex') {
          for (let i = 0; i < 12; i++) {
            const th = i * Math.PI / 6;
            ctx.beginPath();
            ctx.moveTo(W / 2, H / 2);
            ctx.lineTo(W / 2 + Math.cos(th) * 260, H / 2 + Math.sin(th) * 260);
            ctx.stroke();
          }
        } else if (kind === 'stagnation') {
          // x^2 - y^2 = C
          [-3.5, -1.8, -0.7, 0.7, 1.8, 3.5].forEach(function (C) {
            [1, -1].forEach(function (sgn) {
              ctx.beginPath();
              let started = false;
              for (let t = -2.2; t <= 2.2; t += 0.06) {
                const x = C > 0 ? sgn * Math.sqrt(C) * Math.cosh(t) : Math.sqrt(-C) * Math.sinh(t);
                const y = C > 0 ? Math.sqrt(C) * Math.sinh(t) : sgn * Math.sqrt(-C) * Math.cosh(t);
                if (Math.abs(x) > 3.6 || Math.abs(y) > 2.6) { started = false; continue; }
                const sc = toScreen(x, y);
                if (!started) { ctx.moveTo(sc.x, sc.y); started = true; }
                else ctx.lineTo(sc.x, sc.y);
              }
              ctx.stroke();
            });
          });
        }
      }
      ctx.restore();
    }

    let rafId = 0;
    let lastT = performance.now();

    function tick(now) {
      const dt = Math.min(0.04, (now - lastT) / 1000);
      lastT = now;

      const kind = el.querySelector('[data-in="kind"]').value;
      const k = parseFloat(el.querySelector('[data-in="strength"]').value);
      const showPsi = el.querySelector('[data-in="showPsi"]').checked;
      const showPhi = el.querySelector('[data-in="showPhi"]').checked;
      const flow = FLOWS[kind];
      const c = palette();

      el.querySelector('[data-lbl="strength"]').textContent = fmt(k, 1) + '×';
      el.querySelector('[data-out="formula"]').textContent = flow.formula;

      const wf = flow.eval(wheel.x, wheel.y, k);
      wheel.angle -= (wf.zeta / 2) * dt; // math CCW -> canvas negative Y

      const badge = el.querySelector('[data-out="status"]');
      if (Math.abs(wf.zeta) < 1e-6) {
        badge.className = 'badge teal';
        badge.textContent = 'Không xoáy (ζz = 0) — chong chóng đứng yên!';
      } else {
        badge.className = 'badge crimson';
        badge.textContent = 'CÓ XOÁY (ζz = ' + fmt(wf.zeta, 2) + ' s⁻¹) — đang quay!';
      }
      el.querySelector('[data-out="vel"]').textContent = '(' + fmt(wf.u, 2) + '; ' + fmt(wf.v, 2) + ') m/s';
      el.querySelector('[data-out="vort"]').textContent = fmt(wf.zeta, 2) + ' s⁻¹';
      el.querySelector('[data-out="div"]').textContent = '0,00 (thỏa liên tục)';
      el.querySelector('[data-out="pot"]').textContent = flow.hasPhi ? 'Tồn tại (⊥ đường dòng)' : 'Không tồn tại (có xoáy)';

      // Draw background & axes
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = c.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, H / 2); ctx.lineTo(W, H / 2);
      ctx.moveTo(W / 2, 0); ctx.lineTo(W / 2, H);
      ctx.stroke();

      drawLines(kind, showPsi, showPhi, c);

      // Update & draw particles
      ctx.strokeStyle = c.waterStroke;
      ctx.lineCap = 'round';
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const f = flow.eval(pt.x, pt.y, k);
        const ox = pt.x, oy = pt.y;
        pt.x += f.u * dt * 0.7;
        pt.y += f.v * dt * 0.7;
        pt.age++;
        const s0 = toScreen(ox, oy);
        const s1 = toScreen(pt.x, pt.y);
        if (Math.hypot(s1.x - s0.x, s1.y - s0.y) < 28) {
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
        }
        if (pt.age > 170 || Math.abs(pt.x) > 3.7 || Math.abs(pt.y) > 2.7 || (kind === 'freevortex' && Math.hypot(pt.x, pt.y) < 0.25)) {
          particles[i] = randP();
          particles[i].age = 0;
        }
      }

      // Draw singularity center for free vortex
      if (kind === 'freevortex') {
        ctx.fillStyle = c.crimson;
        ctx.beginPath(); ctx.arc(W / 2, H / 2, 4, 0, Math.PI * 2); ctx.fill();
      }

      // Draw draggable paddle wheel
      const ws = toScreen(wheel.x, wheel.y);
      ctx.save();
      ctx.translate(ws.x, ws.y);
      ctx.fillStyle = 'rgba(186, 37, 50, 0.12)';
      ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
      ctx.rotate(wheel.angle);
      for (let b = 0; b < 4; b++) {
        ctx.rotate(Math.PI / 2);
        ctx.strokeStyle = b === 0 ? c.amber : c.crimson;
        ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(18, 0); ctx.stroke();
        ctx.fillStyle = b === 0 ? c.amber : c.crimson;
        ctx.fillRect(15, -4, 4, 8);
      }
      ctx.fillStyle = c.panel;
      ctx.strokeStyle = c.crimson;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();

      // Axis labels
      ctx.fillStyle = c.muted;
      ctx.font = 'bold 11px sans-serif';
      ctx.fillText('x', W - 12, H / 2 - 6);
      ctx.fillText('y', W / 2 + 6, 13);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    activeCleanups.push(function () { cancelAnimationFrame(rafId); });
  }

  /* ------------------------------------------------------------------------
     LAB 5: ỐNG VENTURI & ĐƯỜNG NĂNG EGL / HGL
     ------------------------------------------------------------------------ */
  function mountVenturi(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 5</span> Ống Venturi — Đường năng EGL &amp; Đường đo áp HGL</div>' +
          '<span class="badge teal">Liên tục + Bernoulli</span>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<canvas data-cv aria-label="Mô phỏng ống Venturi"></canvas>' +
            '<div class="lab-caption">Cổ ống càng hẹp → V₂ tăng mạnh → áp suất p₂ giảm mạnh (cột nước trong ống đo áp tụt sâu). Tăng tổn thất hw để thấy EGL dốc xuống!</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            slider('d1', 'Đường kính vào D₁', 12, 26, 1, 20, 'cm') +
            slider('d2', 'Đường kính cổ ống D₂', 6, 18, 1, 10, 'cm') +
            slider('v1', 'Vận tốc vào V₁', 0.5, 3.0, 0.1, 1.5, 'm/s') +
            slider('p1', 'Áp suất dư vào p₁', 10, 60, 2, 30, 'kPa') +
            slider('hw', 'Tổn thất cột áp hw (thực)', 0, 1.5, 0.1, 0, 'm') +
            '<div class="readout-grid">' +
              readout('v2', 'Vận tốc cổ ống V₂', '6,00 m/s', 'accent') +
              readout('p2', 'Áp suất dư cổ ống p₂', '13,1 kPa', 'crimson') +
              readout('Q', 'Lưu lượng Q', '47,1 lít/s', 'teal') +
              readout('dp', 'Chênh áp p₁ − p₂', '16,9 kPa', 'amber') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const cv = el.querySelector('[data-cv]');
    const W = 480, H = 290;
    const ctx = setupCanvasDPR(cv, W, H);
    const rho = 1000, gamma = rho * G;

    const dots = [];
    for (let i = 0; i < 42; i++) {
      dots.push({ x: Math.random() * W, lane: (Math.random() - 0.5) * 1.55 });
    }

    function halfWidth(x, r1, r2) {
      // Smooth nozzle centered at x = 230
      const t = Math.exp(-Math.pow((x - 230) / 72, 2));
      return r1 * (1 - t) + r2 * t;
    }

    let rafId = 0;
    let lastT = performance.now();

    function tick(now) {
      const dt = Math.min(0.04, (now - lastT) / 1000);
      lastT = now;

      let d1 = parseFloat(el.querySelector('[data-in="d1"]').value) * 0.01;
      let d2 = parseFloat(el.querySelector('[data-in="d2"]').value) * 0.01;
      if (d2 > d1) d2 = d1;
      const v1 = parseFloat(el.querySelector('[data-in="v1"]').value);
      const p1 = parseFloat(el.querySelector('[data-in="p1"]').value) * 1000;
      const hw = parseFloat(el.querySelector('[data-in="hw"]').value);

      el.querySelector('[data-lbl="d1"]').textContent = fmt(d1 * 100, 0) + ' cm';
      el.querySelector('[data-lbl="d2"]').textContent = fmt(d2 * 100, 0) + ' cm';
      el.querySelector('[data-lbl="v1"]').textContent = fmt(v1, 1) + ' m/s';
      el.querySelector('[data-lbl="p1"]').textContent = fmt(p1 / 1000, 0) + ' kPa';
      el.querySelector('[data-lbl="hw"]').textContent = fmt(hw, 1) + ' m';

      const A1 = Math.PI * d1 * d1 / 4;
      const A2 = Math.PI * d2 * d2 / 4;
      const Q = A1 * v1;
      const v2 = Q / A2;
      const p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2) - gamma * (hw * 0.5);

      el.querySelector('[data-out="v2"]').textContent = fmt(v2, 2) + ' m/s';
      const p2El = el.querySelector('[data-out="p2"]');
      p2El.textContent = fmt(p2 / 1000, 1) + ' kPa' + (p2 < 0 ? ' (chân không!)' : '');
      p2El.className = 'readout-v ' + (p2 < 0 ? 'crimson' : 'accent');
      el.querySelector('[data-out="Q"]').textContent = fmt(Q * 1000, 1) + ' lít/s';
      el.querySelector('[data-out="dp"]').textContent = fmt((p1 - p2) / 1000, 1) + ' kPa';

      const c = palette();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      const midY = 212;
      const r1 = 22 + d1 * 110;
      const r2 = 10 + d2 * 110;
      const headScale = 23; // px per meter of head

      // Draw pipe fill
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const y = midY - halfWidth(x, r1, r2);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      for (let x = W; x >= 0; x -= 6) {
        ctx.lineTo(x, midY + halfWidth(x, r1, r2));
      }
      ctx.closePath();
      ctx.fillStyle = c.waterFill;
      ctx.fill();

      // Update & draw particles
      ctx.fillStyle = c.primary;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const hwX = halfWidth(d.x, r1, r2);
        const dX = d1 + (d2 - d1) * Math.exp(-Math.pow((d.x - 230) / 72, 2));
        const vX = v1 * Math.pow(d1 / dX, 2);
        d.x += vX * 42 * dt;
        if (d.x > W) d.x -= W;
        const y = midY + d.lane * (hwX - 5);
        ctx.beginPath();
        ctx.arc(d.x, y, 2.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw pipe walls
      ctx.strokeStyle = c.wall;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const y = midY - halfWidth(x, r1, r2);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const y = midY + halfWidth(x, r1, r2);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Compute EGL & HGL
      const egl0 = p1 / gamma + (v1 * v1) / (2 * G);
      function headsAt(x) {
        const loss = hw * (x / W);
        const dX = d1 + (d2 - d1) * Math.exp(-Math.pow((x - 230) / 72, 2));
        const vX = v1 * Math.pow(d1 / dX, 2);
        const egl = egl0 - loss;
        const hgl = egl - (vX * vX) / (2 * G);
        return { egl: egl, hgl: hgl };
      }
      function yHead(h) { return Math.max(12, Math.min(midY + 55, midY - h * headScale)); }

      // 3 piezometer tubes at x = 75, 230, 395
      [75, 230, 395].forEach(function (px, idx) {
        const topWall = midY - halfWidth(px, r1, r2);
        const hd = headsAt(px);
        const yw = yHead(hd.hgl);
        ctx.fillStyle = c.panel;
        ctx.fillRect(px - 6, 16, 12, topWall - 14);
        ctx.fillStyle = hd.hgl < 0 ? 'rgba(186,37,50,0.28)' : c.waterFill;
        if (yw < topWall) ctx.fillRect(px - 5, yw, 10, topWall - yw + 2);
        ctx.strokeStyle = c.wall;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(px - 6, 16); ctx.lineTo(px - 6, topWall);
        ctx.moveTo(px + 6, 16); ctx.lineTo(px + 6, topWall);
        ctx.stroke();
        ctx.fillStyle = c.ink;
        ctx.font = 'bold 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('(' + (idx + 1) + ')', px, midY + halfWidth(px, r1, r2) + 16);
      });

      // EGL line (crimson dashed)
      ctx.save();
      ctx.strokeStyle = c.crimson;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const y = yHead(headsAt(x).egl);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // HGL line (teal solid)
      ctx.strokeStyle = c.teal;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 6) {
        const y = yHead(headsAt(x).hgl);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Legend
      ctx.textAlign = 'left';
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillStyle = c.crimson;
      ctx.fillText('--- EGL (z + p/γ + V²/2g)', 12, 16);
      ctx.fillStyle = c.teal;
      ctx.fillText('─── HGL (z + p/γ)', 12, 30);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    activeCleanups.push(function () { cancelAnimationFrame(rafId); });
  }

  /* ------------------------------------------------------------------------
     LAB 6: DÒNG TRƯỢT COUETTE (Độ nhớt Newton)
     ------------------------------------------------------------------------ */
  function mountCouette(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge primary">Lab 6</span> Dòng trượt Couette — Định luật Newton về độ nhớt</div>' +
          '<div class="btn-row">' +
            '<button class="btn btn-sm" data-mu="0.001">Nước (0,001)</button>' +
            '<button class="btn btn-sm" data-mu="0.1">Dầu nhẹ (0,1)</button>' +
            '<button class="btn btn-sm" data-mu="0.9">Dầu đặc (0,9)</button>' +
          '</div>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<canvas data-cv aria-label="Mô phỏng dòng trượt Couette"></canvas>' +
            '<div class="lab-caption">Điều kiện không trượt: lớp sát đáy u(0) = 0, lớp sát bản trên u(h) = U. Gradient vận tốc tuyến tính!</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            slider('U', 'Vận tốc bản trên U', 0.2, 4.0, 0.1, 1.5, 'm/s') +
            slider('h', 'Khe hở h', 1, 20, 1, 5, 'mm') +
            slider('mu', 'Độ nhớt động lực μ', 0.001, 1.2, 0.01, 0.1, 'Pa·s') +
            '<div class="readout-grid">' +
              readout('grad', 'Gradient du/dy = U/h', '300 s⁻¹', 'teal') +
              readout('tau', 'Ứng suất cắt τ = μU/h', '30,0 Pa', 'accent') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const cv = el.querySelector('[data-cv]');
    const W = 440, H = 220;
    const ctx = setupCanvasDPR(cv, W, H);
    let offset = 0;
    let rafId = 0;
    let lastT = performance.now();

    el.querySelectorAll('[data-mu]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        el.querySelector('[data-in="mu"]').value = btn.getAttribute('data-mu');
      });
    });

    function tick(now) {
      const dt = Math.min(0.04, (now - lastT) / 1000);
      lastT = now;

      const U = parseFloat(el.querySelector('[data-in="U"]').value);
      const h_mm = parseFloat(el.querySelector('[data-in="h"]').value);
      const mu = parseFloat(el.querySelector('[data-in="mu"]').value);
      const h = h_mm * 0.001;
      const grad = U / h;
      const tau = mu * grad;

      el.querySelector('[data-lbl="U"]').textContent = fmt(U, 1) + ' m/s';
      el.querySelector('[data-lbl="h"]').textContent = fmt(h_mm, 0) + ' mm';
      el.querySelector('[data-lbl="mu"]').textContent = mu < 0.01 ? fmt(mu, 3) + ' Pa·s' : fmt(mu, 2) + ' Pa·s';
      el.querySelector('[data-out="grad"]').textContent = fmt(grad, 0) + ' s⁻¹';
      el.querySelector('[data-out="tau"]').textContent = fmt(tau, 2) + ' Pa (N/m²)';

      offset = (offset + U * 55 * dt) % 40;
      const c = palette();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      const gapPx = 48 + h_mm * 5.2;
      const botY = 186;
      const topY = botY - gapPx;

      // Fluid fill (tint by viscosity)
      ctx.fillStyle = mu > 0.05 ? 'rgba(241, 208, 122, 0.45)' : c.waterFill;
      ctx.fillRect(24, topY, W - 48, gapPx);

      // Shearing fluid particles
      ctx.fillStyle = c.primary;
      const rows = 6;
      for (let r = 0; r <= rows; r++) {
        const frac = r / rows; // 0 at bottom, 1 at top
        const y = botY - frac * gapPx;
        for (let x = 24; x < W - 24; x += 40) {
          const px = 24 + ((x - 24 + offset * frac) % (W - 48));
          ctx.beginPath();
          ctx.arc(px, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Linear velocity profile in center
      const x0 = 155;
      const maxArrow = 25 + U * 32;
      ctx.strokeStyle = c.crimson;
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x0, botY); ctx.lineTo(x0, topY); ctx.stroke();
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(x0, botY); ctx.lineTo(x0 + maxArrow, topY); ctx.stroke();
      ctx.setLineDash([]);
      for (let r = 1; r <= 5; r++) {
        const frac = r / 5;
        const y = botY - frac * gapPx;
        const len = frac * maxArrow;
        ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + len, y); ctx.stroke();
        ctx.fillStyle = c.crimson;
        ctx.beginPath();
        ctx.moveTo(x0 + len, y);
        ctx.lineTo(x0 + len - 6, y - 3);
        ctx.lineTo(x0 + len - 6, y + 3);
        ctx.closePath(); ctx.fill();
      }

      // Bottom fixed plate
      ctx.fillStyle = c.wallFill;
      ctx.fillRect(16, botY, W - 32, 14);
      ctx.strokeStyle = c.wall;
      ctx.lineWidth = 2;
      ctx.strokeRect(16, botY, W - 32, 14);
      ctx.fillStyle = c.muted;
      ctx.font = 'bold 10.5px sans-serif';
      ctx.fillText('Bản cố định (u = 0)', 24, botY + 26);

      // Top moving plate
      ctx.fillStyle = c.primary;
      ctx.fillRect(16, topY - 12, W - 32, 12);
      ctx.fillStyle = c.ink;
      ctx.fillText('Bản chuyển động → U = ' + fmt(U, 1) + ' m/s', 24, topY - 18);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    activeCleanups.push(function () { cancelAnimationFrame(rafId); });
  }

  /* ------------------------------------------------------------------------
     MINI LAB 7: PHÂN TÁCH REYNOLDS V(t) = V̄ + V'(t)
     ------------------------------------------------------------------------ */
  function mountTurbulence(el) {
    el.innerHTML =
      '<div class="card" style="padding:14px 16px">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">' +
          '<strong style="font-size:0.9rem">Minh họa tương tác: Phân tách Reynolds V(t) = V̄ + V\'(t)</strong>' +
          '<div class="btn-row">' +
            '<button class="btn btn-sm btn-soft" data-mode="steady">Rối ổn định (V̄ = const)</button>' +
            '<button class="btn btn-sm" data-mode="unsteady">Rối không ổn định (V̄ = f(t))</button>' +
          '</div>' +
        '</div>' +
        '<svg viewBox="0 0 560 155" data-svg style="width:100%;height:auto;border-radius:8px"></svg>' +
        '<div style="max-width:320px;margin-top:6px">' +
          slider('amp', 'Cường độ dao động rối V\'', 0, 1.0, 0.05, 0.45, 'm/s') +
        '</div>' +
      '</div>';

    const svg = el.querySelector('[data-svg]');
    let mode = 'steady';
    // Deterministic pseudo-random noise
    const noise = [];
    let seed = 42;
    for (let i = 0; i <= 140; i++) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const r = seed / 4294967296 - 0.5;
      noise.push(r * 1.4 + 0.35 * Math.sin(i * 0.7) + 0.25 * Math.cos(i * 1.9));
    }

    function update() {
      const amp = parseFloat(el.querySelector('[data-in="amp"]').value);
      el.querySelector('[data-lbl="amp"]').textContent = fmt(amp, 2) + ' m/s';
      const c = palette();
      let out = '<rect x="0" y="0" width="560" height="155" fill="' + c.bg + '" rx="8"/>';
      const lx = 36, rx = 540, ty = 16, by = 132;
      out += '<line x1="' + lx + '" y1="' + ty + '" x2="' + lx + '" y2="' + by + '" stroke="' + c.wall + '" stroke-width="1.5"/>';
      out += '<line x1="' + lx + '" y1="' + by + '" x2="' + rx + '" y2="' + by + '" stroke="' + c.wall + '" stroke-width="1.5"/>';

      let meanPts = '', instPts = '';
      for (let i = 0; i <= 140; i++) {
        const u = i / 140;
        const x = lx + u * (rx - lx);
        const vMean = mode === 'steady' ? 1.5 : 0.8 + 1.3 * Math.sin(u * Math.PI * 0.85) + 0.25 * u;
        const vInst = vMean + noise[i] * amp;
        const ym = by - (vMean / 3.0) * (by - ty);
        const yi = by - (vInst / 3.0) * (by - ty);
        meanPts += x.toFixed(1) + ',' + ym.toFixed(1) + ' ';
        instPts += x.toFixed(1) + ',' + yi.toFixed(1) + ' ';
      }
      out += '<polyline points="' + instPts + '" fill="none" stroke="' + c.primary + '" stroke-width="1.6"/>';
      out += '<polyline points="' + meanPts + '" fill="none" stroke="' + c.crimson + '" stroke-width="2.6"/>';
      out += '<text x="' + (lx + 10) + '" y="' + (ty + 14) + '" font-size="10.5" font-weight="700" fill="' + c.primary + '">─── V(t) tức thời (Navier–Stokes)</text>';
      out += '<text x="' + (lx + 215) + '" y="' + (ty + 14) + '" font-size="10.5" font-weight="700" fill="' + c.crimson + '">─── V̄(t) trung bình (Reynolds)</text>';
      out += '<text x="' + (rx - 4) + '" y="' + (by + 15) + '" text-anchor="end" font-size="10.5" fill="' + c.muted + '">Thời gian t</text>';
      out += '<text x="12" y="' + (ty + 10) + '" font-size="10.5" fill="' + c.muted + '">V</text>';
      svg.innerHTML = out;
    }

    el.querySelectorAll('[data-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-mode');
        el.querySelectorAll('[data-mode]').forEach(function (b) { b.className = 'btn btn-sm'; });
        btn.className = 'btn btn-sm btn-soft';
        update();
      });
    });
    el.addEventListener('input', update);
    const onTheme = function () { update(); };
    document.addEventListener('fm:theme', onTheme);
    activeCleanups.push(function () { document.removeEventListener('fm:theme', onTheme); });
    update();
  }

  /* ------------------------------------------------------------------------
     LAB 7: MÔ PHỎNG SÓNG LŨ SAINT-VENANT 1D BẰNG SAI PHÂN HỮU HẠN (FDM)
     ------------------------------------------------------------------------ */
  function mountSVFDM(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge indigo">Lab 7</span> Sai phân hữu hạn Saint-Venant 1D — Kiểm chứng CFL</div>' +
          '<span class="badge teal" data-out="badge">Ổn định (Cr ≤ 1)</span>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-stage">' +
            '<canvas data-cv aria-label="Mô phỏng sóng Saint-Venant 1D bằng sai phân hữu hạn"></canvas>' +
            '<div class="btn-row" style="margin-top:10px;justify-content:center">' +
              '<button class="btn btn-sm btn-primary" data-act="play">▶ Chạy</button>' +
              '<button class="btn btn-sm" data-act="step">+1 bước Δt</button>' +
              '<button class="btn btn-sm" data-act="reset">↺ Đặt lại</button>' +
              '<button class="btn btn-sm btn-soft" data-act="safe">Cr ≈ 0,75</button>' +
              '<button class="btn btn-sm" style="color:var(--crimson);border-color:var(--crimson)" data-act="blow">Thử Cr &gt; 1 (nổ!)</button>' +
            '</div>' +
            '<div class="lab-caption" data-warn>Đường nét đứt: mực nước ban đầu t = 0. Hãy thử so sánh Lax–Friedrichs, MacCormack và FTCS!</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            '<div class="ctrl-row">' +
              '<label class="ctrl-head"><span>Sơ đồ sai phân hữu hạn</span></label>' +
              '<select class="ctrl-select" data-in="scheme">' +
                '<option value="lf">Lax–Friedrichs (ổn định khi Cr ≤ 1)</option>' +
                '<option value="mc">MacCormack (bậc 2, ít mòn đỉnh)</option>' +
                '<option value="ftcs">FTCS (KHÔNG ổn định với sóng!)</option>' +
              '</select>' +
            '</div>' +
            '<div class="ctrl-row">' +
              '<label class="ctrl-head"><span>Điều kiện ban đầu</span></label>' +
              '<select class="ctrl-select" data-in="ic">' +
                '<option value="gauss">Sóng lũ hình chuông (tách 2 phía)</option>' +
                '<option value="dam">Đập vỡ nhẹ (sóng vỡ + sóng dãn)</option>' +
              '</select>' +
            '</div>' +
            '<div class="ctrl-row">' +
              '<label class="ctrl-head"><span>Bước không gian Δx (kênh L = 1000 m)</span></label>' +
              '<select class="ctrl-select" data-in="dx">' +
                '<option value="20">20 m (51 nút)</option>' +
                '<option value="25" selected>25 m (41 nút)</option>' +
                '<option value="50">50 m (21 nút)</option>' +
              '</select>' +
            '</div>' +
            slider('dt', 'Bước thời gian Δt', 0.5, 8.0, 0.25, 2.5, 's') +
            slider('h0', 'Độ sâu nền h₀', 1.0, 6.0, 0.5, 4.0, 'm') +
            '<div class="readout-grid">' +
              readout('cr', 'Số Courant Cr', '0,66', 'teal') +
              readout('dtmax', 'Giới hạn Δt_max', '3,78 s', '') +
              readout('time', 'Thời gian t (bước n)', '0,0 s (n=0)', 'accent') +
              readout('cwave', 'Tốc độ sóng c = √gh₀', '6,26 m/s', '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const cv = el.querySelector('[data-cv]');
    const W = 490, H = 265;
    const ctx = setupCanvasDPR(cv, W, H);
    const L = 1000;

    let h = [], q = [], hInit = [];
    let stepN = 0, simT = 0, running = false, blown = false;
    let accum = 0, lastNow = performance.now(), rafId = 0;

    function getParams() {
      return {
        scheme: el.querySelector('[data-in="scheme"]').value,
        ic: el.querySelector('[data-in="ic"]').value,
        dx: parseFloat(el.querySelector('[data-in="dx"]').value),
        dt: parseFloat(el.querySelector('[data-in="dt"]').value),
        h0: parseFloat(el.querySelector('[data-in="h0"]').value)
      };
    }

    function reset() {
      const pr = getParams();
      const N = Math.round(L / pr.dx) + 1;
      h = new Array(N);
      q = new Array(N);
      hInit = new Array(N);
      for (let i = 0; i < N; i++) {
        const x = i * pr.dx;
        if (pr.ic === 'gauss') {
          h[i] = pr.h0 + 0.85 * Math.exp(-Math.pow((x - 500) / 85, 2));
        } else {
          h[i] = x < 450 ? pr.h0 + 1.0 : pr.h0;
        }
        q[i] = 0;
        hInit[i] = h[i];
      }
      stepN = 0;
      simT = 0;
      blown = false;
      running = false;
      el.querySelector('[data-act="play"]').textContent = '▶ Chạy';
      el.querySelector('[data-warn]').textContent = 'Đường nét đứt: mực nước ban đầu t = 0. So sánh Lax–Friedrichs, MacCormack và FTCS!';
      el.querySelector('[data-warn]').style.color = '';
      draw();
    }

    function flux(hi, qi) {
      const hs = Math.max(hi, 0.02);
      return (qi * qi) / hs + 0.5 * G * hi * hi;
    }

    function applyBC(ha, qa) {
      const n = ha.length;
      ha[0] = ha[1]; qa[0] = qa[1];
      ha[n - 1] = ha[n - 2]; qa[n - 1] = qa[n - 2];
    }

    function advanceOne() {
      if (blown) return;
      const pr = getParams();
      const n = h.length;
      const r = pr.dt / pr.dx;
      const hn = h.slice();
      const qn = q.slice();

      if (pr.scheme === 'lf') {
        for (let i = 1; i < n - 1; i++) {
          hn[i] = 0.5 * (h[i + 1] + h[i - 1]) - 0.5 * r * (q[i + 1] - q[i - 1]);
          qn[i] = 0.5 * (q[i + 1] + q[i - 1]) - 0.5 * r * (flux(h[i + 1], q[i + 1]) - flux(h[i - 1], q[i - 1]));
        }
        applyBC(hn, qn);
      } else if (pr.scheme === 'ftcs') {
        for (let i = 1; i < n - 1; i++) {
          hn[i] = h[i] - 0.5 * r * (q[i + 1] - q[i - 1]);
          qn[i] = q[i] - 0.5 * r * (flux(h[i + 1], q[i + 1]) - flux(h[i - 1], q[i - 1]));
        }
        applyBC(hn, qn);
      } else {
        // MacCormack predictor-corrector
        const hp = h.slice(), qp = q.slice();
        for (let i = 0; i < n - 1; i++) {
          hp[i] = h[i] - r * (q[i + 1] - q[i]);
          qp[i] = q[i] - r * (flux(h[i + 1], q[i + 1]) - flux(h[i], q[i]));
        }
        hp[n - 1] = hp[n - 2]; qp[n - 1] = qp[n - 2];
        for (let i = 1; i < n - 1; i++) {
          hn[i] = 0.5 * (h[i] + hp[i] - r * (qp[i] - qp[i - 1]));
          qn[i] = 0.5 * (q[i] + qp[i] - r * (flux(hp[i], qp[i]) - flux(hp[i - 1], qp[i - 1])));
        }
        applyBC(hn, qn);
      }

      for (let i = 0; i < n; i++) {
        if (!isFinite(hn[i]) || hn[i] > pr.h0 + 3.2 || hn[i] < 0.05) {
          blown = true;
          running = false;
          el.querySelector('[data-act="play"]').textContent = '▶ Chạy';
          const w = el.querySelector('[data-warn]');
          w.textContent = '💥 MẤT ỔN ĐỊNH SỐ (blow-up) tại bước n = ' + (stepN + 1) + '! Hãy giảm Δt (để Cr ≤ 1) hoặc đổi sang Lax–Friedrichs / MacCormack.';
          w.style.color = 'var(--crimson)';
          break;
        }
      }
      if (!blown) {
        h = hn; q = qn;
        stepN++;
        simT += pr.dt;
      }
    }

    function draw() {
      const pr = getParams();
      el.querySelector('[data-lbl="dt"]').textContent = fmt(pr.dt, 2) + ' s';
      el.querySelector('[data-lbl="h0"]').textContent = fmt(pr.h0, 1) + ' m';

      let maxSpd = Math.sqrt(G * pr.h0);
      for (let i = 0; i < h.length; i++) {
        const hs = Math.max(h[i], 0.05);
        const spd = Math.abs(q[i] / hs) + Math.sqrt(G * hs);
        if (spd > maxSpd) maxSpd = spd;
      }
      const cr = maxSpd * pr.dt / pr.dx;
      const dtMax = pr.dx / maxSpd;

      const crEl = el.querySelector('[data-out="cr"]');
      crEl.textContent = fmt(cr, 2);
      crEl.className = 'readout-v ' + (cr > 1 ? 'crimson' : 'teal');
      el.querySelector('[data-out="dtmax"]').textContent = fmt(dtMax, 2) + ' s';
      el.querySelector('[data-out="time"]').textContent = fmt(simT, 1) + ' s (n=' + stepN + ')';
      el.querySelector('[data-out="cwave"]').textContent = fmt(Math.sqrt(G * pr.h0), 2) + ' m/s';

      const badge = el.querySelector('[data-out="badge"]');
      if (blown) {
        badge.className = 'badge crimson'; badge.textContent = '💥 Đã mất ổn định!';
      } else if (pr.scheme === 'ftcs') {
        badge.className = 'badge crimson'; badge.textContent = '⚠ FTCS: không ổn định!';
      } else if (cr > 1) {
        badge.className = 'badge crimson'; badge.textContent = '⚠ Vi phạm CFL (Cr > 1)!';
      } else {
        badge.className = 'badge teal'; badge.textContent = '✓ Thỏa CFL (Cr ≤ 1)';
      }

      const c = palette();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      const lx = 40, rx = W - 18, ty = 22, by = H - 32;
      const yMax = pr.h0 + 2.1;
      function mapX(i) { return lx + (i / (h.length - 1)) * (rx - lx); }
      function mapY(hv) { return by - Math.max(-0.4, Math.min(yMax + 0.5, hv)) / yMax * (by - ty); }

      // Grid lines
      ctx.strokeStyle = c.grid; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let g = 1; g <= Math.floor(yMax); g++) {
        const y = mapY(g);
        ctx.moveTo(lx, y); ctx.lineTo(rx, y);
      }
      ctx.stroke();

      // Water fill
      ctx.beginPath();
      ctx.moveTo(lx, by);
      for (let i = 0; i < h.length; i++) ctx.lineTo(mapX(i), mapY(h[i]));
      ctx.lineTo(rx, by);
      ctx.closePath();
      ctx.fillStyle = c.waterFill;
      ctx.fill();

      // Initial profile dashed
      ctx.save();
      ctx.strokeStyle = c.muted; ctx.lineWidth = 1.3; ctx.setLineDash([4, 4]);
      ctx.beginPath();
      for (let i = 0; i < hInit.length; i++) {
        const x = mapX(i), y = mapY(hInit[i]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Current surface + grid nodes
      ctx.strokeStyle = blown ? c.crimson : c.waterStroke;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i < h.length; i++) {
        const x = mapX(i), y = mapY(h[i]);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = blown ? c.crimson : c.primary;
      for (let i = 0; i < h.length; i++) {
        ctx.beginPath();
        ctx.arc(mapX(i), mapY(h[i]), 2.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Channel bed & axes
      ctx.strokeStyle = c.wall; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(lx, ty); ctx.lineTo(lx, by); ctx.lineTo(rx, by);
      ctx.stroke();

      ctx.fillStyle = c.muted; ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('0 m', lx, by + 16);
      ctx.fillText('500 m', (lx + rx) / 2, by + 16);
      ctx.fillText('1000 m (x)', rx - 16, by + 16);
      ctx.textAlign = 'right';
      ctx.fillText('0', lx - 6, by + 3);
      ctx.fillText(fmt(pr.h0, 0) + 'm', lx - 6, mapY(pr.h0) + 3);
      ctx.fillText('h', lx - 6, ty + 6);
    }

    el.querySelector('[data-act="play"]').addEventListener('click', function () {
      if (blown) reset();
      running = !running;
      this.textContent = running ? '⏸ Tạm dừng' : '▶ Chạy';
    });
    el.querySelector('[data-act="step"]').addEventListener('click', function () {
      running = false;
      el.querySelector('[data-act="play"]').textContent = '▶ Chạy';
      advanceOne();
      draw();
    });
    el.querySelector('[data-act="reset"]').addEventListener('click', reset);
    el.querySelector('[data-act="safe"]').addEventListener('click', function () {
      const pr = getParams();
      const dtSafe = Math.max(0.5, Math.min(8, Math.round((0.75 * pr.dx / Math.sqrt(G * (pr.h0 + 0.9))) * 4) / 4));
      el.querySelector('[data-in="dt"]').value = dtSafe;
      if (el.querySelector('[data-in="scheme"]').value === 'ftcs') el.querySelector('[data-in="scheme"]').value = 'lf';
      reset();
      running = true;
      el.querySelector('[data-act="play"]').textContent = '⏸ Tạm dừng';
    });
    el.querySelector('[data-act="blow"]').addEventListener('click', function () {
      const pr = getParams();
      const dtBad = Math.max(0.5, Math.min(8, Math.round((1.28 * pr.dx / Math.sqrt(G * (pr.h0 + 0.9))) * 4) / 4));
      el.querySelector('[data-in="dt"]').value = dtBad;
      reset();
      running = true;
      el.querySelector('[data-act="play"]').textContent = '⏸ Tạm dừng';
    });
    ['scheme', 'ic', 'dx', 'h0'].forEach(function (k) {
      el.querySelector('[data-in="' + k + '"]').addEventListener('change', reset);
    });
    el.querySelector('[data-in="dt"]').addEventListener('input', draw);

    function loop(now) {
      const dtReal = Math.min(0.1, (now - lastNow) / 1000);
      lastNow = now;
      if (running && !blown) {
        accum += dtReal;
        if (accum >= 0.09) {
          accum = 0;
          advanceOne();
          draw();
        }
      }
      rafId = requestAnimationFrame(loop);
    }

    const onTheme = function () { draw(); };
    document.addEventListener('fm:theme', onTheme);
    reset();
    rafId = requestAnimationFrame(loop);
    activeCleanups.push(function () {
      cancelAnimationFrame(rafId);
      document.removeEventListener('fm:theme', onTheme);
    });
  }

  /* ------------------------------------------------------------------------
     LAB 8: BỘ TÍNH & QUY ĐỔI CÁC LOẠI ENTHALPY (White §1.6, §3.6, §4.5)
     ------------------------------------------------------------------------ */
  function mountEnthalpy(el) {
    el.innerHTML =
      '<div class="lab-card">' +
        '<div class="lab-head">' +
          '<div class="lab-title"><span class="badge indigo">Công cụ đổi</span> Quy đổi các loại Enthalpy (Tĩnh • Hãm • Toàn phần • Cột áp • Đơn vị)</div>' +
          '<div class="btn-row">' +
            '<button class="btn btn-sm btn-soft" data-epreset="air">Mẫu: Không khí (200 m/s)</button>' +
            '<button class="btn btn-sm" data-epreset="water">Mẫu: Nước (10 m/s)</button>' +
          '</div>' +
        '</div>' +
        '<div class="lab-body">' +
          '<div class="lab-controls" style="border-right:1px solid var(--border);background:var(--surface)">' +
            '<div class="ctrl-row">' +
              '<label class="ctrl-head"><span>Loại môi chất</span></label>' +
              '<select class="ctrl-select" data-in="fluid">' +
                '<option value="air">Khí lý tưởng — Không khí (cₚ=1005, cᵥ=718, R=287, M=0,02897)</option>' +
                '<option value="water">Chất lỏng không nén — Nước (ρ=1000, c=4184, M=0,01802)</option>' +
              '</select>' +
            '</div>' +
            '<div class="grid-2" style="gap:8px">' +
              '<div><div class="readout-k">Nhiệt độ T (K)</div><input class="conv-input" type="number" step="any" data-in="T" value="300"></div>' +
              '<div><div class="readout-k">Áp suất tuyệt đối p (Pa)</div><input class="conv-input" type="number" step="any" data-in="p" value="101325"></div>' +
              '<div><div class="readout-k">Vận tốc V (m/s)</div><input class="conv-input" type="number" step="any" data-in="V" value="200"></div>' +
              '<div><div class="readout-k">Cao trình z (m)</div><input class="conv-input" type="number" step="any" data-in="z" value="0"></div>' +
              '<div><div class="readout-k">Khối lượng m (kg)</div><input class="conv-input" type="number" step="any" data-in="m" value="2"></div>' +
              '<div><div class="readout-k">Đơn vị hiển thị</div><select class="ctrl-select" data-in="unit"><option value="J">J/kg</option><option value="kJ" selected>kJ/kg</option><option value="kcal">kcal/kg</option><option value="btu">Btu/lbm</option></select></div>' +
            '</div>' +
            '<div class="lab-caption" style="text-align:left;margin-top:4px" data-out="note">Với khí lý tưởng (mốc 0 K): û = cᵥT, p/ρ = RT, h = cₚT = û + p/ρ.</div>' +
          '</div>' +
          '<div class="lab-controls">' +
            '<div class="readout-grid">' +
              readout('uhat', 'Nội năng riêng û', '—', '') +
              readout('pv', 'Công đẩy p/ρ', '—', '') +
              readout('h', 'Enthalpy tĩnh h = û + p/ρ', '—', 'accent') +
              readout('h0', 'Enthalpy hãm h₀ = h + V²/2', '—', 'teal') +
              readout('ht', 'Toàn phần h₀ + gz', '—', 'amber') +
              readout('T0', 'Nhiệt độ hãm T₀ / ρ', '—', '') +
              readout('Htot', 'Enthalpy tổng H = m·h', '—', '') +
              readout('hmol', 'Enthalpy mol h̄ = M·h', '—', '') +
            '</div>' +
            '<div class="readout" style="margin-top:4px">' +
              '<div class="readout-k">Quy đổi sang cột áp (h / g) &amp; động năng (V² / 2)</div>' +
              '<div class="readout-v" style="font-size:0.84rem" data-out="extra">—</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    const UF = {
      J: { f: 1, lbl: 'J/kg', d: 1 },
      kJ: { f: 1000, lbl: 'kJ/kg', d: 3 },
      kcal: { f: 4184, lbl: 'kcal/kg', d: 3 },
      btu: { f: 2326, lbl: 'Btu/lbm', d: 3 }
    };

    function num(k) { return parseFloat(el.querySelector('[data-in="' + k + '"]').value) || 0; }
    function set(k, v) { el.querySelector('[data-in="' + k + '"]').value = v; }
    function out(k, t) { el.querySelector('[data-out="' + k + '"]').textContent = t; }

    function update() {
      const fl = el.querySelector('[data-in="fluid"]').value;
      const uKey = el.querySelector('[data-in="unit"]').value;
      const uf = UF[uKey];
      const T = Math.max(1, num('T'));
      const p = Math.max(0, num('p'));
      const V = num('V');
      const z = num('z');
      const m = Math.max(0, num('m'));

      let rho, uhat, pv, h, cp, M, note;
      if (fl === 'air') {
        const R = 287, cv = 718;
        cp = 1005; M = 0.02897;
        rho = p / (R * T);
        uhat = cv * T;
        pv = R * T;
        h = uhat + pv; // = cp * T
        note = 'Khí lý tưởng (mốc 0 K): û = cᵥT, p/ρ = RT, h = cₚT = k·û (k = 1,4).';
      } else {
        rho = 1000; cp = 4184; M = 0.01802;
        uhat = cp * (T - 273.15); // mốc 0 °C (điểm ba của nước)
        pv = p / rho;
        h = uhat + pv;
        note = 'Nước không nén (mốc 0 °C = 273,15 K): û = c(T − 273,15), h = û + p/ρ (cộng thêm p/ρ!).';
      }
      const ke = 0.5 * V * V;
      const h0 = h + ke;
      const ht = h0 + G * z;
      const T0 = T + ke / cp;
      const fVal = function (j) { return fmt(j / uf.f, uf.d) + ' ' + uf.lbl; };

      out('uhat', fVal(uhat));
      out('pv', fVal(pv));
      out('h', fVal(h));
      out('h0', fVal(h0));
      out('ht', fVal(ht));
      out('T0', 'T₀ = ' + fmt(T0, 2) + ' K | ρ = ' + fmt(rho, 2));
      out('Htot', fmt(m * h / 1000, 2) + ' kJ');
      out('hmol', fmt(M * h / 1000, 3) + ' kJ/mol');
      out('extra', 'h/g = ' + fmt(h / G, 1) + ' m  |  V²/2 = ' + fmt(ke / 1000, 3) + ' kJ/kg (' + fmt(ke, 0) + ' J/kg)');
      out('note', note);
    }

    el.addEventListener('input', update);
    el.addEventListener('change', update);
    el.querySelector('[data-epreset="air"]').addEventListener('click', function () {
      set('fluid', 'air'); set('T', 300); set('p', 101325); set('V', 200); set('z', 0); set('m', 2); set('unit', 'kJ');
      update();
    });
    el.querySelector('[data-epreset="water"]').addEventListener('click', function () {
      set('fluid', 'water'); set('T', 293.15); set('p', 300000); set('V', 10); set('z', 20); set('m', 1); set('unit', 'J');
      update();
    });
    update();
  }

  /* ---- UI helpers ---- */
  function slider(key, label, min, max, step, val, unit) {
    return '<div class="ctrl-row">' +
      '<div class="ctrl-head"><span>' + label + '</span><strong data-lbl="' + key + '">' + val + ' ' + unit + '</strong></div>' +
      '<input type="range" data-in="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '">' +
      '</div>';
  }
  function readout(key, label, init, cls) {
    return '<div class="readout">' +
      '<div class="readout-k">' + label + '</div>' +
      '<div class="readout-v ' + (cls || '') + '" data-out="' + key + '">' + init + '</div>' +
      '</div>';
  }

  const MOUNTERS = {
    utube: mountUtube,
    gate: mountGate,
    atm: mountAtm,
    flow2d: mountFlow2D,
    venturi: mountVenturi,
    couette: mountCouette,
    turbulence: mountTurbulence,
    svfdm: mountSVFDM,
    enthalpy: mountEnthalpy
  };

  function mountLabs(container) {
    const nodes = container.querySelectorAll('[data-lab]');
    nodes.forEach(function (el) {
      const name = el.getAttribute('data-lab');
      if (MOUNTERS[name]) MOUNTERS[name](el);
    });
  }

  root.FM = root.FM || {};
  root.FM.mountLabs = mountLabs;
  root.FM.destroyLabs = destroyLabs;
})(typeof window !== 'undefined' ? window : global);
