/* ==========================================================================
   sections.js — Theory chapters (Ch.1–Ch.5), Dashboard, Labs hub & Cheat Sheet
   Uses String.raw for clean LaTeX math (compiled to native MathML by mathtex.js)
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  const CHECKLISTS = {
    ch1: [
      'Phân biệt chất lỏng lý tưởng và chất lỏng thực (có độ nhớt, ứng suất tiếp).',
      'Thuộc công thức $\\rho$, $\\gamma = \\rho g$, $SG$ và phương trình khí lý tưởng $p = \\rho R T$.',
      'Phân biệt độ nhớt động lực $\\mu$ (Pa·s) và độ nhớt động học $\\nu = \\mu/\\rho$ (m²/s).',
      'Đổi thành thạo đơn vị cm² ↔ m², lít ↔ m³, kPa ↔ Pa ↔ atm.'
    ],
    ch2: [
      'Viết và vận dụng phương trình thủy tĩnh $dp/dz = -\\rho g$ và $p = p_0 + \\rho g h$.',
      'Phân biệt áp suất tuyệt đối, áp suất dư và áp suất chân không.',
      'Giải bài bình thông nhau & áp kế chữ U (mặt đẳng áp + bảo toàn thể tích).',
      'Tính áp lực $F = \\rho g h_C A$ và tâm áp lực $y_D = y_C + I_{xx}/(y_C A)$ lên tấm phẳng.',
      'Lập và tích phân $p(z)$ trong tầng đối lưu $T = T_0 - \\beta z$; tính sai phân tiến & trung tâm.'
    ],
    ch3: [
      'Phân biệt quỹ đạo (pathline), đường dòng (streamline) và đường gân (streakline); viết PT đường dòng.',
      'Phân loại dòng chảy (ổn định/không ổn định, đều/không đều, nén được/không nén được, tầng/rối).',
      'Tính gia tốc toàn phần: tách rõ gia tốc cục bộ ($\\partial/\\partial t$) và gia tốc đối lưu ($\\mathbf{V}\\cdot\\nabla\\mathbf{V}$).',
      'Tìm hàm dòng $\\psi$, thế vận tốc $\\phi$, lưu lượng đơn vị $q = \\psi_2 - \\psi_1$ và chứng minh trực giao.',
      'Viết phương trình liên tục dạng tích phân và dạng vi phân 3D (5 trường hợp đặc biệt).',
      'Tính độ xoáy $\\boldsymbol{\\zeta} = \\nabla \\times \\mathbf{V}$ và hoàn lưu $\\Gamma$; phân biệt xoáy tự do vs cưỡng bức.'
    ],
    ch4: [
      'Thuộc 5 giả thiết bắt buộc để áp dụng định lý Bernoulli.',
      'Viết thành thạo Bernoulli theo 3 dạng: áp suất (Pa), cột áp (m), năng lượng (J/kg).',
      'Phân biệt áp suất tĩnh, áp suất động, áp suất toàn phần; vẽ được đường năng EGL và đường đo áp HGL.',
      'Giải bài toán ống Venturi, ống Pitot và lỗ thoát Torricelli / ống xi-phông.',
      'Phân biệt và quy đổi các loại enthalpy ($h, h_0, h_0+gz, H$, khí LT vs chất lỏng không nén) trong White §3.6.'
    ],
    ch5: [
      'Hiểu bản chất cân bằng lực trên phân tố: $\\Sigma\\mathbf{F} = \\mathbf{G} + \\mathbf{P} + \\mathbf{F}_{\\text{msdh}}$ và tính chất của hệ Navier–Stokes (cấp 2, phi tuyến).',
      'Viết được hệ Navier–Stokes 3D (Ox, Oy, Oz) và biết gạch số hạng khi rút gọn bài toán đơn giản.',
      'Từ Navier–Stokes dạng vector (Lamb), suy ra phương trình Bernoulli khi ổn định, không xoáy, lý tưởng.',
      'Hiểu phép phân tách Reynolds ($V = \\bar{V} + V\'$) và ý nghĩa của ứng suất Reynolds $-\\rho\\overline{u_i\' u_j\'}$.',
      'Biến đổi được PT năng lượng vi phân (White §4.5) giữa $\\hat{u}$, $h$, $h_0$, $T$ và $s$.',
      'Viết phương trình liên tục 2D sóng nước nông (cả dạng mưa–thấm và tích phân Leibniz) và nhớ giả thiết áp suất thủy tĩnh.',
      'Rời rạc hóa hệ Saint-Venant 1D bằng FDM (FTCS, Lax–Friedrichs, Preissmann 4 điểm) và kiểm tra điều kiện ổn định CFL, số Froude.'
    ]
  };

  function renderChecklist(chId) {
    const items = CHECKLISTS[chId] || [];
    const html = items.map(function (txt, idx) {
      const key = chId + '_' + idx;
      return '<label class="check-item" data-check-wrap="' + key + '">' +
        '<input type="checkbox" data-check="' + key + '">' +
        '<span>' + txt + '</span></label>';
    }).join('');
    return '<div class="check-card">' +
      '<h3 style="margin-top:0">✓ Tự kiểm tra mức độ nắm bài</h3>' +
      '<p style="font-size:0.84rem;margin-bottom:8px">Đánh dấu sau khi bạn có thể tự viết lại mà không cần nhìn tài liệu:</p>' +
      html + '</div>';
  }

  function pager(prev, next) {
    return '<nav class="chapter-pager" aria-label="Chuyển chuyên đề">' +
      (prev ? '<a class="btn" href="#' + prev.id + '">← ' + prev.label + '</a>' : '<span></span>') +
      (next ? '<a class="btn btn-primary" href="#' + next.id + '">' + next.label + ' →</a>' : '<span></span>') +
      '</nav>';
  }

  /* ========================================================================
     DASHBOARD
     ======================================================================== */
  function dashboard() {
    return raw`
      <section class="hero">
        <div class="hero-inner hero-grid">
          <div>
            <div class="eyebrow-row">
              <span class="badge primary">Ôn thi kết thúc học phần</span>
              <span class="badge crimson">✕ Đã bỏ: Áp lực thành cong</span>
            </div>
            <h1>Cơ học Chất lỏng — Hiểu bản chất, chắc điểm thi</h1>
            <p class="lead">
              Tổng hợp trọn bộ kiến thức bám sát giáo trình <strong>Frank M. White (4th ed.)</strong>,
              slide <strong>Phương trình toán học mô tả dòng chảy trong sông</strong>,
              ảnh đề cương <strong>mục 4.1–4.4</strong> và giải từng bước <strong>đề thi mẫu Tĩnh học</strong> —
              kèm 7 mô phỏng tương tác chạy mượt ngay cả khi không có mạng.
            </p>
            <div class="btn-row" style="margin-top:16px">
              <a class="btn btn-primary" href="#ch2">Bắt đầu từ Tĩnh học →</a>
              <a class="btn btn-teal" href="#problems">31 bài tập tự luận</a>
              <a class="btn" href="#theory">11 câu lý thuyết thi</a>
              <a class="btn" href="#quiz">56 câu trắc nghiệm</a>
            </div>
          </div>
          <div class="hero-stats">
            <div class="stat-box">
              <div class="stat-val primary" id="statPct">0%</div>
              <div class="stat-lbl">Mục tiêu đã tick (<span id="statChecks">0/27</span>)</div>
            </div>
            <div class="stat-box">
              <div class="stat-val teal" id="statSolved">0/31</div>
              <div class="stat-lbl">Bài tự luận (4 mức độ NB–VDC)</div>
            </div>
            <div class="stat-box">
              <div class="stat-val amber" id="statQuiz">—</div>
              <div class="stat-lbl">Điểm trắc nghiệm (56 câu)</div>
            </div>
            <div class="stat-box">
              <div class="stat-val green" id="statFc">0/36</div>
              <div class="stat-lbl">Flashcards đã thuộc</div>
            </div>
          </div>
        </div>
      </section>

      <h2 style="margin-top:8px"><span class="sec-code">01</span> Lộ trình 5 chuyên đề</h2>
      <div class="grid-3">
        <a class="module-card" href="#ch1">
          <div class="module-top">
            <span class="module-num">CHUYÊN ĐỀ 01</span>
            <span class="badge muted">Bổ trợ nền tảng</span>
          </div>
          <div class="module-title">Mở đầu &amp; Tính chất</div>
          <div class="module-desc">Khối lượng riêng, khí lý tưởng, độ nhớt $\mu$ vs $\nu$, định luật Newton, bảng đổi đơn vị &amp; mô phỏng Couette.</div>
          <div class="module-foot"><span>White Ch. 1</span><span>1 Lab + Đổi đơn vị</span></div>
        </a>

        <a class="module-card" href="#ch2">
          <div class="module-top">
            <span class="module-num">CHUYÊN ĐỀ 02</span>
            <span class="badge amber">Trọng tâm • Đề mẫu</span>
          </div>
          <div class="module-title">Tĩnh học chất lỏng</div>
          <div class="module-desc">Áp suất thủy tĩnh, bình thông nhau, tấm phẳng ngập nước (<strong>bỏ thành cong</strong>), khí quyển tĩnh &amp; sai phân số.</div>
          <div class="module-foot"><span>White Ch. 2 &amp; Đề mẫu</span><span>3 Lab tương tác</span></div>
        </a>

        <a class="module-card" href="#ch3">
          <div class="module-top">
            <span class="module-num">CHUYÊN ĐỀ 03</span>
            <span class="badge amber">Trọng tâm đề cương</span>
          </div>
          <div class="module-title">Động học &amp; PT Liên tục</div>
          <div class="module-desc">Bám sát mục 4.1–4.3: đường dòng, quỹ đạo, gia tốc cục bộ/đối lưu, hàm dòng $\psi$, thế vận tốc $\phi$, độ xoáy &amp; hoàn lưu.</div>
          <div class="module-foot"><span>Ảnh đề cương 4.1–4.3</span><span>Lab trường dòng 2D</span></div>
        </a>

        <a class="module-card" href="#ch4">
          <div class="module-top">
            <span class="module-num">CHUYÊN ĐỀ 04</span>
            <span class="badge amber">Trọng tâm đề cương</span>
          </div>
          <div class="module-title">Bernoulli &amp; Enthalpy</div>
          <div class="module-desc">Bám sát mục 4.4: 5 giả thiết, EGL/HGL, Venturi, Pitot, Torricelli + <strong>Enthalpy &amp; PT năng lượng (White §3.6)</strong> kèm công cụ đổi các loại enthalpy.</div>
          <div class="module-foot"><span>Ảnh 4.4 • White Ch. 3</span><span>Lab Venturi + Đổi Enthalpy</span></div>
        </a>

        <a class="module-card" href="#ch5">
          <div class="module-top">
            <span class="module-num">CHUYÊN ĐỀ 05</span>
            <span class="badge indigo">Trọng tâm Lý thuyết • Slide</span>
          </div>
          <div class="module-title">N–S, Reynolds &amp; Saint-Venant FDM</div>
          <div class="module-desc">Lập đầy đủ Navier–Stokes 3D, Lamb → Bernoulli, RANS, sóng nước nông 1D/2D &amp; <strong>sai phân hữu hạn cho Saint-Venant</strong> (Lax–Friedrichs, Preissmann, CFL).</div>
          <div class="module-foot"><span>Slide PDF 32 trang • FDM</span><span>Khám phá PT + Lab 7</span></div>
        </a>

        <a class="module-card" href="#theory" style="border-color: var(--indigo); background: linear-gradient(180deg, var(--surface), var(--indigo-soft));">
          <div class="module-top">
            <span class="module-num">THI LÝ THUYẾT</span>
            <span class="badge indigo">10 câu tủ • Có đáp án</span>
          </div>
          <div class="module-title">Lý thuyết &amp; Chứng minh tự luận</div>
          <div class="module-desc">Trình bày chuẩn bài thi từ lập Navier–Stokes, Reynolds, Bernoulli đến rời rạc Saint-Venant bằng sai phân hữu hạn, kèm thang ý ăn điểm.</div>
          <div class="module-foot"><span>Mở từng bước</span><span>Luyện chứng minh →</span></div>
        </a>
      </div>

      <h2><span class="sec-code">02</span> Đối chiếu tài liệu bạn cung cấp</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Tài liệu gốc</th>
              <th>Nội dung chính</th>
              <th>Vị trí trên web</th>
              <th>Mức ưu tiên</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>De thi - Tinh hoc chat long.docx</strong></td>
              <td>3 bài tự luận (6 điểm): Bình thông nhau, Cửa van phẳng AB, Khí quyển &amp; sai phân.</td>
              <td><a href="#ch2">Chuyên đề 2</a> &amp; <a href="#problems">Bài 1–3</a></td>
              <td><span class="badge crimson">Bắt buộc nắm chắc</span></td>
            </tr>
            <tr>
              <td><strong>Ảnh đề cương (mục 4.1–4.4)</strong></td>
              <td>Động học (4.1.1–4.1.6), PT liên tục (4.2), Xoáy &amp; hoàn lưu (4.3), Bernoulli (4.4).</td>
              <td><a href="#ch3">Chuyên đề 3</a> &amp; <a href="#ch4">Chuyên đề 4</a></td>
              <td><span class="badge amber">Rất cao</span></td>
            </tr>
            <tr>
              <td><strong>PT toán học mô tả dòng chảy trong sông.pdf</strong></td>
              <td>Navier–Stokes, Reynolds (RANS), Sóng nước nông 2D (Saint-Venant), mô hình ĐBSCL.</td>
              <td><a href="#ch5">Chuyên đề 5</a> &amp; <a href="#problems">Bài 9</a></td>
              <td><span class="badge indigo">Cao (lý thuyết &amp; rút gọn)</span></td>
            </tr>
            <tr>
              <td><strong>White — Fluid Mechanics (4th ed.)</strong></td>
              <td>Giáo trình chuẩn Ch. 1–4 (giải thích sâu, ví dụ, quy ước dấu $\psi, \phi$).</td>
              <td>Lồng ghép toàn bộ + <a href="#ch1">Chuyên đề 1</a></td>
              <td><span class="badge muted">Tham chiếu chuẩn</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout tip">
        <div class="callout-title">💡 Chiến lược ôn thi hiệu quả (3 bước)</div>
        <ul>
          <li><strong>Chặn chắc 6 điểm Tĩnh học trước:</strong> Tự bấm máy tính làm lại Bài 1, 2, 3, sau đó đổi số liệu trong 3 Lab tương tác của Chuyên đề 2 để không bị lúng túng khi đề thay góc $\alpha$, thay chất lỏng hoặc thêm bước $\Delta z$.</li>
          <li><strong>Ghi điểm phần 4 điểm còn lại:</strong> Học thuộc công thức gia tốc cục bộ/đối lưu, cách tìm $\psi$ và $\phi$, kiểm tra độ xoáy $\zeta_z$, và bài toán Bernoulli (Venturi / Pitot / xi-phông).</li>
          <li><strong>Hiểu ý nghĩa vật lý của Slide sông:</strong> Tập gạch số hạng từ Navier–Stokes dạng vector để ra Bernoulli, nhớ định nghĩa ứng suất Reynolds $-\rho\overline{u_i'u_j'}$, và ghi nhớ giả thiết áp suất thủy tĩnh trong sóng nước nông.</li>
        </ul>
      </div>

      <div class="callout note">
        <div class="callout-title">📌 Về những phần chưa chắc có trong đề</div>
        <p>Vì bạn cho biết đề cương hiện mới giới hạn một phần, web đã gắn nhãn rõ <span class="badge amber">Trọng tâm</span> cho phần chắc chắn có trong file và <span class="badge muted">Bổ trợ mở rộng</span> cho các mục có thể hỏi thêm từ White (như tính chất độ nhớt, lực đẩy Archimedes, phương trình năng lượng có tổn thất $h_w$, phương trình động lượng tích phân). Nếu giảng viên chốt thêm chương (ví dụ: Dòng trong ống Ch. 6 hoặc Thứ nguyên Ch. 5), bạn có thể yêu cầu bổ sung ngay!</p>
      </div>
    `;
  }

  /* ========================================================================
     CHUYÊN ĐỀ 1: MỞ ĐẦU & TÍNH CHẤT CHẤT LỎNG
     ======================================================================== */
  function ch1() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Chuyên đề 01</span>
          <span class="badge muted">Bổ trợ nền tảng • White Ch. 1</span>
        </div>
        <h1>Mở đầu &amp; Tính chất cơ bản của chất lỏng</h1>
        <p class="lead">Nắm chắc các đại lượng vật lý, độ nhớt và quy đổi đơn vị giúp bạn không bao giờ mất điểm oan ở bước thay số trong mọi bài toán tĩnh học và động lực học.</p>
      </div>

      <div class="toc-strip">
        <a class="toc-chip" href="#ch1-def">1.1 Khái niệm</a>
        <a class="toc-chip" href="#ch1-prop">1.2 Đại lượng cơ bản</a>
        <a class="toc-chip" href="#ch1-visc">1.3 Độ nhớt &amp; Newton</a>
        <a class="toc-chip" href="#ch1-conv">1.4 Đổi đơn vị &amp; Hằng số</a>
      </div>

      <h2 id="ch1-def"><span class="sec-code">1.1</span> Chất lỏng &amp; Giả thiết môi trường liên tục</h2>
      <div class="grid-2">
        <div class="card">
          <h3>Định nghĩa chất lỏng (Fluid)</h3>
          <p>Chất lỏng (gồm cả <strong>chất lỏng</strong> và <strong>chất khí</strong>) là chất <strong>biến dạng liên tục</strong> dưới tác dụng của bất kỳ ứng suất tiếp (lực cắt) nào, dù nhỏ đến đâu.</p>
          <p><strong>Hệ quả vàng:</strong> Khi chất lỏng <em>đứng yên</em> (tĩnh học), ứng suất tiếp $\tau = 0$ — chỉ tồn tại áp suất pháp tuyến $p$ luôn hướng vuông góc vào bề mặt!</p>
        </div>
        <div class="card">
          <h3>Lý tưởng vs Thực • Nén được vs Không nén</h3>
          <ul>
            <li><strong>Chất lỏng lý tưởng (inviscid):</strong> bỏ qua độ nhớt ($\mu = 0$), không có ma sát trượt.</li>
            <li><strong>Chất lỏng thực (viscous):</strong> có $\mu \gt 0$, bám dính vào thành rắn (điều kiện <em>không trượt</em>: $V_{\text{thành}} = 0$).</li>
            <li><strong>Không nén được:</strong> $\rho = \text{const}$ (nước, dầu, không khí chuyển động chậm).</li>
            <li><strong>Nén được:</strong> $\rho$ thay đổi theo $p, T$ (ví dụ <strong>cột khí quyển tĩnh</strong> ở Bài 3!).</li>
          </ul>
        </div>
      </div>

      <h2 id="ch1-prop"><span class="sec-code">1.2</span> Các đại lượng vật lý &amp; Khí lý tưởng</h2>
      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">Khối lượng riêng &amp; Trọng lượng riêng</div>
          $$\rho = \frac{m}{V} \;\; [\text{kg/m}^3], \qquad \gamma = \rho g \;\; [\text{N/m}^3]$$
          <div class="formula-note">Nước tiêu chuẩn: $\rho_n = 1000\text{ kg/m}^3$, $\gamma_n = 9810\text{ N/m}^3$.</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">Tỷ trọng (Specific Gravity)</div>
          $$SG = \frac{\rho}{\rho_{\text{nước } 4^\circ\text{C}}} = \frac{\gamma}{\gamma_{\text{nước}}}$$
          <div class="formula-note">Không thứ nguyên. Dầu $\approx 0{,}8$; Thủy ngân $SG_{\text{Hg}} = 13{,}6$.</div>
        </div>
      </div>
      <div class="formula-box indigo">
        <div class="formula-label">Phương trình trạng thái khí lý tưởng (dùng trong Bài 3 đề mẫu!)</div>
        $$p = \rho R T \quad \Longleftrightarrow \quad \rho = \frac{p}{R T}$$
        <div class="formula-note">
          Với không khí: $R = 287\text{ J/(kg}\cdot\text{K)}$.
          <strong>Bắt buộc:</strong> $p$ là <em>áp suất tuyệt đối</em> (Pa) và $T$ là <em>nhiệt độ tuyệt đối</em> (Kelvin: $T(\text{K}) = t(^\circ\text{C}) + 273{,}15$).
        </div>
      </div>

      <h2 id="ch1-visc"><span class="sec-code">1.3</span> Độ nhớt &amp; Định luật Newton về ma sát nhớt</h2>
      <p>Khi chất lỏng trượt thành các lớp song song (ví dụ giữa một bản cố định và một bản chuyển động với vận tốc $U$), ứng suất tiếp $\tau$ tỷ lệ thuận với gradient vận tốc (tốc độ biến dạng góc):</p>
      <div class="formula-box amber">
        <div class="formula-label">Định luật Newton (Chất lỏng Newton) &amp; Độ nhớt động học</div>
        $$\tau = \mu \frac{du}{dy} \;\; [\text{Pa} = \text{N/m}^2], \qquad \nu = \frac{\mu}{\rho} \;\; [\text{m}^2/\text{s}]$$
        <div class="formula-note">
          Lực kéo cần giữ bản diện tích $A$: $F_{\text{ms}} = \tau \cdot A$.
          Khi nhiệt độ tăng: <strong>chất lỏng</strong> giảm $\mu$ (dầu nóng loãng hơn), còn <strong>chất khí</strong> tăng $\mu$.
        </div>
      </div>

      <div class="callout note">
        <div class="callout-title">📌 Phân biệt $\mu$ và $\nu$ (chú ý thuật ngữ trong slide)</div>
        <p>Trong hệ SI và giáo trình White: <strong>$\mu$</strong> là <strong>độ nhớt động lực</strong> (<em>dynamic viscosity</em>, đơn vị $\text{Pa}\cdot\text{s} = \text{N}\cdot\text{s/m}^2 = \text{kg/(m}\cdot\text{s)}$), còn <strong>$\nu = \mu/\rho$</strong> là <strong>độ nhớt động học</strong> (<em>kinematic viscosity</em>, đơn vị $\text{m}^2/\text{s}$). Trong slide PDF dòng chảy trong sông (trang 9), tác giả dịch nhầm chữ tiếng Việt là "hệ số nhớt động học $\mu$" nhưng vẫn dùng đúng ký hiệu và công thức của $\mu$ (nhân $\mu\nabla^2 u$ khi vế trái có $\rho$). Bạn nhớ dùng đúng $\mu$ trong phương trình Navier–Stokes nhé!</p>
      </div>

      <!-- Interactive Lab: Couette -->
      <div data-lab="couette"></div>

      <h2 id="ch1-conv"><span class="sec-code">1.4</span> Bảng hằng số &amp; Công cụ đổi đơn vị nhanh</h2>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Hằng số thường dùng trong đề thi</h3>
          <div class="table-wrap" style="margin-bottom:0">
            <table>
              <thead><tr><th>Đại lượng</th><th>Giá trị chuẩn</th></tr></thead>
              <tbody>
                <tr><td>Gia tốc trọng trường $g$</td><td>$9{,}81\text{ m/s}^2$</td></tr>
                <tr><td>Nước ngọt $\rho_n$</td><td>$1000\text{ kg/m}^3$</td></tr>
                <tr><td>Thủy ngân $\rho_{\text{Hg}}$</td><td>$13\,600\text{ kg/m}^3$</td></tr>
                <tr><td>Áp suất khí quyển $p_a$ (1 atm)</td><td>$101\,325\text{ Pa} \approx 101{,}3\text{ kPa}$</td></tr>
                <tr><td>Hằng số khí không khí $R$</td><td>$287\text{ J/(kg}\cdot\text{K)}$</td></tr>
                <tr><td>Nhiệt độ chuẩn mặt biển $T_0$</td><td>$288\text{ K}$ ($15^\circ\text{C}$)</td></tr>
                <tr><td>Gradient nhiệt đối lưu $\beta$</td><td>$0{,}0065\text{ K/m}$</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0">Bộ đổi đơn vị tức thì</h3>
          <div class="ctrl-row" style="margin-bottom:10px">
            <label class="ctrl-head" for="convCat"><span>Loại đại lượng</span></label>
            <select class="ctrl-select" id="convCat">
              <option value="pressure">Áp suất (Pa, kPa, bar, atm, mmHg, m H₂O)</option>
              <option value="area">Diện tích (m², dm², cm², mm²)</option>
              <option value="volume">Thể tích (m³, lít/dm³, cm³/mL)</option>
              <option value="flow">Lưu lượng (m³/s, lít/s, lít/phút, m³/h)</option>
            </select>
          </div>
          <div class="conv-grid">
            <div>
              <div class="readout-k" style="margin-bottom:3px">Giá trị</div>
              <input class="conv-input" type="number" id="convVal" value="1" step="any">
            </div>
            <div>
              <div class="readout-k" style="margin-bottom:3px">Từ đơn vị</div>
              <select class="ctrl-select" id="convFrom"></select>
            </div>
            <div style="text-align:center;font-weight:800;padding-bottom:8px;color:var(--primary)">=</div>
            <div>
              <div class="readout-k" style="margin-bottom:3px">Sang đơn vị</div>
              <select class="ctrl-select" id="convTo"></select>
            </div>
          </div>
          <div class="formula-box teal" style="margin-top:12px;text-align:center">
            <div class="readout-k">Kết quả</div>
            <div class="tnum" id="convOut" style="font-size:1.35rem;font-weight:800;color:var(--teal)">101325 Pa</div>
          </div>
          <p style="font-size:0.79rem;margin-top:8px;margin-bottom:0">Mẹo nhớ nhanh: $1\text{ cm}^2 = 10^{-4}\text{ m}^2$; $1\text{ lít} = 1\text{ dm}^3 = 10^{-3}\text{ m}^3$; $1\text{ bar} = 10^5\text{ Pa}$.</p>
        </div>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch1() : ''}
      ${renderChecklist('ch1')}
      ${pager({ id: 'dashboard', label: 'Tổng quan' }, { id: 'ch2', label: 'Chuyên đề 2: Tĩnh học' })}
    `;
  }

  /* ========================================================================
     CHUYÊN ĐỀ 2: TĨNH HỌC CHẤT LỎNG
     ======================================================================== */
  function ch2() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Chuyên đề 02</span>
          <span class="badge amber">Trọng tâm cực cao • 6/10 điểm đề mẫu</span>
          <span class="badge muted">White Ch. 2</span>
        </div>
        <h1>Tĩnh học chất lỏng (Fluid Statics)</h1>
        <p class="lead">Nghiên cứu sự phân bố áp suất và lực tác dụng khi chất lỏng đứng yên. Đây là phần "ăn điểm" rõ ràng nhất trong đề thi mẫu gồm 3 bài: bình thông nhau, tấm phẳng nghiêng và khí quyển tĩnh + sai phân.</p>
      </div>

      <div class="callout exclude">
        <div class="callout-title">✕ Phạm vi đã lược bỏ</div>
        <p>Theo đúng chương trình học của bạn, phần <strong>Áp lực thủy tĩnh lên thành cong (White §2.6)</strong> đã được <strong>loại bỏ hoàn toàn</strong> khỏi tài liệu, bài tập và câu hỏi trắc nghiệm để bạn tập trung 100% vào phần có thi.</p>
      </div>

      <div class="toc-strip">
        <a class="toc-chip" href="#ch2-hydro">2.1 PT thủy tĩnh cơ bản</a>
        <a class="toc-chip" href="#ch2-utube">2.2 Bình thông nhau &amp; Áp kế</a>
        <a class="toc-chip" href="#ch2-plane">2.3 Áp lực lên tấm phẳng</a>
        <a class="toc-chip" href="#ch2-atm">2.4 Khí quyển &amp; Sai phân</a>
        <a class="toc-chip" href="#ch2-buoy">2.5 Archimedes (bổ trợ)</a>
      </div>

      <h2 id="ch2-hydro"><span class="sec-code">2.1</span> Áp suất &amp; Phương trình cơ bản thủy tĩnh</h2>
      <p>Với trục $Oz$ hướng thẳng đứng <strong>lên trên</strong>, xét cân bằng lực của phân tố chất lỏng đứng yên: $\nabla p = \rho\mathbf{g}$ cho ta:</p>
      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">Phương trình vi phân thủy tĩnh (tổng quát)</div>
          $$\frac{\partial p}{\partial x} = 0, \quad \frac{\partial p}{\partial y} = 0, \quad \frac{dp}{dz} = -\rho g$$
          <div class="formula-note">Đúng cho cả chất lỏng nén được (khí quyển) và không nén được!</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">Chất lỏng không nén được ($\rho = \text{const}$)</div>
          $$p = p_0 + \rho g h = p_0 + \gamma h$$
          <div class="formula-note">$h$ là <strong>độ sâu thẳng đứng</strong> tính từ mặt thoáng có áp suất $p_0$ (không phụ thuộc hình dạng bình!).</div>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0">3 loại áp suất bắt buộc phân biệt</h3>
        <ul>
          <li><strong>Áp suất tuyệt đối ($p_{\text{tđ}}$):</strong> đo từ chân không tuyệt đối ($p = 0$), luôn $\ge 0$. Bắt buộc dùng trong $p = \rho R T$.</li>
          <li><strong>Áp suất dư ($p_d$):</strong> chênh lệch so với khí quyển: $p_d = p_{\text{tđ}} - p_a$. Khi $p_{\text{tđ}} \gt p_a$, $p_d \gt 0$.</li>
          <li><strong>Áp suất chân không ($p_{\text{ck}}$):</strong> khi $p_{\text{tđ}} \lt p_a$, độ lớn $p_{\text{ck}} = p_a - p_{\text{tđ}} = -p_d$. (Rất hay gặp ở đỉnh ống xi-phông!)</li>
        </ul>
      </div>

      <h2 id="ch2-utube"><span class="sec-code">2.2</span> Bình thông nhau &amp; Áp kế chữ U (Manometry)</h2>
      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0">Quy tắc "nhảy tầng" áp suất</h3>
          <p>Đi dọc theo chất lỏng liên tục từ điểm $A$ sang điểm $B$:</p>
          <ul>
            <li>Đi <strong>xuống</strong> độ cao $h$: <strong>cộng</strong> $+\rho g h$.</li>
            <li>Đi <strong>lên</strong> độ cao $h$: <strong>trừ</strong> $-\rho g h$.</li>
            <li>Nhảy ngang qua hai nhánh cùng độ cao: <strong>chỉ được phép</strong> khi giữa chúng là <em>cùng một chất lỏng đứng yên, liên tục</em> (mặt đẳng áp)!</li>
          </ul>
        </div>
        <div class="callout trap" style="margin:0">
          <div class="callout-title">⚠ Bẫy kinh điển (xem Bài 1 đề mẫu)</div>
          <ul>
            <li><strong>Chọn mặt đẳng áp:</strong> Luôn chọn tại <em>mặt phân cách thấp nhất</em> giữa hai chất lỏng không trộn lẫn (ví dụ mặt phân cách dầu – nước).</li>
            <li><strong>Đừng quên kiểm tra $S_1 \neq S_2$:</strong> Khi nước bên nhánh 2 hạ $x_2$, nhánh 1 dâng $x_1$, bảo toàn thể tích cho $x_1 S_1 = x_2 S_2$ chứ KHÔNG phải $x_1 = x_2$!</li>
            <li><strong>Câu pít-tông (nguyên lý Pascal):</strong> Cần <em>áp suất</em> bằng nhau ($\frac{mg}{S_1} = \rho_d g h_d$), không phải khối lượng bằng nhau! Nếu $S_1 = 2 S_2$ thì $m = 2 m_d$!</li>
          </ul>
        </div>
      </div>

      <!-- Interactive Lab: U-tube -->
      <div data-lab="utube"></div>

      <h2 id="ch2-plane"><span class="sec-code">2.3</span> Áp lực thủy tĩnh lên tấm phẳng ngập nước (White §2.5)</h2>
      <p>Xét tấm phẳng diện tích $A$, nằm trong mặt phẳng nghiêng góc $\alpha$ so với mặt thoáng (giao tuyến tại $O$, trục $Oy$ chạy dọc theo tấm từ $O$ xuống dưới). Gọi $C$ là <strong>trọng tâm hình học</strong> của tấm ($h_C = y_C \sin\alpha$) và $D$ là <strong>tâm áp lực</strong> (điểm đặt của hợp lực $F$).</p>

      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">1. Độ lớn áp lực (theo áp suất dư)</div>
          $$F = p_C \cdot A = \rho g h_C A$$
          <div class="formula-note">Phương của $F$ luôn <strong>vuông góc</strong> với mặt tấm và ép vào tấm. Nếu hai mặt đều tiếp xúc khí quyển $p_a$, $p_a$ tự triệt tiêu!</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">2. Vị trí tâm áp lực $D$ (đo từ $O$ dọc theo tấm)</div>
          $$y_D = y_C + \frac{I_{xx}}{y_C A}$$
          <div class="formula-note">Vì $I_{xx} \gt 0$ nên $y_D \gt y_C$: <strong>$D$ luôn nằm sâu hơn $C$</strong>! (Khi tấm ngập càng sâu, $y_C$ lớn → $D$ tiến sát về $C$.)</div>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Hình dạng tấm phẳng</th>
              <th>Diện tích $A$</th>
              <th>Mô-men quán tính $I_{xx}$ (qua trục ngang qua $C$)</th>
              <th>Ghi chú khi thay vào $y_D$</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Hình chữ nhật</strong> (rộng $b$, dài dọc $L$)</td>
              <td>$b L$</td>
              <td>$$\frac{b L^3}{12}$$</td>
              <td>Nếu mép trên chạm mặt thoáng ($y_C = L/2$): $y_D = \frac{2}{3} L$.</td>
            </tr>
            <tr>
              <td><strong>Hình tròn</strong> (bán kính $R$, đường kính $d$)</td>
              <td>$\pi R^2$</td>
              <td>$$\frac{\pi R^4}{4} = \frac{\pi d^4}{64}$$</td>
              <td>$e = y_D - y_C = \frac{R^2}{4 y_C}$.</td>
            </tr>
            <tr>
              <td><strong>Tam giác</strong> (đáy $b$, cao dọc $h$)</td>
              <td>$\frac{1}{2} b h$</td>
              <td>$$\frac{b h^3}{36}$$</td>
              <td>$C$ cách đáy $h/3$, cách đỉnh $2h/3$.</td>
            </tr>
            <tr>
              <td><strong>Nửa hình tròn</strong> (bán kính $R$, đáy ngang)</td>
              <td>$\frac{1}{2}\pi R^2$</td>
              <td>$0{,}1098\, R^4$</td>
              <td>$C$ cách đáy thẳng một đoạn $\frac{4R}{3\pi}$.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout tip">
        <div class="callout-title">💡 Quy trình 4 bước giải nhanh mọi bài cửa van phẳng (Bài 2)</div>
        <ol>
          <li>Xác định giao điểm $O$ và tính $y_A = h_A / \sin\alpha$, suy ra $y_C = y_A + L/2$ và $h_C = y_C \sin\alpha = h_A + \frac{L}{2}\sin\alpha$.</li>
          <li>Tính $F = \rho g h_C A$ (dùng $p_d$ nếu mặt sau hở ra khí quyển; nếu mặt trên bể kín có áp suất dư $p_0$, cộng thêm $p_0$ vào $p_C$ và dịch mặt thoáng tương đương lên thêm $\Delta h = p_0/(\rho g)$!).</li>
          <li>Tính $I_{xx}$ (<strong>chú ý:</strong> $L$ nằm dọc theo tấm nên mũ 3 rơi vào $L$, $b$ vuông góc mặt vẽ mũ 1!), rồi tính $y_D = OD$ và $AD = OD - OA$.</li>
          <li>Viết phương trình cân bằng mô-men quanh bản lề $A$: $\sum M_A = 0$ (ví dụ $F \cdot AD = T \cdot L$) để tìm lực giữ $T$.</li>
        </ol>
      </div>

      <!-- Interactive Lab: Flat Gate -->
      <div data-lab="gate"></div>

      <h2 id="ch2-atm"><span class="sec-code">2.4</span> Khí quyển tĩnh (nén được) &amp; Sai phân số</h2>
      <p>Với không khí, $\rho$ không còn là hằng số mà thay đổi theo độ cao $z$ qua $p = \rho R T$. Thay vào $\frac{dp}{dz} = -\rho g$ ta được $\frac{dp}{dz} = -\frac{g p}{R T(z)}$:</p>

      <div class="grid-2">
        <div class="formula-box indigo">
          <div class="formula-label">Tầng đối lưu: $T(z) = T_0 - \beta z$ (hay thi!)</div>
          $$p(z) = p_0 \left(1 - \frac{\beta z}{T_0}\right)^{\frac{g}{\beta R}}$$
          <div class="formula-note">Đặt $u = T_0 - \beta z \Rightarrow du = -\beta\,dz$ rồi tích phân $\int_{p_0}^p \frac{dp}{p} = \int_0^z \frac{-g\,dz}{R(T_0 - \beta z)}$.</div>
        </div>
        <div class="formula-box muted">
          <div class="formula-label">Tầng bình lưu đẳng nhiệt: $T(z) = T_0 = \text{const}$</div>
          $$p(z) = p_0 \exp\left(-\frac{g z}{R T_0}\right)$$
          <div class="formula-note">Nhiệt độ không đổi → tích phân trực tiếp $\ln(p/p_0) = -gz/(RT_0)$.</div>
        </div>
      </div>

      <h3>Tính gần đúng đạo hàm bằng sai phân (Finite Difference)</h3>
      <p>Từ khai triển Taylor quanh $z_i$ với bước lưới đều $\Delta z$: $p(z_i \pm \Delta z) = p_i \pm p_i'\Delta z + \frac{1}{2}p_i''\Delta z^2 \pm \frac{1}{6}p_i'''\Delta z^3 + \cdots$</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Phương pháp</th>
              <th>Công thức gần đúng $p'(z_i)$</th>
              <th>Bậc sai số cắt</th>
              <th>Ý nghĩa hình học &amp; Độ chính xác</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Sai phân tiến</strong> (Forward)</td>
              <td>$$\frac{p_{i+1} - p_i}{\Delta z}$$</td>
              <td>$O(\Delta z)$ — bậc 1</td>
              <td>Độ dốc cát tuyến nối $(z_i, p_i)$ và $(z_{i+1}, p_{i+1})$. Giảm $\Delta z$ 2 lần → sai số giảm 2 lần.</td>
            </tr>
            <tr>
              <td><strong>Sai phân lùi</strong> (Backward)</td>
              <td>$$\frac{p_i - p_{i-1}}{\Delta z}$$</td>
              <td>$O(\Delta z)$ — bậc 1</td>
              <td>Độ dốc cát tuyến nối $(z_{i-1}, p_{i-1})$ và $(z_i, p_i)$.</td>
            </tr>
            <tr>
              <td><strong>Sai phân trung tâm</strong> (Central)</td>
              <td>$$\frac{p_{i+1} - p_{i-1}}{2\Delta z}$$</td>
              <td>$O(\Delta z^2)$ — <strong>bậc 2</strong></td>
              <td>Cát tuyến nối $(z_{i-1}, p_{i-1})$ và $(z_{i+1}, p_{i+1})$ gần như song song tiếp tuyến! Giảm $\Delta z$ 2 lần → sai số giảm <strong>4 lần</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout trap">
        <div class="callout-title">⚠ 3 lỗi hay gặp ở Bài 3</div>
        <ul>
          <li><strong>Quên số 2 ở mẫu</strong> sai phân trung tâm: phải chia cho $2\Delta z = 1000\text{ m}$ (không phải $500\text{ m}$!).</li>
          <li><strong>Làm tròn số mũ quá sớm:</strong> $\frac{g}{\beta R} = \frac{9{,}81}{0{,}0065 \times 287} \approx 5{,}25864$. Nếu làm tròn thành $5{,}26$ sẽ sai lệch vài Pa; hãy giữ nguyên phân số trên máy tính!</li>
          <li><strong>Công thức sai số tương đối:</strong> $\varepsilon = \frac{|D_{\text{xấp xỉ}} - p'_{\text{đúng}}|}{|p'_{\text{đúng}}|} \times 100\%$ (nhớ lấy trị tuyệt đối vì $dp/dz \lt 0$!).</li>
        </ul>
      </div>

      <!-- Interactive Lab: Atmosphere & FDM -->
      <div data-lab="atm"></div>

      <h2 id="ch2-buoy"><span class="sec-code">2.5</span> Tóm tắt bổ trợ: Lực đẩy Archimedes &amp; Nổi (White §2.8)</h2>
      <div class="card card-tight">
        <p style="margin-bottom:4px"><strong>Độ lớn:</strong> $F_A = \rho_{\text{lỏng}} \, g \, V_{\text{chìm}}$, hướng thẳng đứng lên trên, đặt tại trọng tâm phần chất lỏng bị chiếm chỗ (tâm đẩy $B$). Vật nổi cân bằng khi $F_A = P = m_{\text{vật}} g \Rightarrow \frac{V_{\text{chìm}}}{V} = \frac{\rho_{\text{vật}}}{\rho_{\text{lỏng}}}$. Vật chìm hoàn toàn ổn định khi tâm đẩy $B$ nằm phía trên trọng tâm $G$.</p>
      </div>

      <div class="callout info">
        <div class="callout-title">✎ Sẵn sàng giải đề mẫu?</div>
        <p>Chuyển sang <a href="#problems"><strong>Bài tập tự luận (Bài 1, 2, 3)</strong></a> để xem nguyên văn đề thi mẫu, tự nhập đáp số và đối chiếu lời giải từng bước kèm thang điểm!</p>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch2() : ''}
      ${renderChecklist('ch2')}
      ${pager({ id: 'ch1', label: 'Chuyên đề 1' }, { id: 'ch3', label: 'Chuyên đề 3: Động học' })}
    `;
  }

  /* ========================================================================
     CHUYÊN ĐỀ 3: ĐỘNG HỌC CHẤT LỎNG & PT LIÊN TỤC
     ======================================================================== */
  function ch3() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Chuyên đề 03</span>
          <span class="badge amber">Bám sát ảnh đề cương 4.1 – 4.3</span>
          <span class="badge muted">White Ch. 4</span>
        </div>
        <h1>Động học chất lỏng &amp; Phương trình liên tục</h1>
        <p class="lead">Nghiên cứu hình học chuyển động của dòng chảy (vận tốc, gia tốc, đường dòng, xoáy) mà chưa xét đến lực gây ra nó — khớp từng đề mục 4.1.1 đến 4.3 trong ảnh đề cương của bạn.</p>
      </div>

      <div class="toc-strip">
        <a class="toc-chip" href="#ch3-411">4.1.1 Quỹ đạo &amp; Đường dòng</a>
        <a class="toc-chip" href="#ch3-412">4.1.2 Phân loại</a>
        <a class="toc-chip" href="#ch3-413">4.1.3 Lưu lượng</a>
        <a class="toc-chip" href="#ch3-414">4.1.4 Vận tốc &amp; Gia tốc</a>
        <a class="toc-chip" href="#ch3-415">4.1.5 Hàm dòng ψ</a>
        <a class="toc-chip" href="#ch3-416">4.1.6 Thế vận tốc φ</a>
        <a class="toc-chip" href="#ch3-42">4.2 PT Liên tục</a>
        <a class="toc-chip" href="#ch3-43">4.3 Xoáy &amp; Hoàn lưu</a>
      </div>

      <h2 id="ch3-411"><span class="sec-code">4.1.1</span> Quỹ đạo, Đường dòng &amp; Đường gân</h2>
      <div class="grid-3">
        <div class="card">
          <h3>Quỹ đạo (Pathline)</h3>
          <p>Đường đi thực tế của <strong>một phần tử chất lỏng duy nhất</strong> vạch ra theo thời gian (quan điểm Lagrange, như ảnh phơi sáng 1 hạt phát sáng).</p>
          $$\frac{dx}{dt} = u, \;\; \frac{dy}{dt} = v, \;\; \frac{dz}{dt} = w$$
        </div>
        <div class="card">
          <h3>Đường dòng (Streamline)</h3>
          <p>Đường cong tại <strong>một thời điểm cố định $t_0$</strong> mà tiếp tuyến tại mọi điểm trùng với vectơ vận tốc $\mathbf{V}$ (quan điểm Euler). Hai đường dòng <em>không cắt nhau</em> (trừ điểm dừng).</p>
          $$\frac{dx}{u} = \frac{dy}{v} = \frac{dz}{w}$$
        </div>
        <div class="card">
          <h3>Đường gân (Streakline)</h3>
          <p>Tập hợp tất cả các phần tử <strong>đã từng đi qua một điểm cố định</strong> trước đó (như vệt khói từ ống khói hay vệt mực bơm từ kim).</p>
          <p style="font-size:0.84rem"><strong>Khi nào 3 đường trùng nhau?</strong> Khi dòng chảy <strong>ổn định (dừng)</strong> ($\partial\mathbf{V}/\partial t = 0$)!</p>
        </div>
      </div>

      <h2 id="ch3-412"><span class="sec-code">4.1.2</span> Phân loại dòng chảy</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Tiêu chí</th><th>Cặp phân loại</th><th>Điều kiện toán học / Đặc trưng</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Theo thời gian</strong></td>
              <td>Ổn định (dừng) vs Không ổn định</td>
              <td>Ổn định: $\frac{\partial\mathbf{V}}{\partial t} = 0, \frac{\partial p}{\partial t} = 0$. (Chú ý: vận tốc vẫn có thể đổi theo <em>vị trí</em>!)</td>
            </tr>
            <tr>
              <td><strong>Theo không gian</strong></td>
              <td>Đều vs Không đều</td>
              <td>Đều: $\frac{\partial\mathbf{V}}{\partial s} = 0$ dọc đường dòng (ví dụ ống thẳng tiết diện không đổi). Ống Venturi là <em>không đều</em>.</td>
            </tr>
            <tr>
              <td><strong>Số chiều</strong></td>
              <td>1D, 2D, 3D</td>
              <td>1D (sông thẳng, ống), 2D (sông cong, dòng phẳng), 3D (cửa sông, hợp lưu).</td>
            </tr>
            <tr>
              <td><strong>Tính nén</strong></td>
              <td>Không nén được vs Nén được</td>
              <td>$\rho = \text{const}$ vs $\rho = \rho(p, T)$.</td>
            </tr>
            <tr>
              <td><strong>Trạng thái chảy</strong></td>
              <td>Chảy tầng (Laminar) vs Chảy rối (Turbulent)</td>
              <td>Phân biệt bằng số Reynolds $Re = \frac{\rho V D}{\mu} = \frac{VD}{\nu}$. Trong ống tròn: $Re \lt 2300$ tầng, $Re \gt 4000$ rối.</td>
            </tr>
            <tr>
              <td><strong>Tính quay</strong></td>
              <td>Không xoáy vs Có xoáy</td>
              <td>Không xoáy: $\nabla \times \mathbf{V} = \mathbf{0}$. Có xoáy: $\nabla \times \mathbf{V} \neq \mathbf{0}$.</td>
            </tr>
            <tr>
              <td><strong>Biên giới hạn</strong></td>
              <td>Có áp vs Không áp (hở)</td>
              <td>Chảy đầy trong ống kín (không có mặt thoáng) vs sông, kênh (có mặt thoáng tiếp xúc khí quyển).</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="ch3-413"><span class="sec-code">4.1.3</span> Lưu lượng &amp; Vận tốc trung bình</h2>
      <div class="formula-box">
        <div class="formula-label">Lưu lượng thể tích $Q$, Vận tốc trung bình $V_{\text{tb}}$ &amp; Lưu lượng khối $\dot{m}$</div>
        $$Q = \iint_A \mathbf{V}\cdot d\mathbf{A} = \iint_A V_n \, dA \;\; [\text{m}^3/\text{s}], \qquad V_{\text{tb}} = \frac{Q}{A}, \qquad \dot{m} = \rho Q \;\; [\text{kg/s}]$$
        <div class="formula-note">Lưu ý: $V_n$ là thành phần vận tốc <em>vuông góc</em> với mặt cắt $A$.</div>
      </div>

      <h2 id="ch3-414"><span class="sec-code">4.1.4</span> Trường vận tốc &amp; Gia tốc (Đạo hàm vật chất)</h2>
      <p>Theo phương pháp <strong>Euler</strong>, trường vận tốc $\mathbf{V}(x, y, z, t) = u\mathbf{i} + v\mathbf{j} + w\mathbf{k}$. Khi một phần tử di chuyển, vận tốc nó đổi vì 2 lý do: dòng tự đổi theo thời gian <em>và</em> phần tử trôi sang nơi khác có vận tốc khác!</p>
      <div class="formula-box amber">
        <div class="formula-label">Công thức gia tốc toàn phần (Material Derivative)</div>
        $$\mathbf{a} = \frac{D\mathbf{V}}{Dt} = \bbrace{\frac{\partial\mathbf{V}}{\partial t}}_{\text{Gia tốc cục bộ}} + \bbrace{u\frac{\partial\mathbf{V}}{\partial x} + v\frac{\partial\mathbf{V}}{\partial y} + w\frac{\partial\mathbf{V}}{\partial z}}_{\text{Gia tốc đối lưu } (\mathbf{V}\cdot\nabla)\mathbf{V}}$$
        <div class="formula-note">
          Khai triển 3 trục:
          $a_x = \frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z}$ &nbsp;(tương tự cho $a_y, a_z$).
        </div>
      </div>
      <div class="callout trap">
        <div class="callout-title">⚠ Bẫy hiểu nhầm rất hay gặp</div>
        <p><strong>Dòng ổn định ($\partial\mathbf{V}/\partial t = 0$) KHÔNG có nghĩa là gia tốc bằng 0!</strong> Ví dụ nước chảy ổn định qua ống Venturi thu hẹp: gia tốc cục bộ $= 0$, nhưng hạt nước vẫn tăng tốc khi chui qua cổ ống nhờ <strong>gia tốc đối lưu</strong> $u\frac{\partial u}{\partial x} \gt 0$!</p>
      </div>

      <h2 id="ch3-415"><span class="sec-code">4.1.5</span> Hàm dòng $\psi$ (Stream Function)</h2>
      <p>Áp dụng cho dòng <strong>2D phẳng, không nén được</strong> ($\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$). Ta định nghĩa hàm vô hướng $\psi(x, y)$ (theo quy ước chuẩn White §4.7):</p>
      <div class="formula-box">
        <div class="formula-label">Định nghĩa &amp; 3 tính chất vàng của hàm dòng $\psi$</div>
        $$u = \frac{\partial\psi}{\partial y}, \qquad v = -\frac{\partial\psi}{\partial x}$$
        <ul style="margin-top:8px;margin-bottom:0;font-size:0.9rem">
          <li><strong>Tự động thỏa PT liên tục:</strong> $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = \frac{\partial^2\psi}{\partial x\partial y} - \frac{\partial^2\psi}{\partial y\partial x} = 0$.</li>
          <li><strong>Mỗi đường $\psi = \text{const}$ là một đường dòng:</strong> vì $d\psi = \frac{\partial\psi}{\partial x}dx + \frac{\partial\psi}{\partial y}dy = -v\,dx + u\,dy = 0 \Rightarrow \frac{dx}{u} = \frac{dy}{v}$.</li>
          <li><strong>Hiệu giá trị $\psi$ chính là lưu lượng đơn vị:</strong> $q = \int d\psi = \psi_2 - \psi_1$ (đơn vị $\text{m}^2/\text{s}$, tức $\text{m}^3/\text{s}$ trên 1 m bề rộng) chảy giữa hai đường dòng $\psi_1$ và $\psi_2$.</li>
        </ul>
      </div>

      <h2 id="ch3-416"><span class="sec-code">4.1.6</span> Thế vận tốc $\phi$ (Velocity Potential)</h2>
      <p>Chỉ tồn tại khi dòng chảy <strong>không xoáy</strong> ($\nabla \times \mathbf{V} = \mathbf{0}$). Dùng được cho cả 2D và 3D:</p>
      <div class="formula-box teal">
        <div class="formula-label">Định nghĩa &amp; Phương trình Laplace</div>
        $$\mathbf{V} = \nabla\phi \;\Longleftrightarrow\; u = \frac{\partial\phi}{\partial x}, \;\; v = \frac{\partial\phi}{\partial y}, \;\; w = \frac{\partial\phi}{\partial z}$$
        <div class="formula-note">
          Khi dòng <strong>vừa không nén được vừa không xoáy</strong> (<em>dòng thế</em>):
          $$\nabla^2\phi = \frac{\partial^2\phi}{\partial x^2} + \frac{\partial^2\phi}{\partial y^2} = 0 \quad \text{và} \quad \nabla^2\psi = 0$$
          Đường đẳng thế ($\phi = C_1$) và đường dòng ($\psi = C_2$) luôn <strong>vuông góc nhau</strong> ($\nabla\phi \cdot \nabla\psi = 0$, tạo thành lưới dòng chảy).
        </div>
      </div>

      <div class="callout tip">
        <div class="callout-title">💡 Mẹo kiểm tra nhanh đề thi &amp; Quan hệ Cauchy–Riemann</div>
        <ul>
          <li>Tồn tại $\psi \iff$ thỏa <strong>liên tục</strong> ($\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$). (Dòng có xoáy vẫn có thể có $\psi$!)</li>
          <li>Tồn tại $\phi \iff$ <strong>không xoáy</strong> ($\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0$).</li>
          <li>Tồn tại cả hai: $\frac{\partial\phi}{\partial x} = \frac{\partial\psi}{\partial y}$ và $\frac{\partial\phi}{\partial y} = -\frac{\partial\psi}{\partial x}$.</li>
          <li><em>Ghi chú nhỏ:</em> Một số giáo trình tiếng Việt dùng quy ước ngược dấu $u = -\partial\phi/\partial x$ hoặc $u = -\partial\psi/\partial y$. Khi làm bài, hãy <strong>ghi rõ quy ước bạn chọn (theo White)</strong> ngay dòng đầu!</li>
        </ul>
      </div>

      <h2 id="ch3-42"><span class="sec-code">4.2</span> Phương trình liên tục (Bảo toàn khối lượng)</h2>
      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">Dạng vi phân 3D tổng quát (Slide p.4)</div>
          $$\frac{\partial\rho}{\partial t} + \frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z} = 0$$
          <div class="formula-note">Viết gọn: $\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho\mathbf{V}) = 0$.</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">Dạng tích phân cho ống dẫn 1D</div>
          $$\rho_1 A_1 V_1 = \rho_2 A_2 V_2 \overarrow{\rho = \text{const}} A_1 V_1 = A_2 V_2 = Q$$
          <div class="formula-note">Tiết diện càng nhỏ → vận tốc càng lớn!</div>
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead><tr><th>5 trường hợp đặc biệt (Slide trang 5)</th><th>Dạng phương trình liên tục</th></tr></thead>
          <tbody>
            <tr><td>1D không nén được (sông thẳng)</td><td>$$\frac{\partial u}{\partial x} = 0$$</td></tr>
            <tr><td>2D không nén được (sông cong, đồng bằng lũ)</td><td>$$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$$</td></tr>
            <tr><td>3D không nén được (cửa sông, hợp lưu)</td><td>$$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$$</td></tr>
            <tr><td>Không ổn định, nén được, vận tốc thông thường</td><td>$$\frac{\partial\rho}{\partial t} + \rho\left(\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z}\right) = 0$$</td></tr>
            <tr><td>Không ổn định, nén được, vận tốc cực lớn</td><td>$$\frac{\partial\rho}{\partial t} + \frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z} = 0$$</td></tr>
          </tbody>
        </table>
      </div>

      <h2 id="ch3-43"><span class="sec-code">4.3</span> Dòng xoáy &amp; không xoáy, Độ xoáy &amp; Hoàn lưu</h2>
      <div class="formula-box indigo">
        <div class="formula-label">Vectơ độ xoáy (Vorticity) $\boldsymbol{\zeta}$ &amp; Vận tốc góc $\boldsymbol{\omega}$</div>
        $$\boldsymbol{\zeta} = \nabla \times \mathbf{V} = \operatorname{curl}\mathbf{V} = \begin{vmatrix} \mathbf{i} & \mathbf{j} & \mathbf{k} \\ \frac{\partial}{\partial x} & \frac{\partial}{\partial y} & \frac{\partial}{\partial z} \\ u & v & w \end{vmatrix} = 2\boldsymbol{\omega}$$
        <div class="formula-note">
          Trong mặt phẳng $Oxy$ (2D): chỉ còn thành phần $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 2\omega_z$.
          Dòng <strong>không xoáy</strong> khi và chỉ khi $\zeta_z = 0$ (tức $\frac{\partial v}{\partial x} = \frac{\partial u}{\partial y}$).
        </div>
      </div>

      <div class="formula-box">
        <div class="formula-label">Hoàn lưu vận tốc (Circulation) $\Gamma$ &amp; Định lý Stokes</div>
        $$\Gamma = \oint_C \mathbf{V}\cdot d\mathbf{r} = \oint_C (u\,dx + v\,dy) = \iint_A (\nabla\times\mathbf{V})\cdot d\mathbf{A} = \iint_A \zeta_z \, dA \;\; [\text{m}^2/\text{s}]$$
        <div class="formula-note">Với đường cong kín $C$ bao quanh miền <em>không xoáy</em> (không chứa điểm kỳ dị), luôn có $\Gamma = 0$!</div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 style="margin-top:0;color:var(--crimson)">Xoáy cưỡng bức (Forced vortex)</h3>
          <p>Giống nước trong cốc xoay đều như vật rắn: $v_\theta = \omega r$, $v_r = 0$.</p>
          <p>$\zeta_z = 2\omega \neq 0$ → <strong>CÓ XOÁY</strong>! Hoàn lưu vòng tròn bán kính $R$: $\Gamma = 2\pi\omega R^2$.</p>
        </div>
        <div class="card">
          <h3 style="margin-top:0;color:var(--teal)">Xoáy tự do (Free vortex)</h3>
          <p>Giống nước xoáy thoát chậu rửa: $v_\theta = \frac{K}{r}$, $v_r = 0$ (tâm $r=0$ kỳ dị).</p>
          <p>$\zeta_z = 0$ (với $r \gt 0$) → <strong>KHÔNG XOÁY</strong>! (Hạt đi vòng tròn nhưng không tự quay quanh mình!) $\Gamma = 2\pi K = \text{const}$.</p>
        </div>
      </div>

      <!-- Interactive Lab: 2D Flow field with draggable paddle wheel -->
      <div data-lab="flow2d"></div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch3() : ''}
      ${renderChecklist('ch3')}
      ${pager({ id: 'ch2', label: 'Chuyên đề 2: Tĩnh học' }, { id: 'ch4', label: 'Chuyên đề 4: Bernoulli' })}
    `;
  }

  /* ========================================================================
     CHUYÊN ĐỀ 4: ĐỊNH LÝ BERNOULLI & ỨNG DỤNG
     ======================================================================== */
  function ch4() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Chuyên đề 04</span>
          <span class="badge amber">Bám sát ảnh đề cương 4.4</span>
          <span class="badge muted">White Ch. 3 (§3.6–3.7)</span>
        </div>
        <h1>Định lý Bernoulli, Năng lượng &amp; Enthalpy</h1>
        <p class="lead">Phương trình bảo toàn cơ năng nổi tiếng nhất của cơ học chất lỏng, cùng phần mở rộng <strong>Enthalpy &amp; Phương trình năng lượng tích phân (White §3.6)</strong> — nơi sinh ra tổn thất ma sát $h_f$ và công thức chuyển đổi các loại enthalpy.</p>
      </div>

      <div class="toc-strip">
        <a class="toc-chip" href="#ch4-enthalpy">4.4.5 Enthalpy &amp; Bảng quy đổi</a>
        <a class="toc-chip" href="#ch4-444">4.4.4 Chứng minh Bernoulli</a>
      </div>

      <h2><span class="sec-code">4.4.1</span> Ba dạng viết &amp; 5 giả thiết bắt buộc</h2>
      <div class="formula-box">
        <div class="formula-label">Dạng áp suất [Pa] — hay dùng nhất</div>
        $$p_1 + \frac{1}{2}\rho V_1^2 + \rho g z_1 = p_2 + \frac{1}{2}\rho V_2^2 + \rho g z_2 = \text{const}$$
      </div>
      <div class="formula-box teal">
        <div class="formula-label">Dạng cột áp [m] — chia hai vế cho $\gamma = \rho g$</div>
        $$\bbrace{z_1}_{\text{vị năng}} + \bbrace{\frac{p_1}{\gamma}}_{\text{áp năng}} + \bbrace{\frac{V_1^2}{2g}}_{\text{động năng}} = z_2 + \frac{p_2}{\gamma} + \frac{V_2^2}{2g} = H = \text{const}$$
        <div class="formula-note">
          Dạng năng lượng đơn vị khối lượng [J/kg] (chia cho $\rho$): $\frac{p}{\rho} + \frac{V^2}{2} + gz = \text{const}$.
        </div>
      </div>

      <div class="grid-2">
        <div class="callout trap" style="margin:0">
          <div class="callout-title">⚠ 5 điều kiện áp dụng Bernoulli (hay hỏi lý thuyết!)</div>
          <ol>
            <li><strong>Ổn định</strong> (dừng): $\partial/\partial t = 0$.</li>
            <li><strong>Không nén được</strong>: $\rho = \text{const}$.</li>
            <li><strong>Không nhớt</strong> (lý tưởng): $\mu = 0$, bỏ qua ma sát.</li>
            <li>Áp dụng <strong>dọc theo 1 đường dòng</strong> (nếu dòng <em>không xoáy</em> thì $H = \text{const}$ trên <strong>khắp</strong> miền dòng chảy!).</li>
            <li><strong>Không có bơm/tuabin</strong> (không trao đổi công trục) và không trao đổi nhiệt giữa 1 và 2.</li>
          </ol>
        </div>
        <div class="card">
          <h3 style="margin-top:0">Áp suất tĩnh, động, toàn phần &amp; EGL / HGL</h3>
          <ul>
            <li><strong>Áp suất tĩnh:</strong> $p$ (đo vuông góc dòng chảy).</li>
            <li><strong>Áp suất động:</strong> $p_{\text{động}} = \frac{1}{2}\rho V^2$.</li>
            <li><strong>Áp suất toàn phần (hãm):</strong> $p_0 = p + \frac{1}{2}\rho V^2$ (tại điểm dừng $V = 0$).</li>
            <li><strong>Đường đo áp (HGL):</strong> cao độ $z + \frac{p}{\gamma}$ (mực nước trong ống piezometer).</li>
            <li><strong>Đường năng (EGL):</strong> cao độ $z + \frac{p}{\gamma} + \frac{V^2}{2g}$ — luôn nằm cao hơn HGL đúng $\frac{V^2}{2g}$!</li>
          </ul>
        </div>
      </div>

      <h2><span class="sec-code">4.4.2</span> Ba ứng dụng kinh điển hay ra thi</h2>
      <div class="grid-3">
        <div class="card">
          <h3>1. Ống Venturi (đo lưu lượng)</h3>
          <p>Kết hợp $A_1 V_1 = A_2 V_2$ với Bernoulli (ống ngang $z_1 = z_2$):</p>
          $$V_1 = \sqrt{\frac{2(p_1 - p_2)}{\rho\left[(A_1/A_2)^2 - 1\right]}}$$
          $$Q = A_2 \sqrt{\frac{2(p_1 - p_2)}{\rho\left[1 - (A_2/A_1)^2\right]}}$$
          <p style="font-size:0.81rem">Nếu dùng áp kế chữ U thủy ngân chênh $h_{\text{Hg}}$: $p_1 - p_2 = (\rho_{\text{Hg}} - \rho)g h_{\text{Hg}}$.</p>
        </div>
        <div class="card">
          <h3>2. Ống Pitot (đo vận tốc)</h3>
          <p>Miệng ống hướng thẳng vào dòng làm chất lỏng dừng lại ($V_2 = 0$), đo được áp suất hãm $p_0$:</p>
          $$p + \frac{1}{2}\rho V^2 = p_0$$
          $$V = \sqrt{\frac{2(p_0 - p)}{\rho}} = \sqrt{2 g \Delta h}$$
          <p style="font-size:0.81rem">Với $\Delta h$ là độ cao cột nước nhô lên trong ống Pitot so với mặt thoáng (hoặc ống piezometer).</p>
        </div>
        <div class="card">
          <h3>3. Lỗ thoát Torricelli</h3>
          <p>Thùng rất lớn ($A_1 \gg A_2 \Rightarrow V_1 \approx 0$), cả mặt thoáng (1) và tia phun tự do (2) đều hở ra khí quyển ($p_1 = p_2 = p_a$):</p>
          $$V_2 = \sqrt{2 g h}$$
          <p style="font-size:0.81rem">Với $h = z_1 - z_2$. Không phụ thuộc khối lượng riêng $\rho$ nếu bỏ qua ma sát!</p>
        </div>
      </div>

      <!-- Interactive Lab: Venturi -->
      <div data-lab="venturi"></div>

      <h2><span class="sec-code">4.4.3</span> Mở rộng: Phương trình năng lượng cho chất lỏng thực <span class="badge muted" style="font-size:0.7rem">Bổ trợ White §3.6</span></h2>
      <div class="formula-box indigo">
        <div class="formula-label">Khi có bơm ($h_p$), tuabin ($h_t$) và tổn thất cột áp ($h_w = h_f + h_m$)</div>
        $$\left(z_1 + \frac{p_1}{\gamma} + \alpha_1\frac{V_1^2}{2g}\right) + h_p = \left(z_2 + \frac{p_2}{\gamma} + \alpha_2\frac{V_2^2}{2g}\right) + h_t + h_w$$
        <div class="formula-note">
          Tổn thất $h_w \ge 0$ luôn nằm ở <strong>vế hạ lưu (mặt cắt 2)</strong> — năng lượng luôn giảm theo chiều chảy! Công suất bơm hữu ích: $N = \rho g Q h_p = \gamma Q h_p$ [W]. (Hệ số hiệu chỉnh Coriolis $\alpha = 1$ với dòng đều, $\approx 1{,}05$ rối, $= 2$ tầng parabol.)
        </div>
      </div>

      <div class="callout info">
        <div class="callout-title">✎ Mẹo chọn 2 điểm (1) và (2) khi giải bài Bernoulli</div>
        <p>Luôn ưu tiên chọn điểm có sẵn 2–3 đại lượng biết trước: <strong>mặt thoáng bể lớn</strong> ($p = 0$ dư, $V \approx 0$) và <strong>miệng tia phun tự do ra không khí</strong> ($p = 0$ dư). Đừng quên: phải dùng <em>cùng một hệ áp suất</em> (cả hai cùng dư, hoặc cả hai cùng tuyệt đối) ở hai vế!</p>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch4() : ''}
      ${renderChecklist('ch4')}
      ${pager({ id: 'ch3', label: 'Chuyên đề 3: Động học' }, { id: 'ch5', label: 'Chuyên đề 5: N–S & Reynolds' })}
    `;
  }

  /* ========================================================================
     CHUYÊN ĐỀ 5: NAVIER–STOKES, REYNOLDS & SÓNG NƯỚC NÔNG
     ======================================================================== */
  function ch5() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Chuyên đề 05</span>
          <span class="badge indigo">Bám sát Slide PDF 32 trang</span>
          <span class="badge muted">White Ch. 4 (§4.3)</span>
        </div>
        <h1>Navier–Stokes, Reynolds &amp; Sóng nước nông</h1>
        <p class="lead">Tóm tắt trực quan toàn bộ slide <em>"Phương trình toán học mô tả dòng chảy trong sông"</em> (TS. Phạm Văn Chiến — ĐH Thủy lợi). Thay vì học vẹt từng ký hiệu dài dòng, hãy nắm <strong>chuỗi suy diễn 4 tầng</strong> từ định luật II Newton!</p>
      </div>

      <!-- Lineage diagram -->
      <div class="lineage">
        <div class="lineage-step">
          <div class="lineage-via">TẦNG 1 • CÂN BẰNG LỰC 3D</div>
          <strong>Navier–Stokes (tức thời)</strong>
          Áp dụng $\Sigma\mathbf{F} = m\mathbf{a}$ cho phân tố $dx\,dy\,dz$ ($\rho, \mu = \text{const}$).
        </div>
        <div class="lineage-step">
          <div class="lineage-via">TẦNG 2 • TRUNG BÌNH THỜI GIAN</div>
          <strong>Reynolds — RANS</strong>
          Tách $V = \bar{V} + V'$ để mô tả dòng chảy rối → xuất hiện <em>ứng suất Reynolds</em>.
        </div>
        <div class="lineage-step">
          <div class="lineage-via">TẦNG 3 • TÍCH PHÂN ĐỘ SÂU</div>
          <strong>Sóng nước nông 2D</strong>
          Giả thiết áp suất thủy tĩnh dọc $Oz$, tích phân từ đáy $z_b$ đến mặt thoáng $\eta$.
        </div>
        <div class="lineage-step">
          <div class="lineage-via">TẦNG 4 • ỨNG DỤNG THỰC TẾ</div>
          <strong>Mô hình thủy động lực</strong>
          MIKE 11/21, SOBEK, TELEMAC, HydroGIS, DELTA mô phỏng vùng ĐBSCL.
        </div>
      </div>

      <div class="toc-strip">
        <a class="toc-chip" href="#ch5-ns">5.1 Navier–Stokes</a>
        <a class="toc-chip" href="#ch5-lamb">5.1.2 Suy ra Bernoulli</a>
        <a class="toc-chip" href="#ch5-rans">5.2 Reynolds (RANS)</a>
        <a class="toc-chip" href="#ch5-energy">5.2.2 PT Năng lượng (Enthalpy)</a>
        <a class="toc-chip" href="#ch5-swe">5.3 Sóng nước nông</a>
        <a class="toc-chip" href="#ch5-fdm">5.4 Sai phân hữu hạn (FDM)</a>
        <a class="toc-chip" href="#ch5-mekong">5.5 Mô hình ĐBSCL</a>
      </div>

      <h2 id="ch5-ns"><span class="sec-code">5.1</span> Hệ phương trình Navier–Stokes (3D, không nén được)</h2>
      <p>Áp dụng định luật II Newton cho vi phân thể tích khống chế $dx\,dy\,dz$ có khối lượng $dm = \rho\,dx\,dy\,dz$:</p>
      <div class="formula-box">
        $$\sum \mathbf{F} = \mathbf{G} + \mathbf{P} + \mathbf{F}_{\text{msdh}} = \rho\,dx\,dy\,dz\,\frac{D\mathbf{V}}{Dt}$$
        <div class="formula-note">
          Chia hai vế cho $dx\,dy\,dz$, dùng định luật ứng suất Newton $\tau_{ij} = \mu\left(\frac{\partial u_i}{\partial x_j} + \frac{\partial u_j}{\partial x_i}\right)$, $\sigma_{ii} = 2\mu\frac{\partial u_i}{\partial x_i}$ và thay $\nabla\cdot\mathbf{V} = 0$ để gọn thành $\mu\nabla^2 u$.
        </div>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch5NS() : ''}

      <!-- Interactive Equation Explorer -->
      <div class="eq-explorer" id="nsExplorer">
        <div class="formula-label" style="text-align:center;margin-bottom:6px">👆 Bấm vào từng số hạng trong phương trình Navier–Stokes (trục Oz) để xem ý nghĩa</div>
        <div class="eq-terms-row">
          <button type="button" class="eq-term t-inertia active" data-term="local">$\rho \frac{\partial w}{\partial t}$</button>
          <span class="eq-op">+</span>
          <button type="button" class="eq-term t-inertia" data-term="conv">$\rho\left(u\frac{\partial w}{\partial x} + v\frac{\partial w}{\partial y} + w\frac{\partial w}{\partial z}\right)$</button>
          <span class="eq-op">=</span>
          <button type="button" class="eq-term t-pressure" data-term="press">$-\frac{\partial p}{\partial z}$</button>
          <span class="eq-op">−</span>
          <button type="button" class="eq-term t-gravity" data-term="grav">$\frac{\partial(\rho g z)}{\partial z}$</button>
          <span class="eq-op">+</span>
          <button type="button" class="eq-term t-viscous" data-term="visc">$\mu\left(\frac{\partial^2 w}{\partial x^2} + \frac{\partial^2 w}{\partial y^2} + \frac{\partial^2 w}{\partial z^2}\right)$</button>
        </div>
        <div class="eq-detail" id="nsDetail">
          <strong>Lực quán tính cục bộ:</strong> Đặc trưng cho chuyển động <em>không ổn định</em> (vận tốc đổi theo thời gian tại 1 điểm cố định). Triệt tiêu bằng 0 khi dòng ổn định! (Trong slide p.7: xuất hiện khi đổi biên độ, đổi phương — như sóng trọng lực nước sâu — hoặc đổi cả hai như dòng rối.)
        </div>
      </div>

      <div class="formula-box indigo">
        <div class="formula-label">Hệ 4 phương trình Navier–Stokes đầy đủ (4 ẩn: $u, v, w, p$ — Slide p.12)</div>
        $$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$$
        $$\rho\left(\frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z}\right) = -\frac{\partial p}{\partial x} + \mu\nabla^2 u$$
        $$\rho\left(\frac{\partial v}{\partial t} + u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y} + w\frac{\partial v}{\partial z}\right) = -\frac{\partial p}{\partial y} + \mu\nabla^2 v$$
        $$\rho\left(\frac{\partial w}{\partial t} + u\frac{\partial w}{\partial x} + v\frac{\partial w}{\partial y} + w\frac{\partial w}{\partial z}\right) = -\frac{\partial p}{\partial z} - \rho g + \mu\nabla^2 w$$
        <div class="formula-note">
          Với $\nabla^2 = \frac{\partial^2}{\partial x^2} + \frac{\partial^2}{\partial y^2} + \frac{\partial^2}{\partial z^2}$ (toán tử Laplace).
          <strong>Đặc điểm toán học (nhớ kỹ!):</strong> Hệ phương trình vi phân đạo hàm riêng <strong>cấp 2</strong> (do $\nabla^2$) và <strong>phi tuyến</strong> (do tích $u\frac{\partial u}{\partial x}, \dots$).
        </div>
      </div>

      <details class="acc">
        <summary>Xem chi tiết cách rút gọn lực nhớt ra $\mu\nabla^2 u$ (Slide p.9–11)</summary>
        <p>Theo trục $Ox$, tổng ứng suất nhớt trên đơn vị thể tích là $\frac{\partial\sigma_{xx}}{\partial x} + \frac{\partial\tau_{yx}}{\partial y} + \frac{\partial\tau_{zx}}{\partial z}$. Thay $\sigma_{xx} = 2\mu\frac{\partial u}{\partial x}$, $\tau_{yx} = \mu\left(\frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\right)$, $\tau_{zx} = \mu\left(\frac{\partial w}{\partial x} + \frac{\partial u}{\partial z}\right)$ (với $\mu = \text{const}$):</p>
        $$= \mu\frac{\partial}{\partial x}\bbrace{\left(\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z}\right)}_{= 0 \text{ (liên tục)}} + \mu\left(\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2}\right) = \mu\nabla^2 u$$
      </details>

      <h3 id="ch5-lamb">5.1.2. Từ Navier–Stokes dạng vector (Lamb) → Định lý Bernoulli!</h3>
      <p>Gạt 3 công tắc giả thiết bên dưới để thấy từng số hạng bị gạch bỏ giống hệt Slide trang 13:</p>
      <div class="card">
        <div class="toggle-switches" id="lambSwitches">
          <label class="switch-pill"><input type="checkbox" data-lamb="steady"> 1. Dòng ổn định ($\partial\mathbf{V}/\partial t = 0$)</label>
          <label class="switch-pill"><input type="checkbox" data-lamb="irrot"> 2. Không xoáy ($\operatorname{curl}\mathbf{V} = 0$)</label>
          <label class="switch-pill"><input type="checkbox" data-lamb="inviscid"> 3. Lý tưởng ($\mu = 0$)</label>
        </div>
        <div class="lamb-eq">
          <span>$\operatorname{grad}\!\left(\rho\frac{V^2}{2} + p + \rho g z\right) =$</span>
          <span class="lamb-term" id="lt-steady">$-\rho\frac{\partial\mathbf{V}}{\partial t}$</span>
          <span class="lamb-term" id="lt-irrot">$-\rho(\operatorname{curl}\mathbf{V})\times\mathbf{V}$</span>
          <span class="lamb-term" id="lt-inviscid">$+\,\mu\nabla^2\mathbf{V}$</span>
        </div>
        <div class="eq-detail" id="lambResult" style="margin-top:12px">
          Đang ở dạng <strong>Navier–Stokes tổng quát</strong> (chất lỏng không nén được). Hãy bật dần cả 3 giả thiết!
        </div>
      </div>

      <h2 id="ch5-rans"><span class="sec-code">5.2</span> Hệ phương trình Reynolds — RANS (Dòng chảy rối)</h2>
      <p>Trong thực tế (sông, kênh, ống), dòng chảy hầu hết là <strong>chảy rối</strong> — vận tốc và áp suất tức thời dao động hỗn loạn cực nhanh nên rất khó tích phân trực tiếp Navier–Stokes. Năm 1895, Osborne Reynolds đề xuất <strong>lấy trung bình theo thời gian</strong>:</p>
      <div class="formula-box teal">
        <div class="formula-label">Phép phân tách Reynolds (Slide p.15)</div>
        $$V = \bar{V} + V', \qquad p = \bar{p} + p'$$
        $$\bar{V} = \frac{1}{T}\int_0^T V\,dt, \qquad \overline{V'} = \frac{1}{T}\int_0^T V'\,dt = 0, \qquad \overline{p'} = 0$$
        <div class="formula-note"><strong>Chú ý cực quan trọng:</strong> Trung bình của một dao động bằng 0 ($\overline{u'} = 0$), <em>nhưng</em> trung bình của <strong>tích hai dao động</strong> nói chung <strong>KHÁC 0</strong> ($\overline{u'^2} \gt 0$, $\overline{u'w'} \neq 0$)!</div>
      </div>

      <div data-lab="turbulence"></div>

      <details class="acc">
        <summary>Xem từng bước lấy trung bình thời gian số hạng đối lưu $\overline{u\frac{\partial w}{\partial x}}$ (Slide p.16–17)</summary>
        <p>Thay $u = \bar{u} + u'$ và $w = \bar{w} + w'$, tách thành 4 tích phân:</p>
        $$\overline{u\frac{\partial w}{\partial x}} = \bar{u}\frac{\partial\bar{w}}{\partial x} + \cancel{\bar{u}\frac{\partial\overline{w'}}{\partial x}} + \cancel{\overline{u'}\frac{\partial\bar{w}}{\partial x}} + \overline{u'\frac{\partial w'}{\partial x}} = \bar{u}\frac{\partial\bar{w}}{\partial x} + \overline{u'\frac{\partial w'}{\partial x}}$$
        <p>Cộng 3 trục $x, y, z$ và dùng PT liên tục cho thành phần dao động $\frac{\partial u'}{\partial x} + \frac{\partial v'}{\partial y} + \frac{\partial w'}{\partial z} = 0$, ta gộp được $u'\frac{\partial w'}{\partial x} + v'\frac{\partial w'}{\partial y} + w'\frac{\partial w'}{\partial z} = \frac{\partial(u'w')}{\partial x} + \frac{\partial(v'w')}{\partial y} + \frac{\partial(w'^2)}{\partial z}$, rồi chuyển sang vế phải!</p>
      </details>

      <div class="formula-box amber">
        <div class="formula-label">Hệ phương trình Reynolds (RANS — Slide p.18)</div>
        $$\frac{\partial\bar{u}}{\partial x} + \frac{\partial\bar{v}}{\partial y} + \frac{\partial\bar{w}}{\partial z} = 0$$
        $$\rho\left(\frac{\partial\bar{u}}{\partial t} + \bar{u}\frac{\partial\bar{u}}{\partial x} + \bar{v}\frac{\partial\bar{u}}{\partial y} + \bar{w}\frac{\partial\bar{u}}{\partial z}\right) = -\frac{\partial\bar{p}}{\partial x} + \mu\nabla^2\bar{u} - \rho\left(\frac{\partial\overline{u'^2}}{\partial x} + \frac{\partial\overline{u'v'}}{\partial y} + \frac{\partial\overline{u'w'}}{\partial z}\right)$$
        <div class="formula-note">Tương tự cho trục $Oy$ và $Oz$ (trục $Oz$ thêm $-\frac{\partial(\rho gz)}{\partial z}$).</div>
      </div>

      <div class="callout info">
        <div class="callout-title">🔑 Sự khác biệt duy nhất giữa Reynolds và Navier–Stokes</div>
        <p>Về hình thức, hai hệ phương trình giống hệt nhau, chỉ khác:</p>
        <ul>
          <li>Mọi biến vận tốc và áp suất đều chuyển sang <strong>giá trị trung bình thời gian</strong> ($\bar{u}, \bar{v}, \bar{w}, \bar{p}$).</li>
          <li>Xuất hiện thêm thành phần <strong>ứng suất Reynolds</strong> (ứng suất rối): $\tau_{ij}^{\text{R}} = -\rho\overline{u_i' u_j'}$ — sinh ra do lực quán tính đối lưu của các dao động rối (làm tăng mạnh sự trao đổi động lượng giữa các lớp nước; về thứ nguyên $[\rho u' w'] = \text{Pa} = [\text{ứng suất}]$!).</li>
        </ul>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch5RANS() : ''}

      <h2 id="ch5-swe"><span class="sec-code">5.3</span> Hệ phương trình sóng nước nông 2D (Saint-Venant 2D)</h2>
      <p>Khi mô phỏng sông, hồ, cửa biển (bề rộng/chiều dài sóng <em>rất lớn</em> so với độ sâu $h$), ta tích phân hệ Reynolds theo toàn bộ độ sâu từ đáy $z_b$ đến mặt thoáng $z_s$ (hoặc $\eta$).</p>

      <div class="grid-2">
        <div class="formula-box">
          <div class="formula-label">PT liên tục 2D — có mưa $i$ &amp; thấm $i_b$ (Slide p.21)</div>
          $$\frac{\partial h}{\partial t} + \frac{\partial(h V_x)}{\partial x} + \frac{\partial(h V_y)}{\partial y} + i_b - i = 0$$
          <div class="formula-note">Với $h = z_w - z_b$, $V_x = \frac{1}{h}\int_{z_b}^{z_w} v_x\,dz$, $V_y = \frac{1}{h}\int_{z_b}^{z_w} v_y\,dz$.</div>
        </div>
        <div class="formula-box teal">
          <div class="formula-label">Dạng rút gọn (tích phân Leibniz, $i = i_b = 0$ — Slide p.26)</div>
          $$\frac{\partial\eta}{\partial t} + \frac{\partial(H\bar{u})}{\partial x} + \frac{\partial(H\bar{v})}{\partial y} = 0$$
          <div class="formula-note">Viết gọn: $\frac{\partial\eta}{\partial t} + \nabla\cdot(H\mathbf{u}) = 0$ (từ ĐK biên đáy không trượt và ĐK biên động học mặt thoáng $w|_\eta = \frac{\partial\eta}{\partial t} + u_\eta\frac{\partial\eta}{\partial x} + v_\eta\frac{\partial\eta}{\partial y}$).</div>
        </div>
      </div>

      <div class="formula-box indigo">
        <div class="formula-label">Giả thiết cốt lõi theo phương đứng $Oz$: Áp suất thủy tĩnh! (Slide p.23)</div>
        $$\frac{\partial\bar{p}}{\partial z} = -\rho g \;\Longrightarrow\; p = p_a + \rho g(z_s - z) \;\Longrightarrow\; -\frac{1}{\rho}\frac{\partial\bar{p}}{\partial x} = -g\frac{\partial z_s}{\partial x}$$
        <div class="formula-note">Vì vùng nước nông bỏ qua quán tính &amp; khuếch tán phương đứng, gradient áp suất ngang chính là <strong>độ dốc mặt thoáng</strong> $\frac{\partial z_s}{\partial x}$!</div>
      </div>

      <div class="card">
        <h3 style="margin-top:0">Phương trình động lượng 2D tích phân độ sâu (Slide p.24 &amp; p.27)</h3>
        $$\frac{\partial\bar{u}}{\partial t} + \frac{\partial\bar{u}^2}{\partial x} + \frac{\partial(\bar{v}\bar{u})}{\partial y} = \bbrace{-g\frac{\partial z_s}{\partial x}}_{\text{độ dốc mặt nước}} + \bbrace{\frac{1}{\rho}\left(\frac{\partial T_{xx}}{\partial x} + \frac{\partial T_{xy}}{\partial y}\right)}_{\text{ứng suất nhớt + rối}} + \bbrace{\frac{1}{h\rho}(\tau_{sx} - \tau_{bx})}_{\text{ma sát gió − ma sát đáy}} + \bbrace{f_c \bar{v}}_{\text{Coriolis}}$$
        <ul style="font-size:0.88rem;margin-top:8px">
          <li><strong>Ứng suất gió mặt thoáng $\tau_s$:</strong> $\tau_{sx} = \rho_a c_{fa} u_{\text{gió},x}\sqrt{u_{\text{gió},x}^2 + u_{\text{gió},y}^2}$.</li>
          <li><strong>Ứng suất ma sát đáy $\tau_b$ (Manning):</strong> $\tau_{bx} = \rho \frac{g n^2}{h^{1/3}} B_g \bar{u}\sqrt{\bar{u}^2 + \bar{v}^2}$ (với $n$ là hệ số nhám Manning, $B_g = \sqrt{1 + S_x^2 + S_y^2}$).</li>
          <li><strong>Ứng suất hiệu dụng $T_{ij}$:</strong> $T_{xx} = 2\rho(\nu + \nu_t)\frac{\partial u}{\partial x}$, $T_{yy} = 2\rho(\nu + \nu_t)\frac{\partial v}{\partial y}$, $T_{xy} = \rho(\nu + \nu_t)\left(\frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\right)$.</li>
        </ul>
      </div>

      <div class="callout note">
        <div class="callout-title">📌 3 lỗi đánh máy nhỏ cần chú ý trong Slide gốc</div>
        <ul>
          <li><strong>Trang 20:</strong> Công thức $V_x, V_y$ in $dx$ ở cuối tích phân, đúng phải là $dz$ (tích phân theo độ sâu $z_b \to z_w$).</li>
          <li><strong>Trang 24:</strong> $T_{yy}$ in $\frac{\partial v}{\partial x}$, đúng là $\frac{\partial v}{\partial y}$; số hạng Coriolis trên trục $Oy$ chuẩn là $-f_c\bar{u}$ (trái dấu với $+f_c\bar{v}$ trên $Ox$, khớp với dạng vector $+f\mathbf{k}\times\mathbf{u}$ ở trang 27).</li>
          <li><strong>Trang 27:</strong> Mục nhỏ ghi tiêu đề "a) Phương trình liên tục" nhưng nội dung là hệ hoàn chỉnh (liên tục + động lượng vector).</li>
        </ul>
      </div>

      ${root.FM && root.FM.deep ? root.FM.deep.ch5SV_FDM() : ''}

      <h2 id="ch5-mekong"><span class="sec-code">5.5</span> Tóm tắt nhanh các mô hình toán ĐBSCL (Slide p.28–32)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Mô hình</th><th>Chiều</th><th>Đơn vị / Tác giả (trong slide)</th></tr></thead>
          <tbody>
            <tr><td><strong>SOBEK / ISIS</strong></td><td>1D</td><td>Ủy ban sông Mê Kông (MRC — Decision Support Framework)</td></tr>
            <tr><td><strong>MIKE 11 / MIKE 21</strong></td><td>1D / 2D</td><td>Viện KHTL Miền Nam, Viện Quy hoạch (Dung et al., 2011; Nguyen et al., 2014)</td></tr>
            <tr><td><strong>TELEMAC</strong></td><td>2D / 3D</td><td>Nhóm nghiên cứu TELEMAC (Thong Nguyen et al., 2013; Vu et al., 2015)</td></tr>
            <tr><td><strong>2D-FEM</strong></td><td>2D</td><td>Phần tử hữu hạn (Pham et al., 2008)</td></tr>
            <tr><td><strong>HydroGIS</strong></td><td>1D (bán 2D)</td><td>Nguyễn Hữu Nhân (tích hợp GIS, lũ, mặn, tràn dầu)</td></tr>
            <tr><td><strong>DELTA</strong></td><td>1D</td><td>Nguyễn Tất Đắc (mô hình tích hợp ĐBSCL)</td></tr>
          </tbody>
        </table>
      </div>

      ${renderChecklist('ch5')}
      ${pager({ id: 'ch4', label: 'Chuyên đề 4: Bernoulli' }, { id: 'problems', label: 'Bài tập tự luận' })}
    `;
  }

  /* ========================================================================
     LABS HUB (tất cả 6 mô phỏng cùng 1 nơi)
     ======================================================================== */
  function labsHub() {
    return raw`
      <div class="page-head">
        <div class="eyebrow-row">
          <span class="badge primary">Phòng thí nghiệm ảo</span>
          <span class="badge teal">7 mô phỏng tương tác trực tiếp</span>
        </div>
        <h1>Kéo thanh trượt để "nhìn thấy" phương trình</h1>
        <p class="lead">Tất cả các mô phỏng đều chạy theo đúng công thức vật lý (có nút nạp sẵn số liệu của Đề thi mẫu Bài 1, 2, 3 và mô phỏng sóng lũ Saint-Venant 1D bằng sai phân hữu hạn).</p>
      </div>
      <div id="lab-utube" data-lab="utube"></div>
      <div id="lab-gate" data-lab="gate"></div>
      <div id="lab-atm" data-lab="atm"></div>
      <div id="lab-flow2d" data-lab="flow2d"></div>
      <div id="lab-venturi" data-lab="venturi"></div>
      <div id="lab-couette" data-lab="couette"></div>
      <div id="lab-svfdm" data-lab="svfdm"></div>
    `;
  }

  /* ========================================================================
     CHEAT SHEET (1-page printable)
     ======================================================================== */
  function cheatsheet() {
    return raw`
      <div class="page-head" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px">
        <div>
          <div class="eyebrow-row">
            <span class="badge primary">Sổ tay ôn nhanh</span>
            <span class="badge crimson">✕ Không gồm thành cong</span>
          </div>
          <h1>Bảng công thức cốt lõi — Cơ học Chất lỏng</h1>
          <p class="lead" style="margin-bottom:0">Bấm nút In để xuất ra 1–2 tờ A4 gọn gàng ôn trước giờ thi.</p>
        </div>
        <button class="btn btn-primary no-print" onclick="window.print()">🖨 In / Lưu PDF</button>
      </div>

      <div class="cheat-grid">
        <div class="cheat-box">
          <h3>1. Tính chất &amp; Hằng số</h3>
          <div class="cheat-item">$\rho = m/V$ &nbsp;|&nbsp; $\gamma = \rho g$ &nbsp;|&nbsp; $SG = \rho/\rho_n$</div>
          <div class="cheat-item">Khí lý tưởng: $p = \rho R T$ ($p$ tuyệt đối, $T$ = K)</div>
          <div class="cheat-item">Newton: $\tau = \mu \frac{du}{dy}$ &nbsp;|&nbsp; $\nu = \frac{\mu}{\rho}$</div>
          <div class="cheat-item">$g = 9{,}81\text{ m/s}^2$ &nbsp;|&nbsp; $\rho_n = 1000$ &nbsp;|&nbsp; $\rho_{\text{Hg}} = 13\,600\text{ kg/m}^3$</div>
          <div class="cheat-item">$p_a = 101\,325\text{ Pa}$ &nbsp;|&nbsp; $R = 287\text{ J/(kg}\cdot\text{K)}$</div>
          <div class="cheat-item">$1\text{ cm}^2 = 10^{-4}\text{ m}^2$ &nbsp;|&nbsp; $1\text{ lít} = 10^{-3}\text{ m}^3$</div>
        </div>

        <div class="cheat-box">
          <h3>2. Tĩnh học &amp; Tấm phẳng</h3>
          <div class="cheat-item">$\frac{dp}{dz} = -\rho g$ &nbsp;|&nbsp; Không nén: $p = p_0 + \rho g h$</div>
          <div class="cheat-item">$p_d = p_{\text{tđ}} - p_a$ &nbsp;|&nbsp; $p_{\text{ck}} = p_a - p_{\text{tđ}}$</div>
          <div class="cheat-item">Bình thông nhau: $\rho_n h_n = \rho_d h_d$; $x_1 S_1 = x_2 S_2$; $x_1 + x_2 = h_n$</div>
          <div class="cheat-item">Áp lực tấm phẳng: $F = \rho g h_C A$ (dư)</div>
          <div class="cheat-item">Tâm áp lực: $y_D = y_C + \frac{I_{xx}}{y_C A}$ ($y_A = h_A/\sin\alpha$)</div>
          <div class="cheat-item">Chữ nhật: $I_{xx} = \frac{bL^3}{12}$ | Tròn: $\frac{\pi R^4}{4}$ | Tam giác: $\frac{bh^3}{36}$</div>
          <div class="cheat-item">Archimedes: $F_A = \rho_{\text{lỏng}} g V_{\text{chìm}}$</div>
        </div>

        <div class="cheat-box">
          <h3>3. Khí quyển tĩnh &amp; Sai phân</h3>
          <div class="cheat-item">Đối lưu $T = T_0 - \beta z$: $$p(z) = p_0\left(1 - \frac{\beta z}{T_0}\right)^{\frac{g}{\beta R}}$$</div>
          <div class="cheat-item">Đẳng nhiệt $T = T_0$: $p(z) = p_0 e^{-gz/(RT_0)}$</div>
          <div class="cheat-item">Sai phân tiến $O(\Delta z)$: $p'_i \approx \frac{p_{i+1} - p_i}{\Delta z}$</div>
          <div class="cheat-item">Sai phân lùi $O(\Delta z)$: $p'_i \approx \frac{p_i - p_{i-1}}{\Delta z}$</div>
          <div class="cheat-item">Sai phân trung tâm $O(\Delta z^2)$: $p'_i \approx \frac{p_{i+1} - p_{i-1}}{2\Delta z}$</div>
          <div class="cheat-item">Sai số tương đối: $\varepsilon = \frac{|D_{\text{gđ}} - p'_{\text{đúng}}|}{|p'_{\text{đúng}}|}\times 100\%$</div>
        </div>

        <div class="cheat-box">
          <h3>4. Động học &amp; PT Liên tục</h3>
          <div class="cheat-item">Đường dòng: $\frac{dx}{u} = \frac{dy}{v} = \frac{dz}{w}$</div>
          <div class="cheat-item">Lưu lượng: $Q = \iint V_n\,dA = A V_{\text{tb}}$; $A_1 V_1 = A_2 V_2$</div>
          <div class="cheat-item">Gia tốc: $\mathbf{a} = \frac{\partial\mathbf{V}}{\partial t} + u\frac{\partial\mathbf{V}}{\partial x} + v\frac{\partial\mathbf{V}}{\partial y} + w\frac{\partial\mathbf{V}}{\partial z}$</div>
          <div class="cheat-item">Hàm dòng $\psi$ (2D): $u = \frac{\partial\psi}{\partial y}$, $v = -\frac{\partial\psi}{\partial x}$, $q = \psi_2 - \psi_1$</div>
          <div class="cheat-item">Thế vận tốc $\phi$: $u = \frac{\partial\phi}{\partial x}$, $v = \frac{\partial\phi}{\partial y}$, $w = \frac{\partial\phi}{\partial z}$</div>
          <div class="cheat-item">Liên tục 3D: $\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho\mathbf{V}) = 0 \overarrow{\rho=C} \frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$</div>
          <div class="cheat-item">Độ xoáy: $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 2\omega_z$ | Không xoáy: $\zeta_z = 0$</div>
          <div class="cheat-item">Hoàn lưu: $\Gamma = \oint_C \mathbf{V}\cdot d\mathbf{r} = \iint_A \zeta_z\,dA$</div>
        </div>

        <div class="cheat-box">
          <h3>5. Định lý Bernoulli</h3>
          <div class="cheat-item">5 ĐK: ổn định, không nén, lý tưởng ($\mu=0$), dọc 1 đường dòng, không bơm/tuabin.</div>
          <div class="cheat-item">$$p + \frac{1}{2}\rho V^2 + \rho g z = \text{const}$$</div>
          <div class="cheat-item">$$z + \frac{p}{\gamma} + \frac{V^2}{2g} = H = \text{const}$$</div>
          <div class="cheat-item">Pitot: $V = \sqrt{\frac{2(p_0 - p)}{\rho}}$ &nbsp;|&nbsp; Torricelli: $V = \sqrt{2gh}$</div>
          <div class="cheat-item">Venturi: $Q = A_2\sqrt{\frac{2\Delta p}{\rho[1 - (A_2/A_1)^2]}}$</div>
          <div class="cheat-item">Chất lỏng thực: $H_1 + h_p = H_2 + h_t + h_w$</div>
        </div>

        <div class="cheat-box">
          <h3>6. N–S, Reynolds &amp; Sóng nước nông</h3>
          <div class="cheat-item"><strong>Navier–Stokes</strong> (cấp 2, phi tuyến): $$\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \rho\mathbf{g} + \mu\nabla^2\mathbf{V}$$</div>
          <div class="cheat-item">Dạng Lamb: $\nabla(\rho\frac{V^2}{2} + p + \rho gz) = -\rho\frac{\partial\mathbf{V}}{\partial t} - \rho(\operatorname{curl}\mathbf{V})\times\mathbf{V} + \mu\nabla^2\mathbf{V}$</div>
          <div class="cheat-item"><strong>Reynolds (RANS):</strong> $V = \bar{V} + V'$, $\overline{V'} = 0$; $\tau_{ij}^R = -\rho\overline{u_i'u_j'}$.</div>
          <div class="cheat-item"><strong>SWE 2D:</strong> $\frac{\partial h}{\partial t} + \frac{\partial(hV_x)}{\partial x} + \frac{\partial(hV_y)}{\partial y} + i_b - i = 0$</div>
          <div class="cheat-item"><strong>Saint-Venant 1D:</strong> $\frac{\partial h}{\partial t} + \frac{\partial q}{\partial x} = 0$; &nbsp;$\frac{\partial q}{\partial t} + \frac{\partial}{\partial x}(\frac{q^2}{h} + \frac{1}{2}gh^2) = gh(S_0 - S_f)$</div>
          <div class="cheat-item">Manning: $S_f = \frac{n^2 Q|Q|}{A^2 R_h^{4/3}}$ &nbsp;|&nbsp; Sóng động lực / khuếch tán / động học</div>
        </div>

        <div class="cheat-box" style="grid-column: 1 / -1">
          <h3>7. Sai phân hữu hạn (FDM) cho Saint-Venant 1D</h3>
          <div class="grid-2" style="gap:10px">
            <div>
              <div class="cheat-item"><strong>Lax–Friedrichs (hiện):</strong> $h_i^{n+1} = \frac{h_{i+1}^n + h_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}(q_{i+1}^n - q_{i-1}^n)$</div>
              <div class="cheat-item">$q_i^{n+1} = \frac{q_{i+1}^n + q_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}(F_{i+1}^n - F_{i-1}^n) + \Delta t S_{m,i}^n$</div>
              <div class="cheat-item"><strong>FTCS:</strong> thay $\frac{h_{i+1}^n+h_{i-1}^n}{2}$ bằng $h_i^n$ → <em>không ổn định</em> với sóng!</div>
              <div class="cheat-item"><strong>CFL:</strong> $Cr = \frac{(|u| + \sqrt{gh})\Delta t}{\Delta x} \le 1 \Rightarrow \Delta t_{\max} = \frac{\Delta x}{|u| + \sqrt{gh}}$</div>
            </div>
            <div>
              <div class="cheat-item"><strong>Preissmann ẩn 4 điểm ($\theta \in [0{,}5; 1]$):</strong></div>
              <div class="cheat-item">$f \approx \frac{\theta}{2}(f_{i+1}^{n+1}+f_i^{n+1}) + \frac{1-\theta}{2}(f_{i+1}^n+f_i^n)$</div>
              <div class="cheat-item">$\frac{\partial f}{\partial t} \approx \frac{f_{i+1}^{n+1}+f_i^{n+1}-f_{i+1}^n-f_i^n}{2\Delta t}$ &nbsp;|&nbsp; $\frac{\partial f}{\partial x} \approx \theta\frac{f_{i+1}^{n+1}-f_i^{n+1}}{\Delta x} + (1-\theta)\frac{f_{i+1}^n-f_i^n}{\Delta x}$</div>
              <div class="cheat-item"><strong>Froude $Fr = \frac{|u|}{\sqrt{gh}}$:</strong> $Fr \lt 1$ (1 TL + 1 HL) | $Fr \gt 1$ (2 TL + 0 HL)</div>
            </div>
          </div>
        </div>

        <div class="cheat-box" style="grid-column: 1 / -1">
          <h3>8. Enthalpy &amp; Phương trình năng lượng (White §1.6, §3.6, §4.5)</h3>
          <div class="grid-2" style="gap:10px">
            <div>
              <div class="cheat-item"><strong>Tĩnh:</strong> $h = \hat{u} + \frac{p}{\rho}$ &nbsp;|&nbsp; <strong>Hãm:</strong> $h_0 = h + \frac{V^2}{2}$ &nbsp;|&nbsp; <strong>Toàn phần:</strong> $h_0 + gz$</div>
              <div class="cheat-item"><strong>Quy mô:</strong> $H = mh$ [J] &nbsp;|&nbsp; $\bar{h} = Mh$ [J/mol] &nbsp;|&nbsp; Cột áp $= h/g$ [m]</div>
              <div class="cheat-item"><strong>Khí LT:</strong> $\Delta h = c_p\Delta T = k\Delta\hat{u}$; $T_0 = T + \frac{V^2}{2c_p}$; $c_p - c_v = R$</div>
              <div class="cheat-item"><strong>Chất lỏng không nén:</strong> $\Delta h = c\Delta T + \frac{\Delta p}{\rho}$ (Gibbs: $dh = T\,ds + \frac{dp}{\rho}$)</div>
            </div>
            <div>
              <div class="cheat-item"><strong>Tích phân (§3.6):</strong> $q - w_s = (h_{0,2} - h_{0,1}) + g(z_2 - z_1)$; $h_f = \frac{\hat{u}_2 - \hat{u}_1 - q}{g}$</div>
              <div class="cheat-item"><strong>Vi phân (§4.5):</strong> $\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$</div>
              <div class="cheat-item">$\Longleftrightarrow \rho\frac{Dh}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi \Longleftrightarrow \rho T\frac{Ds}{Dt} = \nabla\cdot(k\nabla T) + \Phi$</div>
              <div class="cheat-item"><strong>Đổi đơn vị:</strong> $1\text{ kJ/kg} = 1000\text{ J/kg} \approx 101{,}94\text{ m}$ | $1\text{ kcal/kg} = 4{,}184\text{ kJ/kg}$</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.FM = root.FM || {};
  root.FM.CHECKLISTS = CHECKLISTS;
  root.FM.sections = {
    dashboard: dashboard,
    ch1: ch1,
    ch2: ch2,
    ch3: ch3,
    ch4: ch4,
    ch5: ch5,
    labs: labsHub,
    cheatsheet: cheatsheet
  };
})(typeof window !== 'undefined' ? window : global);
