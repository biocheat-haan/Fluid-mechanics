/* ==========================================================================
   theory-deep.js — Deep theory blocks, full derivations & inline SVG diagrams
   Includes: N-S 3D derivation, RANS derivation, Saint-Venant 1D/2D, and
   full Finite Difference Method (FDM) for Saint-Venant (FTCS, Lax-Friedrichs,
   Upwind, Preissmann 4-point box, CFL, Froude BCs, 2D staggered grid).
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  /* ---------------- Reusable Crisp SVG Technical Diagrams ---------------- */
  function svgCubeNS() {
    return (
      '<figure class="diagram-fig">' +
      '<svg viewBox="0 0 640 245" xmlns="http://www.w3.org/2000/svg" aria-label="Phân tố thể tích khống chế 3D ABCDEFGH">' +
        '<defs>' +
          '<marker id="da" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#0066a4"/></marker>' +
          '<marker id="dr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#ba2532"/></marker>' +
          '<marker id="dt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#008275"/></marker>' +
          '<marker id="dk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1L10 5L0 9z" fill="#334155"/></marker>' +
        '</defs>' +
        '<rect width="640" height="245" fill="#ffffff" rx="8"/>' +
        // Left: Continuity / Pressure cube ABCDEFGH
        '<text x="155" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0e2036">(a) Thông lượng &amp; Áp lực theo trục Ox</text>' +
        // Axes
        '<line x1="42" y1="196" x2="108" y2="196" stroke="#334155" stroke-width="1.5" marker-end="url(#dk)"/>' +
        '<line x1="42" y1="196" x2="42" y2="150" stroke="#334155" stroke-width="1.5" marker-end="url(#dk)"/>' +
        '<line x1="42" y1="196" x2="18" y2="220" stroke="#334155" stroke-width="1.5" marker-end="url(#dk)"/>' +
        '<text x="112" y="200" font-size="11" font-weight="700" fill="#334155">x</text>' +
        '<text x="38" y="146" font-size="11" font-weight="700" fill="#334155">z</text>' +
        '<text x="10" y="228" font-size="11" font-weight="700" fill="#334155">y</text>' +
        // Back face (dashed): B(148,148), C(148,68), G(238,68), H(238,148)
        '<rect x="148" y="68" width="90" height="80" fill="#e8f3fc" fill-opacity="0.55" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>' +
        // Front face: A(114,182), D(114,102), F(204,102), E(204,182)
        '<rect x="114" y="102" width="90" height="80" fill="#cde7f9" fill-opacity="0.45" stroke="#0e2036" stroke-width="2"/>' +
        // Left shaded face ABCD
        '<polygon points="114,182 148,148 148,68 114,102" fill="#0066a4" fill-opacity="0.16" stroke="#0e2036" stroke-width="1.6"/>' +
        // Right shaded face EFGH
        '<polygon points="204,182 238,148 238,68 204,102" fill="#0066a4" fill-opacity="0.16" stroke="#0e2036" stroke-width="1.6"/>' +
        // Top edges
        '<line x1="114" y1="102" x2="148" y2="68" stroke="#0e2036" stroke-width="2"/>' +
        '<line x1="204" y1="102" x2="238" y2="68" stroke="#0e2036" stroke-width="2"/>' +
        '<line x1="148" y1="68" x2="238" y2="68" stroke="#0e2036" stroke-width="2"/>' +
        '<line x1="204" y1="182" x2="238" y2="148" stroke="#0e2036" stroke-width="2"/>' +
        // Vertices
        '<text x="103" y="188" font-size="10.5" font-weight="700" fill="#0e2036">A</text>' +
        '<text x="151" y="144" font-size="10" fill="#475569">B</text>' +
        '<text x="142" y="62" font-size="10.5" font-weight="700" fill="#0e2036">C</text>' +
        '<text x="103" y="102" font-size="10.5" font-weight="700" fill="#0e2036">D</text>' +
        '<text x="205" y="196" font-size="10.5" font-weight="700" fill="#0e2036">E</text>' +
        '<text x="198" y="96" font-size="10.5" font-weight="700" fill="#0e2036">F</text>' +
        '<text x="242" y="66" font-size="10.5" font-weight="700" fill="#0e2036">G</text>' +
        '<text x="243" y="152" font-size="10.5" font-weight="700" fill="#0e2036">H</text>' +
        // Edge lengths
        '<text x="158" y="197" text-anchor="middle" font-size="11" font-weight="700" fill="#0066a4">dx</text>' +
        '<text x="232" y="172" font-size="11" font-weight="700" fill="#0066a4">dy</text>' +
        '<text x="100" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#0066a4">dz</text>' +
        // Left flux / pressure arrow
        '<line x1="72" y1="124" x2="128" y2="124" stroke="#0066a4" stroke-width="2.4" marker-end="url(#da)"/>' +
        '<text x="68" y="114" text-anchor="end" font-size="10.5" font-weight="700" fill="#0066a4">p · dydz</text>' +
        '<text x="68" y="129" text-anchor="end" font-size="9.5" fill="#475569">(hoặc ρu)</text>' +
        // Right pressure arrow (pushing inward!)
        '<line x1="278" y1="124" x2="224" y2="124" stroke="#ba2532" stroke-width="2.4" marker-end="url(#dr)"/>' +
        '<text x="242" y="109" font-size="10" font-weight="700" fill="#ba2532">(p + ∂p/∂x dx)</text>' +
        '<text x="252" y="140" font-size="9.5" fill="#ba2532">× dydz</text>' +
        // Gravity arrow
        '<line x1="176" y1="158" x2="176" y2="222" stroke="#008275" stroke-width="2.2" marker-end="url(#dt)"/>' +
        '<text x="182" y="220" font-size="10" font-weight="700" fill="#008275">Gz = −ρg dxdydz</text>' +

        // Divider
        '<line x1="335" y1="18" x2="335" y2="228" stroke="#cbd5e1" stroke-dasharray="4 4"/>' +

        // Right: Viscous stress tensor along Ox
        '<text x="488" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#0e2036">(b) Ứng suất nhớt tác dụng theo Ox</text>' +
        '<rect x="442" y="86" width="94" height="82" fill="#fef2e4" fill-opacity="0.55" stroke="#0e2036" stroke-width="2"/>' +
        // Normal sigma_xx
        '<line x1="442" y1="127" x2="392" y2="127" stroke="#0066a4" stroke-width="2.2" marker-end="url(#da)"/>' +
        '<text x="387" y="131" text-anchor="end" font-size="11" font-weight="700" fill="#0066a4">σₓₓ</text>' +
        '<line x1="536" y1="127" x2="588" y2="127" stroke="#0066a4" stroke-width="2.2" marker-end="url(#da)"/>' +
        '<text x="546" y="114" font-size="10" font-weight="700" fill="#0066a4">σₓₓ + ∂σₓₓ/∂x dx</text>' +
        // Top shear tau_zx + d/dz
        '<line x1="464" y1="78" x2="520" y2="78" stroke="#ba2532" stroke-width="2.2" marker-end="url(#dr)"/>' +
        '<text x="489" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ba2532">τ_zx + (∂τ_zx/∂z) dz</text>' +
        // Bottom shear tau_zx
        '<line x1="514" y1="176" x2="462" y2="176" stroke="#ba2532" stroke-width="2.2" marker-end="url(#dr)"/>' +
        '<text x="489" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ba2532">τ_zx</text>' +
        // Note for front/back tau_yx placed cleanly below the box
        '<text x="489" y="131" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e2036">dx · dy · dz</text>' +
        '<text x="489" y="213" text-anchor="middle" font-size="10" font-weight="700" fill="#008275">Mặt ⊥ Oy: τ_yx và τ_yx + (∂τ_yx/∂y) dy</text>' +
        '<text x="489" y="230" text-anchor="middle" font-size="9.5" fill="#475569">Quy ước τᵢⱼ: i = pháp tuyến mặt, j = phương lực</text>' +
      '</svg>' +
      '<figcaption>Hình minh họa chuẩn thi: phân tố thể tích khống chế $dx\\,dy\\,dz$ để lập PT liên tục và Navier–Stokes (khớp Slide p.2–10).</figcaption>' +
      '</figure>'
    );
  }

  function svgRheology() {
    return (
      '<figure class="diagram-fig">' +
      '<svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" aria-label="Đồ thị lưu biến chất lỏng Newton và phi Newton">' +
        '<rect width="420" height="205" fill="#ffffff" rx="8"/>' +
        '<line x1="52" y1="172" x2="388" y2="172" stroke="#0e2036" stroke-width="1.8"/>' +
        '<line x1="52" y1="172" x2="52" y2="20" stroke="#0e2036" stroke-width="1.8"/>' +
        '<text x="385" y="190" text-anchor="end" font-size="11" font-weight="700" fill="#0e2036">Tốc độ biến dạng du/dy</text>' +
        '<text x="16" y="30" font-size="11" font-weight="700" fill="#0e2036">τ</text>' +
        // Bingham plastic
        '<line x1="52" y1="126" x2="290" y2="30" stroke="#6366f1" stroke-width="2.2" stroke-dasharray="5 3"/>' +
        '<text x="294" y="34" font-size="10" font-weight="700" fill="#4338ca">Bingham (kem đánh răng)</text>' +
        '<text x="46" y="129" text-anchor="end" font-size="9.5" fill="#4338ca">τ₀</text>' +
        // Pseudoplastic
        '<path d="M 52 172 Q 115 92 275 68" fill="none" stroke="#008275" stroke-width="2.2"/>' +
        '<text x="279" y="71" font-size="10" font-weight="700" fill="#008275">Giả dẻo (máu, sơn)</text>' +
        // Newtonian
        '<line x1="52" y1="172" x2="290" y2="104" stroke="#0066a4" stroke-width="2.8"/>' +
        '<text x="294" y="108" font-size="10.5" font-weight="800" fill="#0066a4">Newton (nước, khí, dầu)</text>' +
        // Dilatant
        '<path d="M 52 172 Q 195 166 285 130" fill="none" stroke="#c26510" stroke-width="2.2"/>' +
        '<text x="289" y="135" font-size="10" font-weight="700" fill="#c26510">Giãn nở (cát ướt, tinh bột)</text>' +
        // Inviscid
        '<line x1="52" y1="171" x2="270" y2="171" stroke="#ba2532" stroke-width="2.4"/>' +
        '<text x="274" y="164" font-size="9.5" font-weight="700" fill="#ba2532">Lý tưởng (μ = 0)</text>' +
      '</svg>' +
      '<figcaption>Quan hệ $\\tau$ – $du/dy$: chất lỏng Newton là đường thẳng đi qua gốc tọa độ với hệ số góc $\\mu$.</figcaption>' +
      '</figure>'
    );
  }

  function svgFDMStencils() {
    function node(x, y, fill, r) {
      return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 5.2) + '" fill="' + fill + '" stroke="#0e2036" stroke-width="1.6"/>';
    }
    return (
      '<figure class="diagram-fig">' +
      '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ lưới sai phân hữu hạn Stencil">' +
        '<rect width="680" height="185" fill="#ffffff" rx="8"/>' +

        // 1. FTCS
        '<g transform="translate(16,12)">' +
          '<rect width="150" height="156" rx="8" fill="#f8fbff" stroke="#d3dfec"/>' +
          '<text x="75" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#ba2532">1. FTCS (Hiện)</text>' +
          '<line x1="25" y1="54" x2="125" y2="54" stroke="#cbd5e1"/>' +
          '<line x1="25" y1="112" x2="125" y2="112" stroke="#cbd5e1"/>' +
          '<line x1="35" y1="112" x2="115" y2="112" stroke="#0066a4" stroke-width="2.4"/>' +
          '<line x1="75" y1="112" x2="75" y2="54" stroke="#ba2532" stroke-width="2.4"/>' +
          node(35, 112, '#0066a4') + node(75, 112, '#0066a4') + node(115, 112, '#0066a4') + node(75, 54, '#ba2532') +
          '<text x="35" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i−1</text>' +
          '<text x="75" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i</text>' +
          '<text x="115" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i+1</text>' +
          '<text x="18" y="115" text-anchor="end" font-size="9" fill="#475569">n</text>' +
          '<text x="20" y="57" text-anchor="end" font-size="8.5" fill="#475569">n+1</text>' +
          '<text x="75" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#ba2532">Không ổn định (sóng)</text>' +
        '</g>' +

        // 2. Lax-Friedrichs
        '<g transform="translate(182,12)">' +
          '<rect width="150" height="156" rx="8" fill="#f8fbff" stroke="#d3dfec"/>' +
          '<text x="75" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#0066a4">2. Lax–Friedrichs</text>' +
          '<line x1="25" y1="54" x2="125" y2="54" stroke="#cbd5e1"/>' +
          '<line x1="25" y1="112" x2="125" y2="112" stroke="#cbd5e1"/>' +
          '<line x1="35" y1="112" x2="75" y2="54" stroke="#0066a4" stroke-width="2.4"/>' +
          '<line x1="115" y1="112" x2="75" y2="54" stroke="#0066a4" stroke-width="2.4"/>' +
          '<line x1="35" y1="112" x2="115" y2="112" stroke="#008275" stroke-width="1.8" stroke-dasharray="3 2"/>' +
          node(35, 112, '#0066a4') + node(75, 112, '#e2e8f0', 4) + node(115, 112, '#0066a4') + node(75, 54, '#ba2532') +
          '<text x="35" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i−1</text>' +
          '<text x="75" y="129" text-anchor="middle" font-size="9" fill="#94a3b8">(trung bình)</text>' +
          '<text x="115" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i+1</text>' +
          '<text x="75" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#008275">Ổn định khi Cr ≤ 1</text>' +
        '</g>' +

        // 3. Upwind (u > 0)
        '<g transform="translate(348,12)">' +
          '<rect width="150" height="156" rx="8" fill="#f8fbff" stroke="#d3dfec"/>' +
          '<text x="75" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#c26510">3. Upwind (u &gt; 0)</text>' +
          '<line x1="25" y1="54" x2="125" y2="54" stroke="#cbd5e1"/>' +
          '<line x1="25" y1="112" x2="125" y2="112" stroke="#cbd5e1"/>' +
          '<line x1="35" y1="112" x2="75" y2="112" stroke="#c26510" stroke-width="2.4"/>' +
          '<line x1="75" y1="112" x2="75" y2="54" stroke="#ba2532" stroke-width="2.4"/>' +
          node(35, 112, '#0066a4') + node(75, 112, '#0066a4') + node(75, 54, '#ba2532') +
          '<text x="35" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i−1</text>' +
          '<text x="75" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i</text>' +
          '<text x="75" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#c26510">Lấy lùi theo chiều chảy</text>' +
        '</g>' +

        // 4. Preissmann 4-point implicit box
        '<g transform="translate(514,12)">' +
          '<rect width="150" height="156" rx="8" fill="#f8fbff" stroke="#d3dfec"/>' +
          '<text x="75" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#3f4eb0">4. Preissmann (Ẩn)</text>' +
          '<rect x="40" y="54" width="70" height="58" fill="#ebedfe" stroke="#3f4eb0" stroke-width="2"/>' +
          node(40, 112, '#0066a4') + node(110, 112, '#0066a4') + node(40, 54, '#ba2532') + node(110, 54, '#ba2532') +
          // Center point M(i+1/2, n+theta)
          '<circle cx="75" cy="76" r="4" fill="#3f4eb0"/>' +
          '<text x="75" y="69" text-anchor="middle" font-size="8.5" font-weight="700" fill="#3f4eb0">M (θΔt)</text>' +
          '<line x1="118" y1="76" x2="118" y2="112" stroke="#3f4eb0" stroke-width="1.2"/>' +
          '<text x="122" y="97" font-size="8.5" fill="#3f4eb0">θ</text>' +
          '<text x="40" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i</text>' +
          '<text x="110" y="129" text-anchor="middle" font-size="9.5" fill="#334155">i+1</text>' +
          '<text x="75" y="147" text-anchor="middle" font-size="9" font-weight="700" fill="#3f4eb0">Ổn định nếu 0,5 ≤ θ ≤ 1</text>' +
        '</g>' +
      '</svg>' +
      '<figcaption>Bốn mẫu lưới sai phân (stencil) trên mặt phẳng $(x, t)$: chấm xanh = đã biết tại $t^n$; chấm đỏ = ẩn cần tìm tại $t^{n+1}$.</figcaption>' +
      '</figure>'
    );
  }

  function svgStaggered2D() {
    return (
      '<figure class="diagram-fig">' +
      '<svg viewBox="0 0 380 185" xmlns="http://www.w3.org/2000/svg" aria-label="Lưới so le Arakawa C cho Saint-Venant 2D">' +
        '<rect width="380" height="185" fill="#ffffff" rx="8"/>' +
        '<rect x="115" y="42" width="140" height="100" fill="#e8f3fc" stroke="#0066a4" stroke-width="2"/>' +
        // h at center
        '<circle cx="185" cy="92" r="7" fill="#0066a4"/>' +
        '<text x="185" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#0066a4">hᵢ,ⱼ (tâm ô)</text>' +
        // u at vertical edges
        '<polygon points="107,86 123,92 107,98" fill="#ba2532"/>' +
        '<text x="102" y="96" text-anchor="end" font-size="10.5" font-weight="700" fill="#ba2532">u_{i−1/2, j}</text>' +
        '<polygon points="247,86 263,92 247,98" fill="#ba2532"/>' +
        '<text x="268" y="96" font-size="10.5" font-weight="700" fill="#ba2532">u_{i+1/2, j}</text>' +
        // v at horizontal edges
        '<polygon points="179,150 185,134 191,150" fill="#008275"/>' +
        '<text x="185" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#008275">v_{i, j−1/2}</text>' +
        '<polygon points="179,50 185,34 191,50" fill="#008275"/>' +
        '<text x="185" y="25" text-anchor="middle" font-size="10.5" font-weight="700" fill="#008275">v_{i, j+1/2}</text>' +
        // dx, dy
        '<text x="135" y="58" font-size="10" fill="#475569">Δx × Δy</text>' +
      '</svg>' +
      '<figcaption>Lưới so le 2D (Arakawa C): đặt $h$ ở tâm ô, $u$ ở cạnh đứng, $v$ ở cạnh ngang giúp cân bằng khối lượng chính xác và tránh dao động bàn cờ.</figcaption>' +
      '</figure>'
    );
  }

  function svgEnthalpyChain() {
    return (
      '<figure class="diagram-fig">' +
      '<svg viewBox="0 0 680 170" xmlns="http://www.w3.org/2000/svg" aria-label="Sơ đồ chuỗi chuyển đổi các loại enthalpy">' +
        '<defs>' +
          '<marker id="ea" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L10 5L0 9z" fill="#0066a4"/></marker>' +
        '</defs>' +
        '<rect width="680" height="170" fill="#ffffff" rx="8"/>' +
        '<text x="340" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0e2036">Chuỗi quy đổi năng lượng &amp; các loại Enthalpy riêng [J/kg]</text>' +

        '<rect x="16" y="42" width="122" height="72" rx="9" fill="#edf2f8" stroke="#64748b" stroke-width="1.8"/>' +
        '<text x="77" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Nội năng riêng</text>' +
        '<text x="77" y="85" text-anchor="middle" font-size="15" font-weight="800" fill="#0e2036">û</text>' +
        '<text x="77" y="103" text-anchor="middle" font-size="9" fill="#64748b">(khí LT: cᵥT)</text>' +

        '<line x1="140" y1="78" x2="184" y2="78" stroke="#0066a4" stroke-width="2.2" marker-end="url(#ea)"/>' +
        '<text x="162" y="68" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0066a4">+ p/ρ</text>' +
        '<text x="162" y="94" text-anchor="middle" font-size="8" fill="#64748b">công đẩy</text>' +

        '<rect x="188" y="42" width="132" height="72" rx="9" fill="#e3f1fb" stroke="#0066a4" stroke-width="2"/>' +
        '<text x="254" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#0066a4">Enthalpy tĩnh</text>' +
        '<text x="254" y="85" text-anchor="middle" font-size="14" font-weight="800" fill="#0e2036">h = û + p/ρ</text>' +
        '<text x="254" y="103" text-anchor="middle" font-size="9" fill="#0066a4">(khí LT: cₚT)</text>' +

        '<line x1="322" y1="78" x2="366" y2="78" stroke="#0066a4" stroke-width="2.2" marker-end="url(#ea)"/>' +
        '<text x="344" y="68" text-anchor="middle" font-size="9.5" font-weight="800" fill="#008275">+ V²/2</text>' +
        '<text x="344" y="94" text-anchor="middle" font-size="8" fill="#64748b">động năng</text>' +

        '<rect x="370" y="42" width="132" height="72" rx="9" fill="#e1f4f1" stroke="#008275" stroke-width="2"/>' +
        '<text x="436" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#008275">Enthalpy hãm (tổng)</text>' +
        '<text x="436" y="85" text-anchor="middle" font-size="14" font-weight="800" fill="#0e2036">h₀ = h + V²/2</text>' +
        '<text x="436" y="103" text-anchor="middle" font-size="9" fill="#008275">(khí LT: cₚT₀)</text>' +

        '<line x1="504" y1="78" x2="544" y2="78" stroke="#0066a4" stroke-width="2.2" marker-end="url(#ea)"/>' +
        '<text x="524" y="68" text-anchor="middle" font-size="9.5" font-weight="800" fill="#c26510">+ gz</text>' +
        '<text x="524" y="94" text-anchor="middle" font-size="8" fill="#64748b">thế năng</text>' +

        '<rect x="548" y="42" width="116" height="72" rx="9" fill="#fef2e4" stroke="#c26510" stroke-width="2"/>' +
        '<text x="606" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c26510">Enthalpy toàn phần</text>' +
        '<text x="606" y="85" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0e2036">h₀ + gz</text>' +
        '<text x="606" y="103" text-anchor="middle" font-size="8.5" fill="#c26510">(trong PT năng lượng)</text>' +

        '<rect x="16" y="128" width="648" height="29" rx="6" fill="#f8fbff" stroke="#d3dfec"/>' +
        '<text x="340" y="146" text-anchor="middle" font-size="9.8" font-weight="700" fill="#334155">Đổi quy mô từ h [J/kg]:   × m → H [J]   |   × M → h̄ [J/mol]   |   ÷ g → h/g [m cột áp]   |   chất lỏng: Δh = cΔT + Δp/ρ</text>' +
      '</svg>' +
      '<figcaption>Mối liên hệ trực tiếp giữa nội năng $\\hat{u}$, enthalpy tĩnh $h$, enthalpy hãm $h_0$ và enthalpy toàn phần có thế năng $h_0 + gz$ (White §3.6).</figcaption>' +
      '</figure>'
    );
  }

  /* ---------------- Deep Theory Blocks per Chapter ---------------- */
  function ch1Deep() {
    return raw`
      <h2><span class="sec-code">1.5</span> Đào sâu lý thuyết (ôn thi câu hỏi tự luận)</h2>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Giả thiết môi trường liên tục (Continuum)</h3>
          <p>Dù chất lỏng cấu tạo từ các phân tử rời rạc chuyển động hỗn loạn, ta coi nó lấp đầy liên tục không gian nếu kích thước đặc trưng $L$ của bài toán <em>rất lớn</em> so với quãng đường tự do trung bình $\lambda$ của phân tử — tức <strong>số Knudsen</strong> $Kn = \lambda / L \ll 1$ (thường $Kn \lt 0{,}01$). Nhờ vậy, $\rho, p, \mathbf{V}$ là các hàm liên tục, khả vi để lập phương trình vi phân!</p>
          <h3>Mô-đun đàn hồi thể tích $K$ (Bulk Modulus)</h3>
          $$K = -\mathcal{V}\frac{dp}{d\mathcal{V}} = \rho\frac{dp}{d\rho} \;\; [\text{Pa}]$$
          <p style="font-size:0.86rem">Với nước ở $20^\circ\text{C}$, $K \approx 2{,}2\times 10^9\text{ Pa}$ (rất lớn → cần tăng áp $\approx 220\text{ atm}$ mới nén nước giảm 1% thể tích!). Với khí nén chậm, nếu số Mach $Ma = V/c_{\text{âm}} \lt 0{,}3$ có thể coi gần đúng là <em>không nén được</em>.</p>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Sức căng bề mặt &amp; Hiện tượng mao dẫn</h3>
          <p>Tại mặt phân cách lỏng–khí, lực hút phân tử bất cân xứng tạo sức căng bề mặt $\sigma$ [N/m] (nước ở $20^\circ\text{C}$: $\sigma \approx 0{,}0728\text{ N/m}$).</p>
          <ul>
            <li>Chênh áp trong giọt tròn: $\Delta p = \frac{2\sigma}{R}$ (bong bóng xà phòng 2 mặt: $\frac{4\sigma}{R}$).</li>
            <li>Độ dâng/hạ mao dẫn trong ống tròn đường kính $d$: $$h = \frac{4\sigma\cos\theta}{\rho g d}$$ ($\theta \lt 90^\circ$: nước dâng lên; $\theta \gt 90^\circ$: thủy ngân tụt xuống).</li>
          </ul>
          <p style="font-size:0.84rem"><strong>Ứng dụng đo đạc:</strong> ống áp kế piezometer nên có $d \ge 12\text{ mm}$ để tránh sai số mao dẫn!</p>
        </div>
      </div>

      ${svgRheology()}
      <p style="font-size:0.88rem"><strong>Giải thích cơ chế $\mu(T)$:</strong> Trong chất lỏng, phân tử sát nhau nên lực cản trượt chủ yếu do <em>lực kết dính (cohesion)</em> — tăng $T$ làm yếu lực này → $\mu$ giảm. Trong chất khí, phân tử thưa nên lực cản trượt chủ yếu do <em>trao đổi động lượng do va chạm nhiệt</em> — tăng $T$ làm phân tử chuyển động nhanh hơn → $\mu$ tăng.</p>
    `;
  }

  function ch2Deep() {
    return raw`
      <h2><span class="sec-code">2.6</span> Chứng minh lý thuyết chuẩn thi (Tĩnh học)</h2>

      <details class="acc">
        <summary>Chứng minh 1: Thiết lập $\nabla p = \rho\mathbf{g}$ và định luật Pascal</summary>
        <p><strong>1. Cân bằng phân tố $dx\,dy\,dz$ đứng yên</strong> (trục $Oz$ hướng lên). Do chất lỏng đứng yên nên mọi ứng suất tiếp $\tau = 0$; chỉ có áp lực (luôn ép vuông góc vào mặt) và trọng lực $G_z = -\rho g\,dx\,dy\,dz$:</p>
        <ul>
          <li>Theo $Ox$: $p\,dy\,dz - \left(p + \frac{\partial p}{\partial x}dx\right)dy\,dz = 0 \implies \frac{\partial p}{\partial x} = 0$.</li>
          <li>Theo $Oy$: $p\,dx\,dz - \left(p + \frac{\partial p}{\partial y}dy\right)dx\,dz = 0 \implies \frac{\partial p}{\partial y} = 0$.</li>
          <li>Theo $Oz$: $p\,dx\,dy - \left(p + \frac{\partial p}{\partial z}dz\right)dx\,dy - \rho g\,dx\,dy\,dz = 0 \implies \frac{\partial p}{\partial z} = -\rho g$.</li>
        </ul>
        <p>Gộp lại: $\nabla p = \rho\mathbf{g}$. Vì $p$ chỉ phụ thuộc $z$ nên viết gọn $\frac{dp}{dz} = -\rho g$. Nếu thêm $\rho = \text{const}$, tích phân từ $z_0$ đến $z$ (với $h = z_0 - z$) cho $p = p_0 + \rho g h$.</p>
        <p><strong>2. Định luật Pascal (tính đẳng hướng):</strong> Xét lăng trụ tam giác vi phân cực nhỏ (cạnh $dx, dy, dz$, mặt huyền nghiêng góc $\theta$ dài $ds = dx/\sin\theta = dz/\cos\theta$). Cân bằng lực theo $Ox$ và $Oz$, sau khi rút gọn $dx, dy, dz$ và cho kích thước tiến về 0 (trọng lượng bậc 3 nhỏ hơn áp lực bậc 2 nên bỏ qua), ta được $p_x = p_z = p_n$: <em>áp suất tĩnh tại một điểm có độ lớn như nhau theo mọi phương</em>.</p>
      </details>

      <details class="acc">
        <summary>Chứng minh 2: Công thức áp lực $F = \rho g h_C A$ và tâm áp lực $y_D = y_C + \frac{I_{xx}}{y_C A}$ trên tấm phẳng</summary>
        <p>Xét tấm phẳng diện tích $A$ nghiêng góc $\alpha$ so với mặt thoáng. Đặt gốc $O$ tại giao tuyến mặt phẳng tấm và mặt thoáng, trục $Oy$ dọc theo tấm hướng xuống, trục $Ox$ nằm ngang. Một phân tố diện tích $dA$ ở tọa độ $y$ có độ sâu $h = y\sin\alpha$ chịu áp lực dư $dF = p_d\,dA = \rho g y \sin\alpha\,dA$.</p>
        <p><strong>• Độ lớn hợp lực $F$:</strong> Tích phân trên toàn bộ tấm $A$:</p>
        $$F = \iint_A \rho g y \sin\alpha\,dA = \rho g \sin\alpha \bbrace{\iint_A y\,dA}_{= y_C A} = \rho g (y_C \sin\alpha) A = \rho g h_C A$$
        <p><strong>• Tọa độ tâm áp lực $y_D$:</strong> Mô-men của hợp lực $F$ đối với trục $Ox$ phải bằng tổng mô-men của các vi phân $dF$:</p>
        $$F \cdot y_D = \iint_A y\,dF = \rho g \sin\alpha \iint_A y^2\,dA = \rho g \sin\alpha \, I_x$$
        <p>Áp dụng <strong>định lý trục song song Steiner–Huygens</strong>: $I_x = I_{xx} + y_C^2 A$ (với $I_{xx}$ là mô-men quán tính đối với trục nằm ngang đi qua trọng tâm $C$). Chia hai vế cho $F = \rho g \sin\alpha \, y_C A$:</p>
        $$y_D = \frac{I_{xx} + y_C^2 A}{y_C A} = y_C + \frac{I_{xx}}{y_C A}$$
        <p><strong>• Lưu ý bể kín có áp suất dư $p_0 \neq 0$ trên mặt thoáng:</strong> Thay thế áp suất khí $p_0$ bằng một lớp chất lỏng tưởng tượng dày $h_{\text{tđ}} = \frac{p_0}{\rho g}$ (nếu $p_0 \lt 0$ thì hạ mặt thoáng tưởng tượng xuống!). Khi đó đo $O, y_A, y_C, h_C$ từ <em>mặt thoáng tương đương</em> mới và dùng y nguyên công thức trên!</p>
      </details>

      <details class="acc">
        <summary>Chứng minh 3: Khai triển Taylor cho sai phân tiến, lùi, trung tâm và sai phân bậc 2</summary>
        <p>Khai triển Taylor hàm $p(z)$ quanh $z_i$ với bước $\Delta z$:</p>
        $$p_{i+1} = p_i + p_i'\Delta z + \frac{1}{2}p_i''\Delta z^2 + \frac{1}{6}p_i'''\Delta z^3 + O(\Delta z^4) \qquad (1)$$
        $$p_{i-1} = p_i - p_i'\Delta z + \frac{1}{2}p_i''\Delta z^2 - \frac{1}{6}p_i'''\Delta z^3 + O(\Delta z^4) \qquad (2)$$
        <ul>
          <li><strong>Sai phân tiến</strong> — rút $p_i'$ từ (1): $\frac{p_{i+1}-p_i}{\Delta z} = p_i' + \frac{1}{2}p_i''\Delta z + \cdots \Rightarrow$ sai số cắt bậc 1 $O(\Delta z)$.</li>
          <li><strong>Sai phân lùi</strong> — rút $p_i'$ từ (2): $\frac{p_i - p_{i-1}}{\Delta z} = p_i' - \frac{1}{2}p_i''\Delta z + \cdots \Rightarrow$ sai số cắt bậc 1 $O(\Delta z)$.</li>
          <li><strong>Sai phân trung tâm</strong> — lấy $(1) - (2)$ rồi chia $2\Delta z$ (số hạng $p_i''\Delta z^2$ <em>tự triệt tiêu</em>!):
            $$\frac{p_{i+1} - p_{i-1}}{2\Delta z} = p_i' + \frac{1}{6}p_i'''\Delta z^2 + \cdots \;\Longrightarrow\; O(\Delta z^2)$$
          </li>
          <li><strong>Sai phân bậc 2 trung tâm</strong> — lấy $(1) + (2)$ rồi chia $\Delta z^2$ (rất hữu ích khi rời rạc số hạng nhớt $\frac{\partial^2 u}{\partial x^2}$!):
            $$p_i'' \approx \frac{p_{i+1} - 2 p_i + p_{i-1}}{\Delta z^2} + O(\Delta z^2)$$
          </li>
          <li><strong>Sai phân tiến bậc 2 (tại biên trái):</strong> kết hợp $p_{i+1}$ và $p_{i+2}$ (thay $\Delta z \to 2\Delta z$): lấy $4p_{i+1} - p_{i+2} - 3p_i = 2 p_i'\Delta z + O(\Delta z^3) \implies p_i' \approx \frac{-3p_i + 4p_{i+1} - p_{i+2}}{2\Delta z} + O(\Delta z^2)$.</li>
        </ul>
      </details>
    `;
  }

  function ch3Deep() {
    return raw`
      <h2><span class="sec-code">4.3.2</span> Chứng minh lý thuyết chuẩn thi (Động học &amp; Liên tục)</h2>

      <details class="acc">
        <summary>Chứng minh 1: Phương trình liên tục 3D dạng vi phân (khối ABCDEFGH — Slide p.2–4)</summary>
        <p>Xét thể tích khống chế cố định $d\mathcal{V} = dx\,dy\,dz$ có mật độ $\rho(x,y,z,t)$ và vận tốc $\mathbf{V}(u,v,w)$:</p>
        <ol>
          <li><strong>Độ giảm khối lượng bên trong $d\mathcal{V}$ sau thời gian $dt$:</strong>
            $$\rho\,dx\,dy\,dz - \left(\rho + \frac{\partial\rho}{\partial t}dt\right)dx\,dy\,dz = -\frac{\partial\rho}{\partial t}\,dt\,dx\,dy\,dz \qquad (1)$$
          </li>
          <li><strong>Chênh lệch khối lượng đi ra − đi vào theo trục $Ox$:</strong>
            <ul>
              <li>Đi vào qua mặt $ABCD$ (diện tích $dy\,dz$): $\rho u\,dy\,dz\,dt$.</li>
              <li>Đi ra qua mặt $EFGH$: $\left(\rho u + \frac{\partial(\rho u)}{\partial x}dx\right)dy\,dz\,dt$.</li>
              <li>Hiệu (ra − vào) theo $Ox$: $\frac{\partial(\rho u)}{\partial x}\,dx\,dy\,dz\,dt$.</li>
            </ul>
            Tương tự theo $Oy$ và $Oz$, tổng chênh lệch (ra − vào) là:
            $$\left[\frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z}\right]dx\,dy\,dz\,dt \qquad (2)$$
          </li>
          <li><strong>Cân bằng khối lượng $(1) = (2)$</strong> (do không có nguồn/hố khối lượng bên trong): chia hai vế cho $dx\,dy\,dz\,dt$ ta thu được:
            $$\frac{\partial\rho}{\partial t} + \frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z} = 0$$
            Khai triển đạo hàm tích: $\frac{D\rho}{Dt} + \rho(\nabla\cdot\mathbf{V}) = 0$. Với chất lỏng không nén được ($\rho = \text{const}$): $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$.
          </li>
        </ol>
      </details>

      <details class="acc">
        <summary>Chứng minh 2: Quan hệ giữa độ xoáy $\zeta_z$ và vận tốc góc quay $\omega_z$ của phần tử chất lỏng</summary>
        <p>Xét phân tố hình chữ nhật $dx \times dy$ có hai cạnh ban đầu $OA$ (dọc $Ox$) và $OB$ (dọc $Oy$). Sau thời gian $dt$:</p>
        <ul>
          <li>Đầu $A$ dịch lên thêm $\frac{\partial v}{\partial x}dx\,dt$ so với $O$ → cạnh $OA$ quay ngược chiều kim đồng hồ góc $d\alpha = \frac{\partial v}{\partial x}dt$, vận tốc góc $\omega_{OA} = +\frac{\partial v}{\partial x}$.</li>
          <li>Đầu $B$ dịch sang phải thêm $\frac{\partial u}{\partial y}dy\,dt$ so với $O$ → cạnh $OB$ quay <em>cùng</em> chiều kim đồng hồ góc $d\beta = \frac{\partial u}{\partial y}dt$, vận tốc góc $\omega_{OB} = -\frac{\partial u}{\partial y}$.</li>
        </ul>
        <p>Vận tốc góc quay trung bình của phần tử quanh trục $Oz$:</p>
        $$\omega_z = \frac{1}{2}(\omega_{OA} + \omega_{OB}) = \frac{1}{2}\left(\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}\right) \;\Longrightarrow\; \zeta_z = 2\omega_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}$$
        <p><em>Ghi nhớ thêm:</em> Tốc độ biến dạng góc trượt là $\dot{\gamma}_{xy} = \frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}$ — chính là đại lượng nhân với $\mu$ trong định luật ứng suất tiếp $\tau_{xy}$ của Navier–Stokes!</p>
      </details>
    `;
  }

  function ch4Deep() {
    return raw`
      <h2 id="ch4-444"><span class="sec-code">4.4.4</span> Chứng minh Định lý Bernoulli (theo 2 cách chuẩn thi)</h2>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Cách 1: Cân bằng lực trên ống dòng vi phân (White §3.7)</h3>
          <p>Xét phần tử hình trụ nhỏ dọc theo đường dòng $s$, dài $ds$, tiết diện $dA$, nghiêng góc $\theta$ so với phương ngang ($\sin\theta = \frac{dz}{ds}$). Bỏ qua ma sát ($\mu = 0$).</p>
          <p>Áp dụng định luật II Newton theo phương tiếp tuyến $s$:</p>
          $$p\,dA - \left(p + \frac{\partial p}{\partial s}ds\right)dA - \rho g\,dA\,ds\sin\theta = (\rho\,dA\,ds)\,a_s$$
          <p>Khi dòng <strong>ổn định</strong>, $a_s = V\frac{dV}{ds} = \frac{d(V^2/2)}{ds}$. Chia cho $\rho\,dA\,ds$ và thay $\sin\theta = \frac{dz}{ds}$ (đây là <em>PT Euler dọc đường dòng</em>):</p>
          $$\frac{dp}{\rho} + V\,dV + g\,dz = 0$$
          <p>Với chất lỏng <strong>không nén được</strong> ($\rho = \text{const}$), tích phân dọc theo đường dòng cho:</p>
          $$\frac{p}{\rho} + \frac{V^2}{2} + g z = \text{const}$$
        </div>
        <div class="card">
          <h3 style="margin-top:0">Cách 2: Từ Navier–Stokes dạng Lamb (Slide p.13)</h3>
          <p>Xuất phát từ Navier–Stokes cho chất lỏng không nén được ($\rho = \text{const}$): $\rho\left[\frac{\partial\mathbf{V}}{\partial t} + (\mathbf{V}\cdot\nabla)\mathbf{V}\right] = -\nabla p - \rho g\nabla z + \mu\nabla^2\mathbf{V}$.</p>
          <p>Dùng đồng nhất thức giải tích vector:</p>
          $$(\mathbf{V}\cdot\nabla)\mathbf{V} = \nabla\!\left(\frac{V^2}{2}\right) + (\operatorname{curl}\mathbf{V})\times\mathbf{V}$$
          <p>Chuyển vế thu được phương trình dạng Lamb:</p>
          $$\nabla\!\left(\rho\frac{V^2}{2} + p + \rho g z\right) = -\rho\frac{\partial\mathbf{V}}{\partial t} - \rho(\operatorname{curl}\mathbf{V})\times\mathbf{V} + \mu\nabla^2\mathbf{V}$$
          <p>Khi <strong>ổn định</strong> ($\partial\mathbf{V}/\partial t = 0$), <strong>không nhớt</strong> ($\mu = 0$) và <strong>không xoáy</strong> ($\operatorname{curl}\mathbf{V} = 0$): gradient bằng $\mathbf{0} \Rightarrow \rho\frac{V^2}{2} + p + \rho gz = \text{const}$ trên <strong>khắp</strong> miền dòng chảy!</p>
        </div>
      </div>

      <h2 id="ch4-enthalpy"><span class="sec-code">4.4.5</span> Enthalpy &amp; Phương trình năng lượng tích phân <span class="badge indigo" style="font-size:0.7rem">White §1.6 &amp; §3.6</span></h2>
      <div class="callout note">
        <div class="callout-title">📍 Enthalpy nằm ở đâu trong tài liệu của bạn?</div>
        <p>Trong 3 file tóm tắt bạn gửi (đề mẫu Tĩnh học, ảnh 4.1–4.4, slide sông) <strong>không xuất hiện enthalpy</strong>. Tuy nhiên trong giáo trình <strong>White (4th ed.)</strong>, enthalpy xuất hiện tại <strong>3 vị trí chính</strong>: <strong>§1.6</strong> (định nghĩa nhiệt động), <strong>§3.6</strong> (<em>Phương trình năng lượng dạng tích phân — Chương 3</em>, dùng để suy ra PT cột áp &amp; tổn thất $h_f$), và <strong>§4.5</strong> (<em>Phương trình năng lượng dạng vi phân — Chương 4</em>, xem chi tiết tại <a href="#ch5-energy">Mục 5.2.2</a>).</p>
      </div>

      ${svgEnthalpyChain()}

      <h3>Bảng tổng hợp &amp; Chuyển đổi các loại Enthalpy</h3>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Loại Enthalpy</th>
              <th>Ký hiệu &amp; Đơn vị</th>
              <th>Công thức quy đổi chuẩn</th>
              <th>Lưu ý / Môi chất đặc biệt</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Enthalpy tổng</strong> (extensive)</td>
              <td>$H$ &nbsp;[J]</td>
              <td>$$H = U + p\mathcal{V} = m h$$</td>
              <td>Tránh nhầm với tổng cột áp $H$ [m] trong Bernoulli!</td>
            </tr>
            <tr>
              <td><strong>Enthalpy mol</strong></td>
              <td>$\bar{h}$ &nbsp;[J/mol]</td>
              <td>$$\bar{h} = M \cdot h$$</td>
              <td>$M$ là khối lượng mol (không khí $M \approx 0{,}02897\text{ kg/mol}$).</td>
            </tr>
            <tr>
              <td><strong>Enthalpy tĩnh riêng</strong></td>
              <td>$h$ &nbsp;[J/kg]</td>
              <td>$$h = \hat{u} + p v = \hat{u} + \frac{p}{\rho}$$</td>
              <td>Tránh nhầm với độ sâu $h$ [m]! Đảo lại: $\hat{u} = h - p/\rho$.</td>
            </tr>
            <tr>
              <td><strong>Enthalpy khí lý tưởng</strong></td>
              <td>$h, \Delta h$ &nbsp;[J/kg]</td>
              <td>$$dh = c_p\,dT, \;\; \Delta h = c_p\Delta T = k\,\Delta\hat{u}$$</td>
              <td>$c_p - c_v = R$; &nbsp;$k = c_p/c_v$; &nbsp;$c_p = \frac{kR}{k-1}$. (Không khí: $c_p \approx 1005$, $c_v \approx 718$.)</td>
            </tr>
            <tr>
              <td><strong>Enthalpy chất lỏng không nén</strong></td>
              <td>$\Delta h$ &nbsp;[J/kg]</td>
              <td>$$dh = c\,dT + \frac{dp}{\rho}, \;\; \Delta h = c\Delta T + \frac{\Delta p}{\rho}$$</td>
              <td><strong>⚠ Bẫy!</strong> Nếu $\Delta T = 0$ (bơm nước đẳng nhiệt), $\Delta h = \Delta p / \rho \neq 0$!</td>
            </tr>
            <tr>
              <td><strong>Liên hệ Entropy (Gibbs)</strong></td>
              <td>$dh$ &nbsp;[J/kg]</td>
              <td>$$dh = T\,ds + \frac{dp}{\rho} \;\Longleftrightarrow\; d\hat{u} = T\,ds - p\,dv$$</td>
              <td>Quá trình đẳng entropy ($ds = 0$): $dh = dp/\rho$.</td>
            </tr>
            <tr>
              <td><strong>Enthalpy hãm (tổng)</strong></td>
              <td>$h_0$ &nbsp;[J/kg]</td>
              <td>$$h_0 = h + \frac{V^2}{2} = \hat{u} + \frac{p}{\rho} + \frac{V^2}{2}$$</td>
              <td>Khí LT: $h_0 = c_p T_0 \Rightarrow T_0 = T + \frac{V^2}{2c_p} = T\!\left(1 + \frac{k-1}{2}Ma^2\right)$.</td>
            </tr>
            <tr>
              <td><strong>Enthalpy có thế năng</strong></td>
              <td>$h_t^*$ &nbsp;[J/kg]</td>
              <td>$$h_t^* = h_0 + g z = h + \frac{V^2}{2} + g z$$</td>
              <td>Bảo toàn khi dòng ổn định, đoạn nhiệt, không công trục.</td>
            </tr>
            <tr>
              <td><strong>Quy đổi sang cột áp</strong></td>
              <td>$h/g$ &nbsp;[m]</td>
              <td>$$h_{\text{cột}} = \frac{h}{g}$$</td>
              <td>$1\text{ kJ/kg} = 1000\text{ J/kg} \approx 101{,}94\text{ m}$ (với $g = 9{,}81$).</td>
            </tr>
            <tr>
              <td><strong>Rothalpy</strong> <em>(bổ trợ Ch.11)</em></td>
              <td>$I$ &nbsp;[J/kg]</td>
              <td>$$I = h_0 - \omega r V_\theta$$</td>
              <td>Dùng trong bánh công tác quay (bơm/tuabin, White Ch.11).</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:0.84rem"><strong>Đổi đơn vị nhanh:</strong> $1\text{ kJ/kg} = 1000\text{ J/kg} = 1000\text{ m}^2/\text{s}^2$; &nbsp;$1\text{ kcal/kg} = 4{,}184\text{ kJ/kg}$; &nbsp;$1\text{ Btu/lbm} \approx 2{,}326\text{ kJ/kg}$. &nbsp;<strong>Áp suất hãm $p_0$:</strong> chất lỏng không nén đẳng nhiệt $\frac{p_0 - p}{\rho} = h_0 - h = \frac{V^2}{2}$; khí lý tưởng đẳng entropy $\frac{p_0}{p} = \left(\frac{h_0}{h}\right)^{\frac{k}{k-1}} = \left(\frac{T_0}{T}\right)^{\frac{k}{k-1}}$.</p>

      <details class="acc" open>
        <summary>Cách sinh ra Enthalpy trong PT năng lượng tích phân (White §3.6) → rút ra tổn thất $h_f$</summary>
        <p>Áp dụng Định luật I nhiệt động lực học ($\dot{Q} - \dot{W} = \frac{dE}{dt}_{\text{sys}}$) qua định lý vận chuyển Reynolds (RTT) với $e = \hat{u} + \frac{V^2}{2} + gz$. Tách công suất $\dot{W} = \dot{W}_s + \dot{W}_p + \dot{W}_v$, trong đó <strong>công áp suất đẩy chất lưu</strong> (flow work) là $\dot{W}_p = \int_{\text{CS}} p(\mathbf{V}\cdot\mathbf{n})\,dA = \int_{\text{CS}} \frac{p}{\rho}\,\rho(\mathbf{V}\cdot\mathbf{n})\,dA$. Chuyển $\dot{W}_p$ sang vế phải gộp với $\hat{u}$:</p>
        $$\dot{Q} - \dot{W}_s - \dot{W}_v = \frac{\partial}{\partial t}\int_{\text{CV}} \left(\hat{u} + \frac{V^2}{2} + gz\right)\rho\,d\mathcal{V} + \int_{\text{CS}} \left(\bbrace{\hat{u} + \frac{p}{\rho}}_{= h} + \frac{V^2}{2} + gz\right)\rho(\mathbf{V}\cdot\mathbf{n})\,dA$$
        <p><em>(Chú ý: trong tích phân thể tích CV vẫn giữ $\hat{u}$, chỉ trong tích phân mặt CS mới đổi thành $h$!)</em></p>
        <p>Với dòng <strong>ổn định, 1 vào (1) – 1 ra (2), $\dot{W}_v = 0$</strong> (chia cho $\dot{m}$, đặt $q = \dot{Q}/\dot{m}$, $w_s = \dot{W}_s/\dot{m}$):</p>
        $$q - w_s = \left(h_2 + \frac{V_2^2}{2} + gz_2\right) - \left(h_1 + \frac{V_1^2}{2} + gz_1\right) = (h_{0,2} - h_{0,1}) + g(z_2 - z_1)$$
        <p>Thay $h = \hat{u} + p/\rho$, chia $g$ (bơm nhận công $w_s = -g h_p$, tuabin sinh công $w_s = +g h_t$):</p>
        $$\left(\frac{p_1}{\rho g} + \frac{\alpha_1 V_1^2}{2g} + z_1\right) + h_p = \left(\frac{p_2}{\rho g} + \frac{\alpha_2 V_2^2}{2g} + z_2\right) + h_t + \bbrace{\frac{\hat{u}_2 - \hat{u}_1 - q}{g}}_{= h_f \ge 0}$$
        <p><strong>Hệ quả:</strong> Với dòng khí lý tưởng qua vòi phun/khuếch tán đoạn nhiệt ($q = 0, w_s = 0, \Delta z \approx 0$): $h_{0,1} = h_{0,2} \implies h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}$. Với chất lỏng không nén được lý tưởng ($h_f = 0, h_p = h_t = 0$): thu lại ngay <strong>định lý Bernoulli</strong>!</p>
      </details>

      <div id="lab-enthalpy" data-lab="enthalpy"></div>
    `;
  }

  /* ---------------- CH.5: FULL N-S, RANS, SAINT-VENANT & FDM ---------------- */
  function ch5DeepNS() {
    return raw`
      <h3>5.1.1. Lập đầy đủ Hệ phương trình Navier–Stokes 3D (chuẩn bài thi tự luận)</h3>
      <p>Khi đề thi yêu cầu <em>"Hãy thiết lập hệ phương trình Navier–Stokes cho chất lỏng không nén được"</em>, bạn cần trình bày mạch lạc đúng <strong>5 bước</strong> sau (khớp Slide trang 2–12):</p>

      ${svgCubeNS()}

      <div class="proof-card">
        <div class="proof-step">
          <div class="proof-step-head">Bước 1 — Nêu giả thiết &amp; Chọn thể tích khống chế</div>
          <p>Xét vi phân thể tích khống chế hình hộp chữ nhật $ABCDEFGH$ cố định trong không gian với các cạnh $dx, dy, dz$ ($d\mathcal{V} = dx\,dy\,dz$), chứa đầy chất lỏng <strong>liên tục, đồng nhất, không nén được</strong> ($\rho = \text{const}$), <strong>Newton</strong> và <strong>độ nhớt không đổi</strong> ($\mu = \text{const}$, đẳng nhiệt). Vectơ vận tốc $\mathbf{V} = (u, v, w)$.</p>
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Bước 2 — Phương trình liên tục (bảo toàn khối lượng)</div>
          <p>Độ giảm khối lượng bên trong $d\mathcal{V}$ bằng hiệu khối lượng (đi ra − đi vào) qua 6 mặt:</p>
          $$-\frac{\partial\rho}{\partial t}dt\,dx\,dy\,dz = \left[\frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z}\right]dx\,dy\,dz\,dt \;\overarrow{\rho = C}\; \frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$$
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Bước 3 — Vế trái Định luật II Newton (Thành phần quán tính)</div>
          <p>Khối lượng phần tử $dm = \rho\,dx\,dy\,dz$. Ta có $\sum \mathbf{F} = \rho\,dx\,dy\,dz\,\frac{D\mathbf{V}}{Dt}$. Khai triển vi phân toàn phần $d\mathbf{V} = \frac{\partial\mathbf{V}}{\partial t}dt + \frac{\partial\mathbf{V}}{\partial x}dx + \frac{\partial\mathbf{V}}{\partial y}dy + \frac{\partial\mathbf{V}}{\partial z}dz$, chia cho $dt$ (với $\frac{dx}{dt}=u, \frac{dy}{dt}=v, \frac{dz}{dt}=w$):</p>
          $$a_x = \frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z}, \quad a_y = \frac{\partial v}{\partial t} + u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y} + w\frac{\partial v}{\partial z}, \quad a_z = \frac{\partial w}{\partial t} + u\frac{\partial w}{\partial x} + v\frac{\partial w}{\partial y} + w\frac{\partial w}{\partial z}$$
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Bước 4 — Vế phải: Tổng hợp 3 loại lực tác dụng $\sum \mathbf{F} = \mathbf{G} + \mathbf{P} + \mathbf{F}_{\text{msdh}}$</div>
          <p><strong>a) Trọng lực $\mathbf{G}$ (trục $Oz$ hướng thẳng đứng lên trên):</strong></p>
          $$G_x = 0, \qquad G_y = 0, \qquad G_z = -\rho g\,dx\,dy\,dz = -\frac{\partial(\rho g z)}{\partial z}\,dx\,dy\,dz$$
          <p><strong>b) Chênh lệch áp lực $\mathbf{P}$ trên 3 cặp mặt đối diện:</strong> Trên trục $Ox$, mặt $ABCD$ chịu $+p\,dy\,dz$, mặt $EFGH$ chịu $-\left(p + \frac{\partial p}{\partial x}dx\right)dy\,dz$:</p>
          $$P_x = -\frac{\partial p}{\partial x}\,dx\,dy\,dz, \qquad P_y = -\frac{\partial p}{\partial y}\,dx\,dy\,dz, \qquad P_z = -\frac{\partial p}{\partial z}\,dx\,dy\,dz$$
          <p><strong>c) Lực nhớt động lực $\mathbf{F}_{\text{msdh}}$ (tensor ứng suất nhớt):</strong> Ký hiệu $\tau_{ij}$ với $i$ là phương pháp tuyến mặt, $j$ là phương lực tác dụng (Slide p.9–10):</p>
          <div class="table-wrap" style="margin:8px 0">
            <table>
              <thead>
                <tr>
                  <th>Chiếu lên trục</th>
                  <th>Cặp mặt $\perp Ox$ ($dy\,dz$)</th>
                  <th>Cặp mặt $\perp Oy$ ($dx\,dz$)</th>
                  <th>Cặp mặt $\perp Oz$ ($dx\,dy$)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>$Ox$</strong></td>
                  <td>$\sigma_{xx}$ &nbsp;vs&nbsp; $\sigma_{xx} + \frac{\partial\sigma_{xx}}{\partial x}dx$</td>
                  <td>$\tau_{yx}$ &nbsp;vs&nbsp; $\tau_{yx} + \frac{\partial\tau_{yx}}{\partial y}dy$</td>
                  <td>$\tau_{zx}$ &nbsp;vs&nbsp; $\tau_{zx} + \frac{\partial\tau_{zx}}{\partial z}dz$</td>
                </tr>
                <tr>
                  <td><strong>$Oy$</strong></td>
                  <td>$\tau_{xy}$ &nbsp;vs&nbsp; $\tau_{xy} + \frac{\partial\tau_{xy}}{\partial x}dx$</td>
                  <td>$\sigma_{yy}$ &nbsp;vs&nbsp; $\sigma_{yy} + \frac{\partial\sigma_{yy}}{\partial y}dy$</td>
                  <td>$\tau_{zy}$ &nbsp;vs&nbsp; $\tau_{zy} + \frac{\partial\tau_{zy}}{\partial z}dz$</td>
                </tr>
                <tr>
                  <td><strong>$Oz$</strong></td>
                  <td>$\tau_{xz}$ &nbsp;vs&nbsp; $\tau_{xz} + \frac{\partial\tau_{xz}}{\partial x}dx$</td>
                  <td>$\tau_{yz}$ &nbsp;vs&nbsp; $\tau_{yz} + \frac{\partial\tau_{yz}}{\partial y}dy$</td>
                  <td>$\sigma_{zz}$ &nbsp;vs&nbsp; $\sigma_{zz} + \frac{\partial\sigma_{zz}}{\partial z}dz$</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Áp dụng định luật cấu thành Stokes–Newton (chất lỏng không nén được): $\sigma_{ii} = 2\mu\frac{\partial u_i}{\partial x_i}$ và $\tau_{ij} = \tau_{ji} = \mu\left(\frac{\partial u_i}{\partial x_j} + \frac{\partial u_j}{\partial x_i}\right)$. Lấy hiệu (mặt dương − mặt âm) trên $Ox$ rồi chia cho $dx\,dy\,dz$:</p>
          $$\frac{F_{\text{msdh}, x}}{dx\,dy\,dz} = \frac{\partial\sigma_{xx}}{\partial x} + \frac{\partial\tau_{yx}}{\partial y} + \frac{\partial\tau_{zx}}{\partial z} = \mu\left[2\frac{\partial^2 u}{\partial x^2} + \frac{\partial}{\partial y}\!\left(\frac{\partial u}{\partial y} + \frac{\partial v}{\partial x}\right) + \frac{\partial}{\partial z}\!\left(\frac{\partial u}{\partial z} + \frac{\partial w}{\partial x}\right)\right]$$
          $$= \mu\frac{\partial}{\partial x}\!\bbrace{\left(\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z}\right)}_{= 0 \text{ (PT liên tục)}} + \mu\left(\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2}\right) = \mu\nabla^2 u$$
          <p>Hoàn toàn tương tự: theo $Oy$ là $\mu\nabla^2 v$, theo $Oz$ là $\mu\nabla^2 w$.</p>
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Bước 5 — Cân bằng hai vế &amp; Chia cho $dx\,dy\,dz$</div>
          <p>Thu được hệ 4 phương trình (1 liên tục + 3 động lượng) cho 4 ẩn $(u, v, w, p)$ ở khung ngay bên dưới! (Nếu chia thêm cho $\rho$, ta thay $\mu/\rho = \nu$.)</p>
        </div>
      </div>
    `;
  }

  function ch5DeepRANS() {
    return raw`
      <div class="card card-tight" style="margin-top:10px">
        <h3 style="margin-top:0">4 quy tắc lấy trung bình Reynolds cần thuộc để chứng minh RANS</h3>
        <div class="grid-2" style="font-size:0.88rem">
          <div>1. Tuyến tính: $\overline{f + g} = \bar{f} + \bar{g}$; &nbsp;$\overline{c\,f} = c\,\bar{f}$.</div>
          <div>2. Giao hoán đạo hàm: $\overline{\frac{\partial f}{\partial x}} = \frac{\partial\bar{f}}{\partial x}$, &nbsp;$\overline{\frac{\partial f}{\partial t}} = \frac{\partial\bar{f}}{\partial t}$.</div>
          <div>3. Trung bình kép: $\overline{\bar{f}} = \bar{f}$; &nbsp;$\overline{\bar{f}\,g'} = \bar{f}\,\overline{g'} = 0$.</div>
          <div>4. Tích hai dao động: $\overline{f'\,g'} \neq 0$ (nếu có tương quan rối!).</div>
        </div>
        <p style="font-size:0.87rem;margin-top:8px;margin-bottom:0"><strong>Vấn đề khép kín dòng rối (Closure problem):</strong> Hệ RANS có 4 phương trình (1 liên tục + 3 động lượng) nhưng xuất hiện tới <strong>10 ẩn số</strong>: $\bar{u}, \bar{v}, \bar{w}, \bar{p}$ và <strong>6 thành phần độc lập</strong> của tensor đối xứng ứng suất Reynolds ($-\rho\overline{u'^2}, -\rho\overline{v'^2}, -\rho\overline{w'^2}, -\rho\overline{u'v'}, -\rho\overline{u'w'}, -\rho\overline{v'w'}$). Để giải được, phải dùng <em>mô hình rối</em> — phổ biến nhất là <strong>giả thiết Boussinesq</strong>: $-\rho\overline{u_i' u_j'} = \rho\nu_t\left(\frac{\partial\bar{u}_i}{\partial x_j} + \frac{\partial\bar{u}_j}{\partial x_i}\right) - \frac{2}{3}\rho k\delta_{ij}$, trong đó $\nu_t$ là <em>độ nhớt rối</em> (phụ thuộc dòng chảy, không phải tính chất riêng của chất lỏng!).</p>
      </div>

      <h3 id="ch5-energy">5.2.2. Phương trình năng lượng vi phân &amp; Đổi dạng Enthalpy <span class="badge indigo" style="font-size:0.7rem">White §4.5</span></h3>
      <p>Trong chương 4 của White (ngay sau Navier–Stokes), khi xét thêm truyền nhiệt, dòng nén được hoặc ma sát nhớt lớn, ta dùng <strong>phương trình năng lượng dạng vi phân</strong> và thường phải <strong>chuyển đổi qua lại</strong> giữa $\hat{u}$, $h$, $h_0$, $T$ và $s$:</p>

      <div class="proof-card">
        <div class="proof-step">
          <div class="proof-step-head">Dạng 1 — Theo nội năng riêng $\hat{u}$ (xuất phát — White Eq. 4.53)</div>
          $$\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$$
          <p style="font-size:0.86rem">Trong đó $\mathbf{q} = -k\nabla T$ (định luật Fourier, $k$ là hệ số dẫn nhiệt) và $\Phi \ge 0$ là <strong>hàm tiêu tán nhớt</strong> (cơ năng biến đổi bất thuận nghịch thành nhiệt do ma sát, luôn $\ge 0$ vì là tổng các bình phương): $\Phi = \mu\left[2\left(\frac{\partial u}{\partial x}\right)^2 + 2\left(\frac{\partial v}{\partial y}\right)^2 + 2\left(\frac{\partial w}{\partial z}\right)^2 + \left(\frac{\partial v}{\partial x}+\frac{\partial u}{\partial y}\right)^2 + \left(\frac{\partial w}{\partial y}+\frac{\partial v}{\partial z}\right)^2 + \left(\frac{\partial u}{\partial z}+\frac{\partial w}{\partial x}\right)^2\right]$.</p>
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Dạng 2 — Đổi $\hat{u} \to h$ (Enthalpy tĩnh riêng $h = \hat{u} + p/\rho$)</div>
          <p>Lấy đạo hàm vật chất hai vế $h = \hat{u} + \frac{p}{\rho}$ rồi nhân với $\rho$:</p>
          $$\rho\frac{Dh}{Dt} = \rho\frac{D\hat{u}}{Dt} + \frac{Dp}{Dt} - \frac{p}{\rho}\frac{D\rho}{Dt}$$
          <p>Từ PT liên tục $\frac{D\rho}{Dt} + \rho(\nabla\cdot\mathbf{V}) = 0 \implies -\frac{p}{\rho}\frac{D\rho}{Dt} = +p(\nabla\cdot\mathbf{V})$. Thay vào Dạng 1 ta thu được:</p>
          $$\boxed{\rho\frac{Dh}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi}$$
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Dạng 3 — Đổi $h \to h_0$ (Enthalpy hãm $h_0 = h + V^2/2$)</div>
          <p>Nhân vô hướng $\mathbf{V}$ với PT động lượng ($\rho\frac{D(V^2/2)}{Dt} = -\mathbf{V}\cdot\nabla p + \rho\mathbf{g}\cdot\mathbf{V} + \mathbf{V}\cdot(\nabla\cdot\boldsymbol{\tau})$) rồi cộng với Dạng 2 (dùng $\frac{Dp}{Dt} - \mathbf{V}\cdot\nabla p = \frac{\partial p}{\partial t}$ và $\mathbf{V}\cdot(\nabla\cdot\boldsymbol{\tau}) + \Phi = \nabla\cdot(\boldsymbol{\tau}\cdot\mathbf{V})$):</p>
          $$\rho\frac{Dh_0}{Dt} = \frac{\partial p}{\partial t} + \rho\mathbf{g}\cdot\mathbf{V} + \nabla\cdot(k\nabla T) + \nabla\cdot(\boldsymbol{\tau}\cdot\mathbf{V})$$
          <p style="font-size:0.85rem"><em>Hệ quả:</em> Nếu dòng ổn định ($\partial p/\partial t = 0$), đoạn nhiệt ($k = 0$), không nhớt ($\boldsymbol{\tau} = 0$) và bỏ trọng lực → $\frac{Dh_0}{Dt} = 0 \implies h_0 = \text{const}$ dọc đường dòng!</p>
        </div>
        <div class="proof-step">
          <div class="proof-step-head">Dạng 4 &amp; 5 — Đổi $h \to T$ (nhiệt độ) và $h \to s$ (entropy)</div>
          <ul style="font-size:0.89rem;margin-bottom:0">
            <li><strong>Khí lý tưởng</strong> ($dh = c_p\,dT$): &nbsp;$\rho c_p\frac{DT}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$.</li>
            <li><strong>Chất lỏng không nén được</strong> ($\rho = C \Rightarrow dh = c\,dT + \frac{dp}{\rho}$, nên $\frac{Dp}{Dt}$ ở hai vế <em>tự triệt tiêu</em>!): &nbsp;$\rho c\frac{DT}{Dt} = k\nabla^2 T + \Phi$.</li>
            <li><strong>Theo entropy $s$</strong> (quan hệ Gibbs $T\,ds = dh - \frac{dp}{\rho} \Rightarrow \rho\frac{Dh}{Dt} - \frac{Dp}{Dt} = \rho T\frac{Ds}{Dt}$): &nbsp;$\rho T\frac{Ds}{Dt} = \nabla\cdot(k\nabla T) + \Phi$.</li>
          </ul>
        </div>
      </div>
    `;
  }

  function ch5DeepSV_FDM() {
    return raw`
      <h3>5.3.2. Hệ phương trình Saint-Venant 1D &amp; 3 mức xấp xỉ sóng</h3>
      <p>Với dòng chảy không ổn định trong sông/kênh hở theo 1 phương dọc $Ox$ (bỏ qua mưa/thấm $q_l$, chiều rộng lớn hơn nhiều độ sâu), ta có hai cách viết tương đương:</p>
      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">Dạng $(h, u)$ — Kênh chữ nhật rộng đơn vị</div>
          $$\frac{\partial h}{\partial t} + \frac{\partial(h u)}{\partial x} = 0$$
          $$\frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + g\frac{\partial h}{\partial x} = g(S_0 - S_f)$$
          <div class="formula-note">Đặt lưu lượng đơn vị $q = h u$: dạng bảo toàn $\frac{\partial q}{\partial t} + \frac{\partial}{\partial x}\!\left(\frac{q^2}{h} + \frac{1}{2}g h^2\right) = g h(S_0 - S_f)$.</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">Dạng $(A, Q)$ — Mặt cắt sông bất kỳ</div>
          $$\frac{\partial A}{\partial t} + \frac{\partial Q}{\partial x} = q_l$$
          $$\frac{\partial Q}{\partial t} + \frac{\partial}{\partial x}\!\left(\frac{Q^2}{A}\right) + g A\frac{\partial h}{\partial x} = g A(S_0 - S_f)$$
          <div class="formula-note">$S_0 = -\frac{\partial z_b}{\partial x}$: độ dốc đáy; &nbsp;$S_f = \frac{n^2 Q|Q|}{A^2 R_h^{4/3}}$: độ dốc ma sát Manning ($R_h = A/P$).</div>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Mức xấp xỉ sóng</th><th>Các số hạng giữ lại trong PT động lượng</th><th>Ứng dụng thực tế</th></tr></thead>
          <tbody>
            <tr><td><strong>Sóng động lực</strong> (Dynamic)</td><td>Đủ cả 5 số hạng: $\frac{\partial Q}{\partial t} + \frac{\partial(Q^2/A)}{\partial x} + gA\frac{\partial h}{\partial x} = gA(S_0 - S_f)$</td><td>Tổng quát nhất (triều, nước dâng, vỡ đập, sông ĐBSCL dốc nhỏ).</td></tr>
            <tr><td><strong>Sóng khuếch tán</strong> (Diffusive)</td><td>Bỏ 2 số hạng quán tính: $\frac{\partial h}{\partial x} = S_0 - S_f$</td><td>Lũ diễn biến chậm, có ảnh hưởng nước dềnh hạ lưu.</td></tr>
            <tr><td><strong>Sóng động học</strong> (Kinematic)</td><td>Chỉ giữ trọng lực &amp; ma sát: $S_0 = S_f$</td><td>Sườn dốc, kênh dốc lớn (sóng chỉ truyền xuôi dòng!).</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="ch5-fdm"><span class="sec-code">5.4</span> Phương pháp Sai phân hữu hạn (FDM) cho hệ Saint-Venant</h2>
      <p>Hệ Saint-Venant là hệ phương trình vi phân đạo hàm riêng <strong>hyperbolic, phi tuyến</strong> — nói chung <em>không có nghiệm giải tích</em>, nên phải giải gần đúng bằng <strong>phương pháp sai phân hữu hạn (Finite Difference Method — FDM)</strong>: thay các đạo hàm riêng bằng tỉ số sai phân tại các nút lưới rời rạc $(x_i, t^n)$ với $x_i = i\Delta x$, $t^n = n\Delta t$, ký hiệu $f_i^n = f(x_i, t^n)$.</p>

      ${svgFDMStencils()}

      <h3>5.4.1. Sơ đồ hiện (Explicit) cho Saint-Venant 1D</h3>
      <p>Đặc điểm: tính trực tiếp ẩn $h_i^{n+1}, q_i^{n+1}$ (hoặc $u_i^{n+1}$) tại bước thời gian mới $t^{n+1}$ <strong>chỉ từ các giá trị đã biết</strong> ở $t^n$ — không cần giải hệ phương trình, nhưng <strong>bị ràng buộc chặt bởi điều kiện ổn định CFL</strong>.</p>

      <div class="grid-2">
        <div class="formula-box" style="border-left-color: var(--crimson)">
          <div class="formula-label">A. Sơ đồ FTCS (Tiến thời gian, Trung tâm không gian)</div>
          <p style="font-size:0.84rem">Thay $\frac{\partial f}{\partial t} \approx \frac{f_i^{n+1} - f_i^n}{\Delta t}$ và $\frac{\partial F}{\partial x} \approx \frac{F_{i+1}^n - F_{i-1}^n}{2\Delta x}$:</p>
          $$h_i^{n+1} = h_i^n - \frac{\Delta t}{2\Delta x}\left[(hu)_{i+1}^n - (hu)_{i-1}^n\right]$$
          $$u_i^{n+1} = u_i^n - \frac{\Delta t}{2\Delta x}\left[u_i^n(u_{i+1}^n - u_{i-1}^n) + g(h_{i+1}^n - h_{i-1}^n)\right] + g\Delta t(S_0 - S_{f,i}^n)$$
          <div class="formula-note" style="color:var(--crimson)"><strong>⚠ Cảnh báo lý thuyết:</strong> FTCS <strong>không ổn định vô điều kiện</strong> cho phương trình sóng hyperbolic không ma sát (phân tích Von Neumann cho $|G| = \sqrt{1 + Cr^2\sin^2\phi} \gt 1$)!</div>
        </div>

        <div class="formula-box">
          <div class="formula-label">B. Sơ đồ Lax–Friedrichs (sửa FTCS để ổn định!)</div>
          <p style="font-size:0.84rem">Chỉ cần thay $f_i^n$ ở số hạng đạo hàm thời gian bằng <strong>trung bình hai nút lân cận</strong> $\frac{1}{2}(f_{i+1}^n + f_{i-1}^n)$ (tạo ra một lượng nhỏ <em>khuếch tán số</em> dập dao động):</p>
          $$h_i^{n+1} = \frac{h_{i+1}^n + h_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}\left(q_{i+1}^n - q_{i-1}^n\right)$$
          $$q_i^{n+1} = \frac{q_{i+1}^n + q_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}\left(F_{i+1}^n - F_{i-1}^n\right) + \Delta t\,S_{m,i}^n$$
          <div class="formula-note">Với $q = hu$, thông lượng $F = \frac{q^2}{h} + \frac{1}{2}g h^2$, nguồn $S_m = g h(S_0 - S_f)$. Độ chính xác $O(\Delta t, \Delta x^2/\Delta t)$, <strong>ổn định khi $Cr \le 1$</strong>!</div>
        </div>
      </div>

      <div class="card card-tight">
        <p style="font-size:0.88rem;margin-bottom:4px"><strong>C. Dạng viết gọn vector bảo toàn &amp; Sơ đồ khác:</strong> Đặt $\mathbf{U} = \begin{pmatrix} h \\ q \end{pmatrix}$, $\mathbf{F}(\mathbf{U}) = \begin{pmatrix} q \\ q^2/h + \frac{1}{2}gh^2 \end{pmatrix}$, $\mathbf{S} = \begin{pmatrix} 0 \\ gh(S_0 - S_f) \end{pmatrix}$, hệ Saint-Venant viết gọn thành $\frac{\partial\mathbf{U}}{\partial t} + \frac{\partial\mathbf{F}}{\partial x} = \mathbf{S}$.</p>
        <ul style="font-size:0.86rem;margin-bottom:0">
          <li><strong>Upwind (ngược gió, bậc 1):</strong> khi chảy xiết theo chiều $+Ox$, lấy sai phân lùi $\frac{F_i^n - F_{i-1}^n}{\Delta x}$ (bám đúng chiều truyền thông tin!).</li>
          <li><strong>MacCormack (bậc 2, $O(\Delta t^2, \Delta x^2)$):</strong> gồm 2 bước — <em>dự báo</em> (sai phân tiến theo $x$) $\mathbf{U}_i^* = \mathbf{U}_i^n - \frac{\Delta t}{\Delta x}(\mathbf{F}_{i+1}^n - \mathbf{F}_i^n) + \Delta t\mathbf{S}_i^n$, rồi <em>hiệu chỉnh</em> (sai phân lùi theo $x$) $\mathbf{U}_i^{n+1} = \frac{1}{2}\left[\mathbf{U}_i^n + \mathbf{U}_i^* - \frac{\Delta t}{\Delta x}(\mathbf{F}_i^* - \mathbf{F}_{i-1}^*) + \Delta t\mathbf{S}_i^*\right]$.</li>
        </ul>
      </div>

      <h3>5.4.2. Sơ đồ ẩn 4 điểm Preissmann (Preissmann Box Scheme)</h3>
      <p>Đây là sơ đồ <strong>kinh điển nhất trong thủy lực sông 1D</strong> (dùng trong HEC-RAS, ISIS, SOBEK/MIKE). Xét ô lưới chữ nhật $[i, i+1] \times [n, n+1]$ với <strong>trọng số thời gian $\theta \in [0; 1]$</strong> (tại điểm trung gian $M(x_{i+1/2}, t^n + \theta\Delta t)$):</p>
      <div class="formula-box indigo">
        <div class="formula-label">3 công thức rời rạc Preissmann (với $\psi = 0{,}5$)</div>
        $$f \approx \frac{\theta}{2}\left(f_{i+1}^{n+1} + f_i^{n+1}\right) + \frac{1 - \theta}{2}\left(f_{i+1}^n + f_i^n\right)$$
        $$\frac{\partial f}{\partial t} \approx \frac{\left(f_{i+1}^{n+1} + f_i^{n+1}\right) - \left(f_{i+1}^n + f_i^n\right)}{2\Delta t}$$
        $$\frac{\partial f}{\partial x} \approx \theta\,\frac{f_{i+1}^{n+1} - f_i^{n+1}}{\Delta x} + (1 - \theta)\,\frac{f_{i+1}^n - f_i^n}{\Delta x}$$
        <div class="formula-note">
          Thay trực tiếp vào PT liên tục $\frac{\partial h}{\partial t} + \frac{\partial q}{\partial x} = 0$ (tương tự cho $\frac{\partial A}{\partial t} + \frac{\partial Q}{\partial x} = 0$ và PT động lượng):
          $$\frac{h_{i+1}^{n+1} + h_i^{n+1} - h_{i+1}^n - h_i^n}{2\Delta t} + \theta\,\frac{q_{i+1}^{n+1} - q_i^{n+1}}{\Delta x} + (1 - \theta)\,\frac{q_{i+1}^n - q_i^n}{\Delta x} = 0$$
        </div>
      </div>
      <div class="callout tip">
        <div class="callout-title">💡 Ý nghĩa của hệ số trọng số $\theta$ trong Preissmann</div>
        <ul>
          <li>$\theta = 0$: trở về sơ đồ <em>hiện</em> (kém ổn định). &nbsp; $\theta \lt 0{,}5$: không ổn định.</li>
          <li>$\theta = 0{,}5$: sơ đồ <strong>Crank–Nicolson / hộp đối xứng</strong> — chính xác bậc 2 $O(\Delta t^2, \Delta x^2)$, nhưng dễ xuất hiện dao động giả nhỏ.</li>
          <li><strong>$0{,}5 \le \theta \le 1$: ổn định vô điều kiện</strong> (không bị bó buộc $Cr \le 1$!). Thực tế mô hình sông thường chọn <strong>$\theta = 0{,}6 \div 0{,}7$</strong> để vừa giữ độ chính xác cao vừa khử nhiễu dao động.</li>
          <li>Với $N$ đoạn kênh ($N+1$ nút), ta có $2(N+1)$ ẩn tại $t^{n+1}$, gồm $2N$ phương trình rời rạc trên các ô + <strong>2 điều kiện biên</strong> → giải bằng <em>Newton–Raphson</em> kết hợp <em>thuật toán truy đuổi kép (Double Sweep)</em>.</li>
        </ul>
      </div>

      <h3>5.4.3. Điều kiện ổn định CFL, Số Froude &amp; Điều kiện biên</h3>
      <div class="grid-2">
        <div class="formula-box amber">
          <div class="formula-label">Điều kiện ổn định CFL (Courant–Friedrichs–Lewy)</div>
          $$c = \sqrt{g h}, \qquad Cr = \frac{(|u| + \sqrt{g h})\,\Delta t}{\Delta x} \le 1$$
          $$\Longrightarrow\; \Delta t \le \Delta t_{\max} = \frac{\Delta x}{|u|_{\max} + \sqrt{g h_{\max}}}$$
          <div class="formula-note">Ý nghĩa vật lý: trong 1 bước $\Delta t$, sóng vật lý (chạy với vận tốc nhanh nhất $|u| + c$) <strong>không được vượt quá 1 ô lưới $\Delta x$</strong>!</div>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Số Froude $Fr$ &amp; Số lượng điều kiện biên</h3>
          <p>Hai vận tốc đặc trưng của sóng trọng lực: $\lambda_{1,2} = u \pm \sqrt{gh}$. Số Froude $Fr = \frac{|u|}{\sqrt{gh}}$:</p>
          <ul style="font-size:0.86rem;margin-bottom:0">
            <li><strong>Chảy êm ($Fr \lt 1$):</strong> $\lambda_1 \gt 0, \lambda_2 \lt 0$ (sóng truyền cả xuôi và ngược dòng, như sông ĐBSCL) → cần <strong>1 ĐK biên thượng lưu</strong> (vd. $Q(0, t)$) + <strong>1 ĐK biên hạ lưu</strong> (vd. $h(L, t)$ — mực nước triều!).</li>
            <li><strong>Chảy xiết ($Fr \gt 1$):</strong> $\lambda_1, \lambda_2 \gt 0$ (sóng chỉ truyền xuôi) → cần <strong>2 ĐK biên thượng lưu</strong> (cả $Q$ và $h$), <strong>0 ĐK biên hạ lưu</strong>!</li>
          </ul>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>Tiêu chí so sánh</th><th>Sơ đồ Hiện (Explicit)</th><th>Sơ đồ Ẩn (Implicit — vd. Preissmann)</th></tr></thead>
          <tbody>
            <tr><td>Cách tính tại $t^{n+1}$</td><td>Tường minh từng nút từ $t^n$</td><td>Giải hệ phương trình đồng thời tất cả các nút</td></tr>
            <tr><td>Điều kiện ổn định</td><td>Bắt buộc $Cr \le 1$ (ổn định có điều kiện)</td><td>Ổn định vô điều kiện (khi $0{,}5 \le \theta \le 1$)</td></tr>
            <tr><td>Bước thời gian $\Delta t$</td><td>Phải rất nhỏ (giây → phút)</td><td>Lớn hơn nhiều (phút → giờ), lợi cho mô phỏng lũ dài ngày</td></tr>
            <tr><td>Lập trình / 1 bước tính</td><td>Đơn giản, rất nhanh cho mỗi bước</td><td>Phức tạp hơn (ma trận dải), chậm hơn trên 1 bước</td></tr>
          </tbody>
        </table>
      </div>
      <p style="font-size:0.86rem"><strong>Định lý tương đương Lax:</strong> Đối với bài toán giá trị ban đầu tuyến tính đặt chỉnh, một sơ đồ sai phân <strong>nhất quán</strong> (sai số cắt $\to 0$ khi $\Delta x, \Delta t \to 0$) sẽ <strong>hội tụ</strong> về nghiệm đúng <em>khi và chỉ khi</em> nó <strong>ổn định</strong> (sai số làm tròn không khuếch đại).</p>

      <h3>5.4.4. Mở rộng: Sai phân hữu hạn cho Saint-Venant 2D (Lưới so le)</h3>
      <div class="grid-2" style="align-items:center">
        <div>
          <p style="font-size:0.88rem">Trên miền 2D $(x_i, y_j)$, các mô hình như <strong>MIKE 21</strong> hay <strong>DELFT3D</strong> dùng lưới so le Arakawa C: đặt mực nước $h_{i,j}$ ở tâm ô, $u$ ở cạnh đứng và $v$ ở cạnh ngang (tránh dao động "bàn cờ" khi tính $\frac{\partial h}{\partial x}$). Phương trình liên tục 2D rời rạc thành:</p>
          $$\frac{h_{i,j}^{n+1} - h_{i,j}^n}{\Delta t} + \frac{(hu)_{i+1/2,j}^n - (hu)_{i-1/2,j}^n}{\Delta x} + \frac{(hv)_{i,j+1/2}^n - (hv)_{i,j-1/2}^n}{\Delta y} + i_b - i = 0$$
          <p style="font-size:0.84rem">Điều kiện CFL 2D (sơ đồ hiện): $\Delta t \left(\frac{|u|+c}{\Delta x} + \frac{|v|+c}{\Delta y}\right) \le 1$. (Với sơ đồ ẩn 2D, thường dùng phương pháp <strong>ADI</strong> — <em>Alternating Direction Implicit</em> — chia làm 2 nửa bước $\Delta t/2$ theo $Ox$ và $Oy$!)</p>
        </div>
        <div>${svgStaggered2D()}</div>
      </div>

      <!-- Interactive Lab 7: Saint-Venant 1D FDM Simulator -->
      <div data-lab="svfdm"></div>
    `;
  }

  root.FM = root.FM || {};
  root.FM.svg = {
    cubeNS: svgCubeNS,
    rheology: svgRheology,
    fdmStencils: svgFDMStencils,
    staggered2D: svgStaggered2D,
    enthalpyChain: svgEnthalpyChain
  };
  root.FM.deep = {
    ch1: ch1Deep,
    ch2: ch2Deep,
    ch3: ch3Deep,
    ch4: ch4Deep,
    ch5NS: ch5DeepNS,
    ch5RANS: ch5DeepRANS,
    ch5SV_FDM: ch5DeepSV_FDM
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { deep: root.FM.deep };
  }
})(typeof window !== 'undefined' ? window : global);
