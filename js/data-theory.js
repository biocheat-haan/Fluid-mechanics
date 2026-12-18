/* ==========================================================================
   data-theory.js — 10 Exam-Ready Theory & Derivation Questions
   Each includes full-credit steps, grading rubric checklist, and quick links.
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  const THEORY_QUESTIONS = [
    {
      id: 't1',
      num: 'Câu LT 1',
      chapter: 'ch5',
      chLabel: 'Chuyên đề 05',
      priority: 'Rất cao • 2,5–3,0 điểm',
      title: 'Thiết lập đầy đủ hệ phương trình Navier–Stokes 3D cho chất lỏng không nén được',
      prompt: raw`Hãy nêu các giả thiết cơ bản, vẽ hình phân tố thể tích khống chế và thiết lập hệ phương trình Navier–Stokes 3D (gồm phương trình liên tục và 3 phương trình động lượng trên các trục $Ox, Oy, Oz$) cho chất lỏng không nén được. Nêu đặc điểm toán học của hệ.`,
      refHref: '#ch5-ns',
      useSvg: 'cubeNS',
      rubric: [
        'Nêu đủ giả thiết: liên tục, đồng nhất, không nén được (ρ = const), Newton, μ = const.',
        'Vẽ đúng phân tố hình hộp ABCDEFGH cạnh dx, dy, dz và biểu diễn hướng áp lực, ứng suất, trọng lực.',
        'Thiết lập PT liên tục từ cân bằng khối lượng → rút gọn thành ∂u/∂x + ∂v/∂y + ∂w/∂z = 0.',
        'Viết đúng vế trái Newton II (gia tốc cục bộ + gia tốc đối lưu trên cả 3 trục).',
        'Tính đúng 3 nhóm lực: trọng lực G, chênh áp P, lực nhớt F_msdh (nêu định luật ứng suất σ_ii, τ_ij và rút gọn ra μ∇²u nhờ PT liên tục).',
        'Kết luận hệ 4 PT, 4 ẩn (u, v, w, p) — là hệ PDE cấp 2, phi tuyến.'
      ],
      answer: raw`
        <p><strong>1. Giả thiết:</strong> Chất lỏng liên tục, đồng nhất, không nén được ($\rho = \text{const}$), chất lỏng Newton đẳng hướng với độ nhớt động lực $\mu = \text{const}$. Xét phân tố thể tích khống chế cố định $ABCDEFGH$ cạnh $dx, dy, dz$ ($d\mathcal{V} = dx\,dy\,dz$), vận tốc $\mathbf{V}(u, v, w)$, trục $Oz$ hướng thẳng đứng lên trên.</p>
        <p><strong>2. Phương trình liên tục (bảo toàn khối lượng):</strong> Độ giảm khối lượng trong $d\mathcal{V}$ sau $dt$ là $-\frac{\partial\rho}{\partial t}dt\,dx\,dy\,dz$. Chênh lệch khối lượng (ra − vào) qua 3 cặp mặt là $\left[\frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z}\right]dx\,dy\,dz\,dt$. Cho hai vế bằng nhau và đặt $\rho = \text{const}$:</p>
        $$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0 \qquad (1)$$
        <p><strong>3. Định luật II Newton — Thành phần quán tính (vế trái):</strong></p>
        $$\sum \mathbf{F} = m\mathbf{a} = \rho\,dx\,dy\,dz\,\frac{D\mathbf{V}}{Dt} = \rho\,dx\,dy\,dz\left(\frac{\partial\mathbf{V}}{\partial t} + u\frac{\partial\mathbf{V}}{\partial x} + v\frac{\partial\mathbf{V}}{\partial y} + w\frac{\partial\mathbf{V}}{\partial z}\right)$$
        <p><strong>4. Các lực tác dụng (vế phải):</strong> $\sum \mathbf{F} = \mathbf{G} + \mathbf{P} + \mathbf{F}_{\text{msdh}}$:</p>
        <ul>
          <li><strong>Trọng lực $\mathbf{G}$:</strong> $G_x = 0$, $G_y = 0$, $G_z = -\rho g\,dx\,dy\,dz = -\frac{\partial(\rho gz)}{\partial z}dx\,dy\,dz$.</li>
          <li><strong>Áp lực $\mathbf{P}$:</strong> Theo $Ox$: $p\,dy\,dz - \left(p + \frac{\partial p}{\partial x}dx\right)dy\,dz = -\frac{\partial p}{\partial x}dx\,dy\,dz$. Tương tự: $P_y = -\frac{\partial p}{\partial y}dx\,dy\,dz$, $P_z = -\frac{\partial p}{\partial z}dx\,dy\,dz$.</li>
          <li><strong>Lực nhớt $\mathbf{F}_{\text{msdh}}$:</strong> Dùng định luật Stokes–Newton: $\sigma_{ii} = 2\mu\frac{\partial u_i}{\partial x_i}$ và $\tau_{ij} = \mu\left(\frac{\partial u_i}{\partial x_j} + \frac{\partial u_j}{\partial x_i}\right)$. Tổng lực nhớt theo $Ox$ trên đơn vị thể tích (cộng 3 cặp mặt):
            $$\frac{\partial\sigma_{xx}}{\partial x} + \frac{\partial\tau_{yx}}{\partial y} + \frac{\partial\tau_{zx}}{\partial z} = \mu\frac{\partial}{\partial x}\!\left(\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z}\right) + \mu\left(\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} + \frac{\partial^2 u}{\partial z^2}\right) = \mu\nabla^2 u$$
            (do ngoặc đầu bằng 0 theo (1)). Tương tự trên $Oy$ là $\mu\nabla^2 v$, trên $Oz$ là $\mu\nabla^2 w$.
          </li>
        </ul>
        <p><strong>5. Hệ phương trình Navier–Stokes 3D:</strong> Ghép vế trái = vế phải và chia cho $dx\,dy\,dz$, ta được (1) cùng:</p>
        $$\rho\left(\frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z}\right) = -\frac{\partial p}{\partial x} + \mu\nabla^2 u$$
        $$\rho\left(\frac{\partial v}{\partial t} + u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y} + w\frac{\partial v}{\partial z}\right) = -\frac{\partial p}{\partial y} + \mu\nabla^2 v$$
        $$\rho\left(\frac{\partial w}{\partial t} + u\frac{\partial w}{\partial x} + v\frac{\partial w}{\partial y} + w\frac{\partial w}{\partial z}\right) = -\frac{\partial p}{\partial z} - \rho g + \mu\nabla^2 w$$
        <p><strong>Đặc điểm toán học:</strong> Hệ 4 PT vi phân đạo hàm riêng <strong>cấp 2</strong> (do $\nabla^2$) và <strong>phi tuyến</strong> (do số hạng đối lưu $u\frac{\partial u}{\partial x}, \dots$) cho 4 ẩn $u, v, w, p$.</p>
      `
    },
    {
      id: 't2',
      num: 'Câu LT 2',
      chapter: 'ch5',
      chLabel: 'Chuyên đề 05',
      priority: 'Rất cao • 2,0–3,0 điểm',
      title: 'Rời rạc hóa hệ Saint-Venant 1D bằng phương pháp sai phân hữu hạn (FDM)',
      prompt: raw`Viết hệ phương trình Saint-Venant 1D cho kênh chữ nhật (dạng $(h, q)$ hoặc $(h, u)$). Trình bày cách rời rạc hóa hệ bằng phương pháp sai phân hữu hạn theo: (a) sơ đồ hiện FTCS và Lax–Friedrichs; (b) sơ đồ ẩn 4 điểm Preissmann. Nêu điều kiện ổn định CFL và cách đặt điều kiện biên theo số Froude.`,
      refHref: '#ch5-fdm',
      useSvg: 'fdmStencils',
      rubric: [
        'Viết đúng hệ Saint-Venant 1D (PT liên tục + PT động lượng) và giải thích các ký hiệu h, u, q, S₀, S_f.',
        'Định nghĩa lưới sai phân đều x_i = iΔx, t^n = nΔt và ký hiệu f_i^n = f(x_i, t^n); vẽ sơ đồ stencil.',
        'Viết đúng sơ đồ FTCS và nêu rõ FTCS không ổn định vô điều kiện cho bài toán sóng không ma sát.',
        'Viết đúng sơ đồ Lax–Friedrichs (thay f_i^n bằng trung bình (f_{i+1}^n + f_{i-1}^n)/2) và giải thích nhờ khuếch tán số.',
        'Viết đúng 3 công thức xấp xỉ của Preissmann với trọng số θ ∈ [0,5; 1] và thay vào PT liên tục.',
        'Viết đúng điều kiện CFL: Cr = (|u| + √(gh))Δt/Δx ≤ 1 và phân biệt số ĐK biên khi Fr < 1 (1 TL + 1 HL) vs Fr > 1 (2 TL).'
      ],
      answer: raw`
        <p><strong>1. Hệ Saint-Venant 1D dạng bảo toàn</strong> (kênh chữ nhật rộng đơn vị, $q = hu$, $F = \frac{q^2}{h} + \frac{1}{2}gh^2$, $S_m = gh(S_0 - S_f)$):</p>
        $$\frac{\partial h}{\partial t} + \frac{\partial q}{\partial x} = 0, \qquad \frac{\partial q}{\partial t} + \frac{\partial F}{\partial x} = S_m$$
        <p><strong>2. Rời rạc lưới:</strong> Chia không gian với bước $\Delta x$ ($x_i = i\Delta x$) và thời gian với bước $\Delta t$ ($t^n = n\Delta t$). Ký hiệu $f_i^n = f(x_i, t^n)$.</p>
        <p><strong>3. Sơ đồ hiện (Explicit):</strong></p>
        <ul>
          <li><strong>FTCS:</strong> Dùng sai phân tiến theo $t$ và trung tâm theo $x$:
            $$h_i^{n+1} = h_i^n - \frac{\Delta t}{2\Delta x}(q_{i+1}^n - q_{i-1}^n), \qquad q_i^{n+1} = q_i^n - \frac{\Delta t}{2\Delta x}(F_{i+1}^n - F_{i-1}^n) + \Delta t S_{m,i}^n$$
            <em>Nhược điểm:</em> Không ổn định vô điều kiện với phương trình hyperbolic không ma sát (dao động tăng theo hàm mũ).
          </li>
          <li><strong>Lax–Friedrichs:</strong> Thay $h_i^n \to \frac{1}{2}(h_{i+1}^n + h_{i-1}^n)$ và $q_i^n \to \frac{1}{2}(q_{i+1}^n + q_{i-1}^n)$ (thêm khuếch tán số ổn định hóa):
            $$h_i^{n+1} = \frac{h_{i+1}^n + h_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}(q_{i+1}^n - q_{i-1}^n), \qquad q_i^{n+1} = \frac{q_{i+1}^n + q_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}(F_{i+1}^n - F_{i-1}^n) + \Delta t S_{m,i}^n$$
            <em>Ưu/nhược:</em> Dễ lập trình, ổn định khi $Cr \le 1$, nhưng làm tù (mòn) đỉnh sóng nếu bước $\Delta x$ thô hoặc $Cr \ll 1$.
          </li>
        </ul>
        <p><strong>4. Sơ đồ ẩn 4 điểm Preissmann:</strong> Xấp xỉ tại điểm $M(x_{i+1/2}, t^n + \theta\Delta t)$ với $0{,}5 \le \theta \le 1$ (thường chọn $\theta = 0{,}6$–$0{,}7$):</p>
        $$f \approx \frac{\theta}{2}(f_{i+1}^{n+1} + f_i^{n+1}) + \frac{1-\theta}{2}(f_{i+1}^n + f_i^n), \quad \frac{\partial f}{\partial t} \approx \frac{f_{i+1}^{n+1} + f_i^{n+1} - f_{i+1}^n - f_i^n}{2\Delta t}, \quad \frac{\partial f}{\partial x} \approx \theta\frac{f_{i+1}^{n+1} - f_i^{n+1}}{\Delta x} + (1-\theta)\frac{f_{i+1}^n - f_i^n}{\Delta x}$$
        <p>Thay vào PT liên tục: $\frac{h_{i+1}^{n+1} + h_i^{n+1} - h_{i+1}^n - h_i^n}{2\Delta t} + \theta\frac{q_{i+1}^{n+1} - q_i^{n+1}}{\Delta x} + (1-\theta)\frac{q_{i+1}^n - q_i^n}{\Delta x} = 0$ (tương tự cho PT động lượng). Sơ đồ <strong>ổn định vô điều kiện</strong> khi $\theta \in [0{,}5; 1]$, cho phép chọn $\Delta t$ lớn, nhưng phải giải hệ phương trình (Newton–Raphson / Double Sweep).</p>
        <p><strong>5. Ổn định CFL &amp; Điều kiện biên:</strong></p>
        <ul>
          <li><strong>CFL (sơ đồ hiện):</strong> $Cr = \frac{(|u| + \sqrt{gh})\Delta t}{\Delta x} \le 1$ (sóng không truyền vượt quá 1 ô lưới trong 1 bước thời gian).</li>
          <li><strong>Điều kiện ban đầu:</strong> Cho trước $h(x, 0)$ và $u(x, 0)$ (hoặc $q(x, 0)$) trên toàn kênh.</li>
          <li><strong>Điều kiện biên theo $Fr = |u|/\sqrt{gh}$:</strong> Nếu chảy êm ($Fr \lt 1$): cần <strong>1 biên thượng lưu</strong> (vd. $Q(0,t)$) + <strong>1 biên hạ lưu</strong> (vd. $h(L,t)$). Nếu chảy xiết ($Fr \gt 1$): cần <strong>2 biên thượng lưu</strong> ($Q$ và $h$), <strong>0 biên hạ lưu</strong>.</li>
        </ul>
      `
    },
    {
      id: 't3',
      num: 'Câu LT 3',
      chapter: 'ch5',
      chLabel: 'Chuyên đề 05',
      priority: 'Rất cao • 2,0 điểm',
      title: 'Từ Navier–Stokes lập hệ phương trình Reynolds (RANS) & Ý nghĩa ứng suất rối',
      prompt: raw`Giải thích vì sao cần xây dựng hệ phương trình Reynolds thay cho Navier–Stokes khi tính dòng chảy rối. Trình bày phép phân tách Reynolds, lấy trung bình thời gian phương trình Navier–Stokes (minh họa chi tiết trên trục $Oz$), viết hệ RANS hoàn chỉnh và nêu bản chất của ứng suất Reynolds + vấn đề khép kín dòng rối.`,
      refHref: '#ch5-rans',
      rubric: [
        'Nêu lý do: N–S mô tả giá trị tức thời dao động hỗn loạn trong dòng rối, khó tích phân trực tiếp; thực tế chỉ cần giá trị trung bình.',
        'Viết phép phân tách V = V̄ + V′, p = p̄ + p′ và định nghĩa tích phân trung bình thời gian (với V̄′ = 0, p̄′ = 0).',
        'Biến đổi từng số hạng (1)–(5) trên trục Oz (đặc biệt tách u ∂w/∂x thành 4 tích phân, gạch 2 số hạng bằng 0).',
        'Dùng PT liên tục dao động ∂u′/∂x + ∂v′/∂y + ∂w′/∂z = 0 để gộp thành ∂(u′w′)/∂x + ∂(v′w′)/∂y + ∂(w′²)/∂z.',
        'Chuyển sang vế phải, gọi tên ứng suất Reynolds τ_ij^R = −ρ u_i′ u_j′ và nêu vấn đề khép kín (4 PT, 10 ẩn → giả thiết Boussinesq ν_t).'
      ],
      answer: raw`
        <p><strong>1. Lý do:</strong> Dòng chảy rối (sông, kênh, ống) có vận tốc và áp suất tức thời biến đổi ngẫu nhiên cực nhanh theo thời gian và không gian. Việc giải trực tiếp Navier–Stokes đòi hỏi lưới cực mịn và chi phí tính toán khổng lồ, trong khi kỹ thuật chỉ cần các đại lượng <em>trung bình thời gian</em>.</p>
        <p><strong>2. Phép phân tách Reynolds (1895):</strong> $u = \bar{u} + u'$, $v = \bar{v} + v'$, $w = \bar{w} + w'$, $p = \bar{p} + p'$, trong đó $\bar{f} = \frac{1}{T}\int_0^T f\,dt$ (với $T$ đủ lớn so với chu kỳ dao động rối) và $\overline{f'} = 0$.</p>
        <p><strong>3. Lấy trung bình từng số hạng PT Navier–Stokes trục $Oz$ (Slide p.16–17):</strong></p>
        <ul>
          <li>(1) $\rho\overline{\frac{\partial w}{\partial t}} = \rho\frac{\partial}{\partial t}(\bar{w} + \cancel{\overline{w'}}) = \rho\frac{\partial\bar{w}}{\partial t}$.</li>
          <li>(2) $\rho\overline{u\frac{\partial w}{\partial x}} = \rho\overline{(\bar{u}+u')\frac{\partial(\bar{w}+w')}{\partial x}} = \rho\bar{u}\frac{\partial\bar{w}}{\partial x} + \cancel{\rho\bar{u}\frac{\partial\overline{w'}}{\partial x}} + \cancel{\rho\overline{u'}\frac{\partial\bar{w}}{\partial x}} + \rho\overline{u'\frac{\partial w'}{\partial x}}$. (Tương tự cho $Oy, Oz$.)</li>
          <li>(3) $-\overline{\frac{\partial p}{\partial z}} = -\frac{\partial\bar{p}}{\partial z}$; &nbsp;(4) $-\overline{\frac{\partial(\rho gz)}{\partial z}} = -\frac{\partial(\rho gz)}{\partial z}$; &nbsp;(5) $\mu\overline{\nabla^2 w} = \mu\nabla^2\bar{w}$.</li>
        </ul>
        <p><strong>4. Rút gọn số hạng dao động:</strong> Cộng $w'\!\left(\frac{\partial u'}{\partial x} + \frac{\partial v'}{\partial y} + \frac{\partial w'}{\partial z}\right) = 0$ (từ PT liên tục dao động) vào tổng 3 số hạng tích dao động ta có $\overline{u'\frac{\partial w'}{\partial x}} + \overline{v'\frac{\partial w'}{\partial y}} + \overline{w'\frac{\partial w'}{\partial z}} = \frac{\partial\overline{u'w'}}{\partial x} + \frac{\partial\overline{v'w'}}{\partial y} + \frac{\partial\overline{w'^2}}{\partial z}$. Chuyển sang vế phải:</p>
        $$\rho\left(\frac{\partial\bar{w}}{\partial t} + \bar{u}\frac{\partial\bar{w}}{\partial x} + \bar{v}\frac{\partial\bar{w}}{\partial y} + \bar{w}\frac{\partial\bar{w}}{\partial z}\right) = -\frac{\partial\bar{p}}{\partial z} - \frac{\partial(\rho gz)}{\partial z} + \mu\nabla^2\bar{w} - \rho\left(\frac{\partial\overline{u'w'}}{\partial x} + \frac{\partial\overline{v'w'}}{\partial y} + \frac{\partial\overline{w'^2}}{\partial z}\right)$$
        <p>(Hoàn toàn tương tự cho $Ox, Oy$, kèm PT liên tục trung bình $\frac{\partial\bar{u}}{\partial x} + \frac{\partial\bar{v}}{\partial y} + \frac{\partial\bar{w}}{\partial z} = 0$.)</p>
        <p><strong>5. Ứng suất Reynolds &amp; bài toán khép kín:</strong> Các số hạng $\tau_{ij}^R = -\rho\overline{u_i' u_j'}$ gọi là <strong>ứng suất Reynolds</strong> — về bản chất là lực quán tính đối lưu do dao động rối sinh ra (nhưng có thứ nguyên ứng suất Pa). Do xuất hiện thêm 6 ẩn độc lập (tổng 10 ẩn / 4 PT), cần bổ sung <em>mô hình rối</em> (như giả thiết Boussinesq dùng độ nhớt rối $\nu_t$) để khép kín hệ.</p>
      `
    },
    {
      id: 't4',
      num: 'Câu LT 4',
      chapter: 'ch5',
      chLabel: 'Chuyên đề 05',
      priority: 'Cao • 1,5–2,0 điểm',
      title: 'Suy ra định lý Bernoulli từ Navier–Stokes dạng vector (Lamb)',
      prompt: raw`Viết phương trình Navier–Stokes dạng vector (Lamb). Biến đổi và chỉ rõ 3 điều kiện để rút ra phương trình Bernoulli. So sánh phạm vi đúng của Bernoulli khi dòng không xoáy vs khi dòng có xoáy.`,
      refHref: '#ch5-lamb',
      rubric: [
        'Viết đúng đồng nhất thức (V·∇)V = ∇(V²/2) + (curl V) × V.',
        'Viết đúng dạng Lamb: grad(ρV²/2 + p + ρgz) = −ρ ∂V/∂t − ρ(curl V)×V + μ∇²V.',
        'Gạch đúng 3 số hạng với 3 điều kiện: ổn định (∂V/∂t = 0), không xoáy (curl V = 0), lý tưởng (μ = 0).',
        'Suy ra ρV²/2 + p + ρgz = const trên toàn miền khi không xoáy; nếu có xoáy thì chiếu lên V để thấy chỉ không đổi dọc từng đường dòng.'
      ],
      answer: raw`
        <p>Từ phương trình Navier–Stokes ($\rho = \text{const}$): $\rho\frac{\partial\mathbf{V}}{\partial t} + \rho(\mathbf{V}\cdot\nabla)\mathbf{V} = -\nabla p - \rho g\nabla z + \mu\nabla^2\mathbf{V}$. Áp dụng đồng nhất thức vector $(\mathbf{V}\cdot\nabla)\mathbf{V} = \nabla\!\left(\frac{V^2}{2}\right) + (\operatorname{curl}\mathbf{V})\times\mathbf{V}$ và gom các số hạng gradient sang vế trái:</p>
        $$\operatorname{grad}\!\left(\rho\frac{V^2}{2} + p + \rho g z\right) = -\rho\frac{\partial\mathbf{V}}{\partial t} - \rho(\operatorname{curl}\mathbf{V})\times\mathbf{V} + \mu\nabla^2\mathbf{V}$$
        <p>Áp dụng đồng thời 3 điều kiện: (1) <strong>Ổn định</strong> ($\frac{\partial\mathbf{V}}{\partial t} = 0$), (2) <strong>Không xoáy</strong> ($\operatorname{curl}\mathbf{V} = 0$), (3) <strong>Lý tưởng</strong> ($\mu = 0$) → vế phải bằng $\mathbf{0}$, suy ra $\operatorname{grad}\!\left(\rho\frac{V^2}{2} + p + \rho g z\right) = \mathbf{0} \implies \rho\frac{V^2}{2} + p + \rho g z = \text{const}$ với <strong>cùng một hằng số trên khắp miền dòng chảy</strong>.</p>
        <p><em>Nếu dòng có xoáy ($\operatorname{curl}\mathbf{V} \neq 0$)</em> nhưng vẫn ổn định và lý tưởng: nhân vô hướng hai vế với $d\mathbf{r}$ song song $\mathbf{V}$ (dọc 1 đường dòng), do $[(\operatorname{curl}\mathbf{V})\times\mathbf{V}]\cdot\mathbf{V} = 0$ nên Bernoulli vẫn đúng <strong>dọc theo từng đường dòng</strong> (nhưng hằng số có thể khác nhau giữa các đường dòng khác nhau).</p>
      `
    },
    {
      id: 't5',
      num: 'Câu LT 5',
      chapter: 'ch5',
      chLabel: 'Chuyên đề 05',
      priority: 'Cao • 2,0 điểm',
      title: 'Lập PT liên tục sóng nước nông 2D bằng quy tắc Leibniz & Giả thiết thủy tĩnh',
      prompt: raw`Trình bày cách thiết lập phương trình liên tục 2D cho dòng chảy sóng nước nông bằng hai cách: (a) cân bằng khối lượng cột nước có mưa $i$ và thấm $i_b$; (b) tích phân PT liên tục 3D từ đáy $z_b$ lên mặt thoáng $\eta(x,y,t)$ dùng quy tắc Leibniz. Giải thích vai trò của giả thiết áp suất thủy tĩnh theo phương đứng $Oz$.`,
      refHref: '#ch5-swe',
      rubric: [
        'Cách (a): tính lượng trữ ∂(ρ h dx dy)/∂t = chênh lệch thông lượng vào−ra theo Ox, Oy cộng (i − i_b)ρ dx dy.',
        'Cách (b): viết đúng quy tắc Leibniz và áp điều kiện biên đáy (không trượt) + mặt thoáng (w|_η = ∂η/∂t + u_η ∂η/∂x + v_η ∂η/∂y).',
        'Rút ra ∂η/∂t + ∂(H ū)/∂x + ∂(H v̄)/∂y = 0 (với H = η − z_b).',
        'Nêu giả thiết nước nông (H ≪ L): bỏ qua quán tính & khuếch tán theo Oz → ∂p̄/∂z = −ρg → −(1/ρ)∂p̄/∂x = −g ∂z_s/∂x.'
      ],
      answer: raw`
        <p><strong>a) Cách cân bằng khối lượng (Slide p.20–21):</strong> Xét cột nước đáy $dx\,dy$, cao $h = z_w - z_b$, mật độ $\rho = \text{const}$, vận tốc trung bình độ sâu $(V_x, V_y)$. Tốc độ tăng khối lượng trong cột nước là $\rho\,dx\,dy\,\frac{\partial h}{\partial t}$, bằng tổng lượng vào − ra: $-\rho\frac{\partial(hV_x)}{\partial x}dx\,dy - \rho\frac{\partial(hV_y)}{\partial y}dx\,dy + \rho(i - i_b)dx\,dy$. Chia cho $\rho\,dx\,dy$:</p>
        $$\frac{\partial h}{\partial t} + \frac{\partial(hV_x)}{\partial x} + \frac{\partial(hV_y)}{\partial y} + i_b - i = 0$$
        <p><strong>b) Cách tích phân Leibniz (Slide p.25–26):</strong> Tích phân $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$ theo $z$ từ đáy cố định $z_b(x,y)$ đến mặt thoáng $\eta(x,y,t)$:</p>
        $$\frac{\partial}{\partial x}\!\int_{z_b}^{\eta} u\,dz - u|_\eta\frac{\partial\eta}{\partial x} + u|_{z_b}\frac{\partial z_b}{\partial x} + \frac{\partial}{\partial y}\!\int_{z_b}^{\eta} v\,dz - v|_\eta\frac{\partial\eta}{\partial y} + v|_{z_b}\frac{\partial z_b}{\partial y} + w|_\eta - w|_{z_b} = 0$$
        <p>Thay ĐK biên đáy không trượt $u|_{z_b} = v|_{z_b} = w|_{z_b} = 0$ và ĐK biên động học mặt thoáng $w|_\eta = \frac{d\eta}{dt} = \frac{\partial\eta}{\partial t} + u|_\eta\frac{\partial\eta}{\partial x} + v|_\eta\frac{\partial\eta}{\partial y}$ (các số hạng $\pm u|_\eta\frac{\partial\eta}{\partial x}$ và $\pm v|_\eta\frac{\partial\eta}{\partial y}$ tự triệt tiêu!). Đặt $H\bar{u} = \int_{z_b}^\eta u\,dz$, $H\bar{v} = \int_{z_b}^\eta v\,dz$:</p>
        $$\frac{\partial\eta}{\partial t} + \frac{\partial(H\bar{u})}{\partial x} + \frac{\partial(H\bar{v})}{\partial y} = 0 \;\Longleftrightarrow\; \frac{\partial\eta}{\partial t} + \nabla\cdot(H\mathbf{u}) = 0$$
        <p><strong>c) Giả thiết áp suất thủy tĩnh:</strong> Khi độ sâu $H$ rất nhỏ so với chiều dài sóng $L$, gia tốc đứng và khuếch tán đứng không đáng kể. PT Reynolds theo $Oz$ rút gọn thành $\frac{\partial\bar{p}}{\partial z} = -\rho g \Rightarrow \bar{p}(x,y,z) = p_a + \rho g(z_s - z)$. Nhờ đó, ẩn áp suất $p$ bị <em>khử hoàn toàn</em> khỏi hai PT động lượng ngang: $-\frac{1}{\rho}\frac{\partial\bar{p}}{\partial x} = -g\frac{\partial z_s}{\partial x}$ (tương tự theo $Oy$).</p>
      `
    },
    {
      id: 't6',
      num: 'Câu LT 6',
      chapter: 'ch2',
      chLabel: 'Chuyên đề 02',
      priority: 'Cao • 1,5–2,0 điểm',
      title: 'Chứng minh công thức áp lực $F$ và tâm áp lực $y_D$ trên tấm phẳng nghiêng',
      prompt: raw`Một tấm phẳng diện tích $A$ bất kỳ ngập hoàn toàn trong chất lỏng tĩnh không nén được, mặt phẳng tấm nghiêng góc $\alpha$ so với mặt thoáng hở. Hãy chứng minh: $F = \rho g h_C A$ và $y_D = y_C + \frac{I_{xx}}{y_C A}$. Giải thích vì sao tâm áp lực $D$ luôn nằm dưới trọng tâm $C$ và khi nào $D$ tiến sát $C$.`,
      refHref: '#ch2-plane',
      rubric: [
        'Chọn hệ trục Oxy hợp lý: O là giao tuyến với mặt thoáng, Oy dọc tấm hướng xuống.',
        'Viết đúng vi phân áp lực dF = ρg y sinα dA và tích phân ra F = ρg h_C A (dùng ∫y dA = y_C A).',
        'Lấy mô-men quanh trục Ox: F·y_D = ρg sinα ∫y² dA = ρg sinα · I_x.',
        'Áp dụng định lý trục song song I_x = I_xx + y_C² A để rút ra y_D = y_C + I_xx/(y_C A).',
        'Giải thích I_xx > 0 ⇒ y_D > y_C; khi ngập sâu (y_C → ∞) thì I_xx/(y_C A) → 0 nên D → C.'
      ],
      answer: raw`
        <p>Chọn gốc $O$ tại giao tuyến mặt phẳng tấm với mặt thoáng, trục $Oy$ dọc tấm hướng xuống, trục $Ox$ nằm ngang. Phân tố $dA$ tại tọa độ $y$ ở độ sâu $h = y\sin\alpha$ chịu áp lực dư $dF = \rho g h\,dA = \rho g y \sin\alpha\,dA$ (do $p_a$ hai bên triệt tiêu).</p>
        <p><strong>1. Độ lớn $F$:</strong> $F = \iint_A dF = \rho g\sin\alpha \iint_A y\,dA = \rho g\sin\alpha\,(y_C A) = \rho g h_C A$.</p>
        <p><strong>2. Tâm áp lực $y_D$:</strong> Cân bằng mô-men quanh $Ox$: $F\cdot y_D = \iint_A y\,dF = \rho g\sin\alpha \iint_A y^2\,dA = \rho g\sin\alpha\,I_x$. Theo định lý trục song song Steiner: $I_x = I_{xx} + y_C^2 A$. Chia cho $F = \rho g\sin\alpha\,y_C A$:</p>
        $$y_D = \frac{I_{xx} + y_C^2 A}{y_C A} = y_C + \frac{I_{xx}}{y_C A}$$
        <p><strong>3. Nhận xét:</strong> Vì $I_{xx}, y_C, A$ đều dương nên $y_D - y_C = \frac{I_{xx}}{y_C A} \gt 0$ (áp suất nửa dưới tấm lớn hơn nửa trên → hợp lực lệch xuống dưới $C$). Khi tấm ngập càng sâu ($y_C$ tăng), $I_{xx}/(y_C A)$ nhỏ dần vì phân bố áp suất trên tấm trở nên gần đều, nên $D \to C$. (Nếu tấm nằm ngang, $\sin\alpha = 0$ hay $y_C \to \infty$ thì $D \equiv C$.)</p>
      `
    },
    {
      id: 't7',
      num: 'Câu LT 7',
      chapter: 'ch2',
      chLabel: 'Chuyên đề 02',
      priority: 'Cao • 1,5 điểm',
      title: 'Chứng minh bậc sai số của sai phân tiến, trung tâm và sai phân bậc 2 bằng Taylor',
      prompt: raw`Sử dụng khai triển Taylor quanh $z_i$, hãy thiết lập công thức và xác định bậc sai số cắt của: (a) sai phân tiến, (b) sai phân lùi, (c) sai phân trung tâm cho $p'(z_i)$, và (d) sai phân trung tâm cho $p''(z_i)$. Giải thích ý nghĩa khi giảm bước lưới $\Delta z$ đi một nửa.`,
      refHref: '#ch2-atm',
      rubric: [
        'Viết đúng khai triển Taylor p_{i+1} và p_{i-1} đến bậc O(Δz⁴).',
        'Rút đúng sai phân tiến/lùi kèm số hạng sai số chính ±(1/2)p″Δz → O(Δz).',
        'Trừ (1)−(2) khử p″Δz² → rút sai phân trung tâm (p_{i+1}−p_{i-1})/(2Δz) với sai số (1/6)p‴Δz² → O(Δz²).',
        'Cộng (1)+(2) rút p_i″ ≈ (p_{i+1} − 2p_i + p_{i-1})/Δz² + O(Δz²).',
        'Nhận xét: giảm Δz đi 2 lần → tiến/lùi giảm sai số 2 lần, trung tâm giảm 4 lần.'
      ],
      answer: raw`
        <p>Khai triển Taylor quanh $z_i$: $p_{i\pm 1} = p_i \pm p_i'\Delta z + \frac{1}{2}p_i''\Delta z^2 \pm \frac{1}{6}p_i'''\Delta z^3 + \frac{1}{24}p_i^{(4)}\Delta z^4 + \cdots$</p>
        <ul>
          <li><strong>Tiến:</strong> $p_i' = \frac{p_{i+1}-p_i}{\Delta z} - \frac{1}{2}p_i''\Delta z + O(\Delta z^2) \Rightarrow$ sai số $O(\Delta z)$.</li>
          <li><strong>Lùi:</strong> $p_i' = \frac{p_i - p_{i-1}}{\Delta z} + \frac{1}{2}p_i''\Delta z + O(\Delta z^2) \Rightarrow$ sai số $O(\Delta z)$.</li>
          <li><strong>Trung tâm:</strong> Trừ $p_{i+1} - p_{i-1} = 2p_i'\Delta z + \frac{1}{3}p_i'''\Delta z^3 + \cdots \Rightarrow p_i' = \frac{p_{i+1}-p_{i-1}}{2\Delta z} + O(\Delta z^2)$.</li>
          <li><strong>Đạo hàm bậc 2:</strong> Cộng $p_{i+1} + p_{i-1} = 2p_i + p_i''\Delta z^2 + \frac{1}{12}p_i^{(4)}\Delta z^4 + \cdots \Rightarrow p_i'' = \frac{p_{i+1}-2p_i+p_{i-1}}{\Delta z^2} + O(\Delta z^2)$.</li>
        </ul>
        <p>Khi giảm $\Delta z \to \Delta z/2$: sai số bậc 1 giảm <strong>2 lần</strong>, còn sai số bậc 2 giảm $2^2 =$ <strong>4 lần</strong>.</p>
      `
    },
    {
      id: 't8',
      num: 'Câu LT 8',
      chapter: 'ch3',
      chLabel: 'Chuyên đề 03',
      priority: 'Cao • 1,5 điểm',
      title: 'Phân biệt hàm dòng $\psi$ và thế vận tốc $\phi$; chứng minh tính trực giao',
      prompt: raw`Trình bày định nghĩa, điều kiện tồn tại và các tính chất cơ bản của hàm dòng $\psi$ và thế vận tốc $\phi$. Chứng minh rằng với dòng chảy phẳng không nén được và không xoáy, cả hai hàm đều thỏa phương trình Laplace và các đường $\psi = \text{const}$ luôn vuông góc với các đường $\phi = \text{const}$.`,
      refHref: '#ch3-415',
      rubric: [
        'Định nghĩa ψ (u = ∂ψ/∂y, v = −∂ψ/∂x) và điều kiện: 2D không nén được.',
        'Định nghĩa φ (u = ∂φ/∂x, v = ∂φ/∂y, w = ∂φ/∂z) và điều kiện: không xoáy (2D hoặc 3D).',
        'Chứng minh ψ = C là đường dòng (dψ = 0 ⇒ dx/u = dy/v) và q = ψ₂ − ψ₁.',
        'Thay u, v vào PT liên tục → ∇²φ = 0; thay vào điều kiện không xoáy → ∇²ψ = 0.',
        'Chứng minh trực giao bằng tích vô hướng ∇φ · ∇ψ = 0 (hoặc tích hệ số góc = −1).'
      ],
      answer: raw`
        <p><strong>1. Hàm dòng $\psi$ (2D không nén được, quy ước White):</strong> $u = \frac{\partial\psi}{\partial y}, v = -\frac{\partial\psi}{\partial x}$. Tự động thỏa $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = \frac{\partial^2\psi}{\partial x\partial y} - \frac{\partial^2\psi}{\partial y\partial x} = 0$. Dọc đường $\psi = C$: $d\psi = -v\,dx + u\,dy = 0 \Rightarrow \frac{dx}{u} = \frac{dy}{v}$ (đường dòng). Lưu lượng đơn vị qua đoạn nối 2 điểm: $q = \int (u\,dy - v\,dx) = \int d\psi = \psi_2 - \psi_1$.</p>
        <p><strong>2. Thế vận tốc $\phi$ (không xoáy, 2D/3D):</strong> $\mathbf{V} = \nabla\phi \Rightarrow u = \frac{\partial\phi}{\partial x}, v = \frac{\partial\phi}{\partial y}$. Tự động thỏa $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0$.</p>
        <p><strong>3. Phương trình Laplace:</strong> Khi dòng vừa không nén vừa không xoáy: $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0 \Rightarrow \frac{\partial^2\phi}{\partial x^2} + \frac{\partial^2\phi}{\partial y^2} = \nabla^2\phi = 0$; và $\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0 \Rightarrow -\left(\frac{\partial^2\psi}{\partial x^2} + \frac{\partial^2\psi}{\partial y^2}\right) = 0 \Rightarrow \nabla^2\psi = 0$.</p>
        <p><strong>4. Tính trực giao:</strong> Vectơ pháp tuyến của đường $\phi = C_1$ là $\nabla\phi = (u, v)$; của đường $\psi = C_2$ là $\nabla\psi = (-v, u)$. Tích vô hướng: $\nabla\phi \cdot \nabla\psi = u(-v) + vu = 0 \implies$ hai họ đường luôn vuông góc nhau (trừ điểm dừng $u = v = 0$).</p>
      `
    },
    {
      id: 't9',
      num: 'Câu LT 9',
      chapter: 'ch3',
      chLabel: 'Chuyên đề 03',
      priority: 'Trung bình • 1,5 điểm',
      title: 'Phân biệt Lagrange vs Euler; Gia tốc cục bộ vs đối lưu; Xoáy tự do vs cưỡng bức',
      prompt: raw`So sánh hai phương pháp mô tả chuyển động Lagrange và Euler. Từ đó thiết lập biểu thức gia tốc toàn phần và nêu ý nghĩa vật lý của gia tốc cục bộ và gia tốc đối lưu. Tại sao dòng xoáy tự do ($v_\theta = K/r$) có đường dòng tròn nhưng lại <em>không xoáy</em>?`,
      refHref: '#ch3-414',
      rubric: [
        'Phân biệt Lagrange (theo dõi từng phần tử theo t) và Euler (quan sát tại các điểm cố định trong không gian).',
        'Khai triển dV/dt = ∂V/∂t + u ∂V/∂x + v ∂V/∂y + w ∂V/∂z.',
        'Nêu đúng: cục bộ (không ổn định — 3 TH như slide p.7), đối lưu (không đều — VD ống Venturi).',
        'Tính hoặc giải thích độ xoáy ζ_z = (1/r) d(r v_θ)/dr: với v_θ = K/r thì r v_θ = K ⇒ ζ_z = 0 (r > 0); với v_θ = ωr thì ζ_z = 2ω ≠ 0.'
      ],
      answer: raw`
        <p><strong>1. Lagrange vs Euler:</strong> Lagrange gắn tọa độ lên từng phần tử chất lỏng và theo dõi vị trí $\mathbf{r}(\mathbf{r}_0, t)$ theo thời gian (vạch ra <em>quỹ đạo</em>). Euler quan sát trường vận tốc $\mathbf{V}(x, y, z, t)$ tại các vị trí cố định trong không gian (vạch ra <em>đường dòng</em>) — phổ biến hơn nhiều trong cơ học chất lỏng vì không thể theo dõi hàng tỷ phân tử.</p>
        <p><strong>2. Gia tốc toàn phần:</strong> $\mathbf{a} = \frac{D\mathbf{V}}{Dt} = \bbrace{\frac{\partial\mathbf{V}}{\partial t}}_{\text{cục bộ}} + \bbrace{u\frac{\partial\mathbf{V}}{\partial x} + v\frac{\partial\mathbf{V}}{\partial y} + w\frac{\partial\mathbf{V}}{\partial z}}_{\text{đối lưu}}$. Cục bộ = 0 khi ổn định; đối lưu = 0 khi dòng đều.</p>
        <p><strong>3. Xoáy tự do ($v_\theta = K/r$) không xoáy:</strong> Trong tọa độ cực (khi $v_r = 0$), $\zeta_z = \frac{1}{r}\frac{\partial(r v_\theta)}{\partial r}$. Thay $v_\theta = K/r$ cho $r v_\theta = K = \text{const} \Rightarrow \zeta_z = 0$ tại mọi $r \gt 0$! Về trực giác, vận tốc mép trong nhanh hơn mép ngoài đúng tỉ lệ $1/r$ khiến hai cạnh vuông góc của phần tử quay ngược chiều nhau một góc bằng nhau — tổng vận tốc góc $\omega_z = 0$ (giống cabin đu quay đi vòng tròn nhưng luôn thẳng đứng!). Ngược lại, xoáy cưỡng bức $v_\theta = \omega r$ cho $\zeta_z = 2\omega \neq 0$.</p>
      `
    },
    {
      id: 't10',
      num: 'Câu LT 10',
      chapter: 'ch4',
      chLabel: 'Chuyên đề 04',
      priority: 'Cao • 1,5 điểm',
      title: 'Chứng minh định lý Bernoulli trên ống dòng vi phân & Ứng dụng đo vận tốc Pitot',
      prompt: raw`Thiết lập định lý Bernoulli bằng cách cân bằng lực trên một phân tố ống dòng vi phân dài $ds$, tiết diện $dA$. Liệt kê đầy đủ 5 giả thiết áp dụng, và giải thích ngắn gọn nguyên lý đo vận tốc bằng ống Pitot.`,
      refHref: '#ch4-444',
      rubric: [
        'Vẽ/mô tả ống dòng nghiêng góc θ (sinθ = dz/ds), ghi rõ p, p + dp và trọng lực −ρg dA ds sinθ.',
        'Viết định luật II Newton theo phương s, thay a_s = V dV/ds (dòng ổn định) → PT Euler dp/ρ + V dV + g dz = 0.',
        'Tích phân với ρ = const → p/ρ + V²/2 + gz = const (và đổi sang dạng cột áp m).',
        'Nêu đủ 5 điều kiện áp dụng.',
        'Áp dụng Bernoulli đến điểm hãm Pitot (V = 0) → V = √(2(p₀ − p)/ρ) = √(2gΔh).'
      ],
      answer: raw`
        <p><strong>1. Cân bằng lực:</strong> Xét phân tố trụ dài $ds$, tiết diện $dA$ dọc đường dòng $s$ ($\sin\theta = dz/ds$), bỏ qua nhớt ($\mu = 0$). Lực theo phương $s$: $p\,dA - (p + dp)\,dA - \rho g\,dA\,ds\sin\theta = (\rho\,dA\,ds)\,a_s$.</p>
        <p><strong>2. Tích phân:</strong> Dòng ổn định $\Rightarrow a_s = V\frac{dV}{ds}$. Chia hai vế cho $\rho\,dA$ và thay $ds\sin\theta = dz$: $\frac{dp}{\rho} + V\,dV + g\,dz = 0$. Với $\rho = \text{const}$, tích phân dọc đường dòng cho $\frac{p}{\rho} + \frac{V^2}{2} + gz = \text{const}$, hay dạng cột áp: $z + \frac{p}{\gamma} + \frac{V^2}{2g} = H = \text{const}$.</p>
        <p><strong>3. 5 giả thiết:</strong> (1) Ổn định; (2) Không nén được; (3) Không nhớt ($\mu = 0$); (4) Dọc theo 1 đường dòng; (5) Không có công trục (bơm/tuabin) hay trao đổi nhiệt.</p>
        <p><strong>4. Ống Pitot:</strong> Đặt miệng ống đối diện trực tiếp luồng chảy. Tại mũi ống (điểm hãm 0), chất lỏng dừng lại ($V_0 = 0$), toàn bộ động năng chuyển thành áp năng: $p + \frac{1}{2}\rho V^2 = p_0 \Rightarrow V = \sqrt{\frac{2(p_0 - p)}{\rho}} = \sqrt{2g\Delta h}$.</p>
      `
    },
    {
      id: 't11',
      num: 'Câu LT 11',
      chapter: 'ch4',
      chLabel: 'Ch.4 & Ch.5 • White §3.6, §4.5',
      priority: 'Cao • 1,5–2,0 điểm',
      title: 'Phân biệt & chuyển đổi các loại Enthalpy; PT năng lượng tích phân & vi phân',
      prompt: raw`Trình bày định nghĩa và công thức quy đổi giữa enthalpy tĩnh riêng $h$, enthalpy hãm $h_0$, enthalpy toàn phần $h_0 + gz$, enthalpy tổng $H$, và nội năng riêng $\hat{u}$ (cho cả khí lý tưởng và chất lỏng không nén được). Từ phương trình năng lượng vi phân theo nội năng $\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$, hãy biến đổi sang dạng theo $h$, $h_0$, $T$ và entropy $s$.`,
      refHref: '#ch4-enthalpy',
      useSvg: 'enthalpyChain',
      rubric: [
        'Định nghĩa đúng h = û + p/ρ, h₀ = h + V²/2, h_t* = h₀ + gz, H = mh, h̄ = Mh, và cột áp h/g.',
        'Phân biệt khí lý tưởng (dh = c_p dT = k dû) vs chất lỏng không nén được (dh = c dT + dp/ρ — đừng quên dp/ρ!).',
        'Giải thích trong PT năng lượng tích phân (White §3.6): công đẩy p/ρ gộp với û tạo ra h trên mặt CS, còn trong CV vẫn là û; h_f = (û₂ − û₁ − q)/g.',
        'Chứng minh ρ Dh/Dt = Dp/Dt + ∇·(k∇T) + Φ bằng cách thay PT liên tục −(1/ρ)Dρ/Dt = ∇·V.',
        'Suy ra dạng h₀ (cộng PT cơ năng), dạng T (khí LT vs chất lỏng không nén — Dp/Dt triệt tiêu!) và dạng entropy s qua Gibbs T ds = dh − dp/ρ.'
      ],
      answer: raw`
        <p><strong>1. Các loại Enthalpy &amp; công thức đổi:</strong></p>
        <ul>
          <li>$h = \hat{u} + \frac{p}{\rho}$ [J/kg] (enthalpy tĩnh riêng = nội năng + công đẩy).</li>
          <li>$h_0 = h + \frac{V^2}{2}$ [J/kg] (enthalpy hãm / tổng; khí lý tưởng: $h_0 = c_p T_0 \Rightarrow T_0 = T + \frac{V^2}{2c_p}$).</li>
          <li>$h_t^* = h_0 + gz$ [J/kg] (thêm thế năng); &nbsp;$H = mh$ [J]; &nbsp;$\bar{h} = Mh$ [J/mol]; &nbsp;cột áp $= h/g$ [m].</li>
          <li><strong>Khí lý tưởng:</strong> $\Delta h = c_p\Delta T$, $\Delta\hat{u} = c_v\Delta T$, $c_p - c_v = R$, $k = c_p/c_v$.</li>
          <li><strong>Chất lỏng không nén được ($\rho = C$):</strong> $\Delta h = c\Delta T + \frac{\Delta p}{\rho}$ (bơm đẳng nhiệt vẫn có $\Delta h = \Delta p/\rho \neq 0$!).</li>
        </ul>
        <p><strong>2. Trong PT năng lượng tích phân (White §3.6):</strong> Tách công đẩy $\dot{W}_p = \int_{\text{CS}} \frac{p}{\rho}\rho(\mathbf{V}\cdot\mathbf{n})\,dA$ sang vế phải gộp với $\hat{u}$ tạo thành $h$ (dòng ổn định 1D: $q - w_s = (h_{0,2} - h_{0,1}) + g(z_2 - z_1)$). Thay $h = \hat{u} + p/\rho$ và chia $g$ cho $H_1 + h_p = H_2 + h_t + h_f$ với tổn thất $h_f = \frac{\hat{u}_2 - \hat{u}_1 - q}{g}$.</p>
        <p><strong>3. Biến đổi PT năng lượng vi phân (White §4.5):</strong></p>
        <ul>
          <li><strong>$\hat{u} \to h$:</strong> $\rho\frac{Dh}{Dt} = \rho\frac{D\hat{u}}{Dt} + \frac{Dp}{Dt} - \frac{p}{\rho}\frac{D\rho}{Dt}$. Do PT liên tục $-\frac{1}{\rho}\frac{D\rho}{Dt} = \nabla\cdot\mathbf{V}$ nên $\rho\frac{Dh}{Dt} = \left[\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V})\right] + \frac{Dp}{Dt} = \mathbf{\frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi}$.</li>
          <li><strong>$h \to h_0$:</strong> Cộng PT động năng $\rho\frac{D(V^2/2)}{Dt} = -\mathbf{V}\cdot\nabla p + \rho\mathbf{g}\cdot\mathbf{V} + \mathbf{V}\cdot(\nabla\cdot\boldsymbol{\tau})$, dùng $\frac{Dp}{Dt} - \mathbf{V}\cdot\nabla p = \frac{\partial p}{\partial t}$: $\mathbf{\rho\frac{Dh_0}{Dt} = \frac{\partial p}{\partial t} + \rho\mathbf{g}\cdot\mathbf{V} + \nabla\cdot(k\nabla T) + \nabla\cdot(\boldsymbol{\tau}\cdot\mathbf{V})}$.</li>
          <li><strong>$h \to T$:</strong> Khí LT ($dh = c_p\,dT$): $\rho c_p\frac{DT}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$. Chất lỏng không nén ($dh = c\,dT + dp/\rho$, $Dp/Dt$ triệt tiêu hai vế): $\rho c\frac{DT}{Dt} = k\nabla^2 T + \Phi$.</li>
          <li><strong>$h \to s$:</strong> Dùng Gibbs $T\,ds = dh - dp/\rho$: $\rho T\frac{Ds}{Dt} = \nabla\cdot(k\nabla T) + \Phi$.</li>
        </ul>
      `
    }
  ];

  // Note: replace \bbrace with \bbrace in t9 for ES2015 Node v6 compatibility
  root.FM = root.FM || {};
  root.FM.THEORY_QUESTIONS = THEORY_QUESTIONS;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { THEORY_QUESTIONS: THEORY_QUESTIONS };
  }
})(typeof window !== 'undefined' ? window : global);
