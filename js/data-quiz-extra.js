/* ==========================================================================
   data-quiz-extra.js — Tags existing 24 MCQs with Bloom levels + adds 26 MCQs
   (Total: 50 MCQs = 10/chapter across NB, TH, VD, VDC) + 12 extra flashcards (32 total)
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  // Assign levels to the original 24 questions in order
  const ORIG_LEVELS = [
    'nb', 'th', 'nb',                              // ch1 (3)
    'th', 'vd', 'nb', 'th', 'vd', 'nb', 'th', 'vd',// ch2 (8)
    'nb', 'th', 'th', 'vd', 'nb', 'vd',            // ch3 (6)
    'nb', 'th', 'th', 'vd',                        // ch4 (4)
    'nb', 'nb', 'th'                               // ch5 (3)
  ];
  if (root.FM && Array.isArray(root.FM.QUIZ)) {
    root.FM.QUIZ.forEach(function (q, i) { q.level = ORIG_LEVELS[i] || 'th'; });
  }

  const EXTRA_QUIZ = [
    // --- Ch1 (+7 => 10: 3 NB, 3 TH, 2 VD, 2 VDC) ---
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'nb',
      q: raw`Đơn vị SI của độ nhớt động lực $\mu$ là:`,
      opts: [raw`$\text{m}^2/\text{s}$`, raw`$\text{Pa}\cdot\text{s}$ (hay $\text{N}\cdot\text{s/m}^2$)`, raw`$\text{N/m}^3$`, raw`$\text{J/(kg}\cdot\text{K)}$`],
      ans: 1,
      exp: raw`Từ $\tau = \mu(du/dy)$: $[\mu] = \text{Pa} / \text{s}^{-1} = \text{Pa}\cdot\text{s} = \text{kg/(m}\cdot\text{s)}$.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'th',
      q: raw`Giả thiết <em>môi trường liên tục</em> (continuum) được áp dụng khi số Knudsen $Kn = \lambda / L$ thỏa mãn:`,
      opts: [raw`$Kn \gg 1$`, raw`$Kn \approx 1$`, raw`$Kn \ll 1$`, raw`$Kn = 0{,}5$`],
      ans: 2,
      exp: raw`Khi quãng đường tự do trung bình $\lambda$ rất nhỏ so với kích thước bài toán $L$ ($Kn \lt 0{,}01$), chất lỏng có thể xem là liên tục, khả vi.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'th',
      q: raw`Trên đồ thị $\tau$ theo $du/dy$, <strong>chất lỏng Newton</strong> được biểu diễn bằng:`,
      opts: [raw`Đường cong parabol`, raw`Đường thẳng đi qua gốc tọa độ với hệ số góc $\mu$`, raw`Đường thẳng cắt trục tung tại $\tau_0 \gt 0$`, raw`Trục hoành $\tau = 0$`],
      ans: 1,
      exp: raw`$\tau = \mu(du/dy)$ là hàm tuyến tính qua gốc tọa độ; đường cắt tại $\tau_0$ là chất dẻo Bingham.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'vd',
      q: raw`Kéo một tấm phẳng $A = 0{,}4\text{ m}^2$ với $U = 2\text{ m/s}$ trên lớp dầu dày $h = 2\text{ mm}$, $\mu = 0{,}2\text{ Pa}\cdot\text{s}$. Lực kéo $F$ bằng:`,
      opts: [raw`$40\text{ N}$`, raw`$80\text{ N}$`, raw`$200\text{ N}$`, raw`$160\text{ N}$`],
      ans: 1,
      exp: raw`$\tau = 0{,}2 \times (2 / 0{,}002) = 200\text{ Pa} \Rightarrow F = 200 \times 0{,}4 = 80\text{ N}$.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'vd',
      q: raw`Giá trị $250\text{ cm}^2$ và $4{,}5\text{ lít}$ đổi sang đơn vị SI lần lượt là:`,
      opts: [raw`$0{,}25\text{ m}^2$ và $0{,}045\text{ m}^3$`, raw`$0{,}025\text{ m}^2$ và $0{,}0045\text{ m}^3$`, raw`$0{,}0025\text{ m}^2$ và $0{,}0045\text{ m}^3$`, raw`$0{,}025\text{ m}^2$ và $0{,}45\text{ m}^3$`],
      ans: 1,
      exp: raw`$250 \times 10^{-4} = 0{,}025\text{ m}^2$; $4{,}5 \times 10^{-3} = 0{,}0045\text{ m}^3$.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'vdc',
      q: raw`Một khối hộp trượt đều trên mặt nghiêng có lớp dầu mỏng. Nếu giữ nguyên độ dày khe $h$ nhưng tăng nhiệt độ làm $\mu$ dầu giảm đi một nửa, vận tốc trượt ổn định $U$ sẽ:`,
      opts: [raw`Giảm 2 lần`, raw`Không đổi`, raw`Tăng 2 lần`, raw`Tăng 4 lần`],
      ans: 2,
      exp: raw`Từ $mg\sin\theta = \mu(U/h)A \Rightarrow U \propto 1/\mu$; $\mu$ giảm 2 lần thì $U$ tăng 2 lần.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất', level: 'vdc',
      q: raw`Trong nhớt kế 2 trụ đồng trục (khe hở nhỏ $h \ll R$), mô-men xoắn $M$ cần để quay trụ trong tỉ lệ với bán kính $R$ theo lũy thừa nào?`,
      opts: [raw`$R^1$`, raw`$R^2$`, raw`$R^3$`, raw`$R^4$`],
      ans: 2,
      exp: raw`$M = \tau A R = (\mu\omega R/h)(2\pi R L)R = \frac{2\pi\mu\omega L}{h} R^3$ → tỉ lệ với $R^3$!`
    },

    // --- Ch2 (+2 => 10: 2 NB, 3 TH, 3 VD, 2 VDC) ---
    {
      cat: 'ch2', catLabel: 'Tĩnh học', level: 'vdc',
      q: raw`Một bể <strong>kín</strong> chứa nước có áp suất khí nén dư $p_0 = 29\,430\text{ Pa}$ phía trên mặt nước. Khi dùng phương pháp mặt thoáng tương đương để tính tâm áp lực $y_D$, phải dịch mặt thoáng lên thêm:`,
      opts: [raw`$1\text{ m}$`, raw`$2\text{ m}$`, raw`$3\text{ m}$`, raw`$4\text{ m}$`],
      ans: 2,
      exp: raw`$h_{\text{tđ}} = \frac{p_0}{\rho g} = \frac{29\,430}{9810} = 3\text{ m}$.`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học', level: 'vdc',
      q: raw`Khi tính gần đúng $p'(z_i)$ bằng <strong>sai phân trung tâm</strong>, nếu giảm bước lưới $\Delta z$ đi <strong>3 lần</strong> thì sai số cắt lý thuyết giảm khoảng:`,
      opts: [raw`$3$ lần`, raw`$6$ lần`, raw`$9$ lần`, raw`$27$ lần`],
      ans: 2,
      exp: raw`Sai phân trung tâm có bậc sai số $O(\Delta z^2)$, nên giảm $\Delta z$ 3 lần → sai số giảm $3^2 = 9$ lần.`
    },

    // --- Ch3 (+4 => 10: 2 NB, 3 TH, 3 VD, 2 VDC) ---
    {
      cat: 'ch3', catLabel: 'Động học', level: 'vd',
      q: raw`Cho dòng 2D có hàm dòng $\psi = x^2 - y^2$. Độ lớn lưu lượng đơn vị chảy giữa điểm $A(1; 1)$ và $B(2; 0)$ là:`,
      opts: [raw`$0\text{ m}^2/\text{s}$`, raw`$2\text{ m}^2/\text{s}$`, raw`$4\text{ m}^2/\text{s}$`, raw`$6\text{ m}^2/\text{s}$`],
      ans: 2,
      exp: raw`$\psi(A) = 1 - 1 = 0$; $\psi(B) = 4 - 0 = 4 \Rightarrow |q| = |\psi(B) - \psi(A)| = 4\text{ m}^2/\text{s}$.`
    },
    {
      cat: 'ch3', catLabel: 'Động học', level: 'th',
      q: raw`Trong phương trình liên tục 3D tổng quát cho chất lỏng nén được, dạng viết đúng là:`,
      opts: [
        raw`$\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$`,
        raw`$\frac{\partial\rho}{\partial t} + \frac{\partial(\rho u)}{\partial x} + \frac{\partial(\rho v)}{\partial y} + \frac{\partial(\rho w)}{\partial z} = 0$`,
        raw`$\frac{\partial\rho}{\partial t} - \rho(\nabla\cdot\mathbf{V}) = 0$`,
        raw`$\frac{\partial\rho}{\partial t} = \frac{\partial u}{\partial x}$`
      ],
      ans: 1,
      exp: raw`Bảo toàn khối lượng tổng quát: $\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho\mathbf{V}) = 0$ (Slide p.4).`
    },
    {
      cat: 'ch3', catLabel: 'Động học', level: 'vdc',
      q: raw`Phát biểu nào sau đây <strong>ĐÚNG</strong> về dòng xoáy tự do $v_\theta = K/r$ ($r \gt 0$)?`,
      opts: [
        raw`Có xoáy ($\zeta_z = 2K$) và hoàn lưu $\Gamma = 0$`,
        raw`Không xoáy ($\zeta_z = 0$ với $r \gt 0$) nhưng hoàn lưu quanh đường tròn bao tâm $O$ bằng $\Gamma = 2\pi K \neq 0$`,
        raw`Không xoáy và hoàn lưu quanh mọi đường tròn đều bằng $0$`,
        raw`Không tồn tại thế vận tốc $\phi$ ở mọi nơi`
      ],
      ans: 1,
      exp: raw`Với $r \gt 0$, $\zeta_z = \frac{1}{r}\frac{d(r \cdot K/r)}{dr} = 0$; tuy nhiên tâm $r = 0$ là điểm kỳ dị tập trung toàn bộ độ xoáy nên $\Gamma = \oint (K/r) r\,d\theta = 2\pi K$.`
    },
    {
      cat: 'ch3', catLabel: 'Động học', level: 'vdc',
      q: raw`Cho trường vận tốc 2D ổn định $u = 2x,\; v = -2y$. Gia tốc đối lưu $a_y$ tại điểm $(1; 3)$ bằng:`,
      opts: [raw`$-12\text{ m/s}^2$`, raw`$+12\text{ m/s}^2$`, raw`$-6\text{ m/s}^2$`, raw`$0\text{ m/s}^2$`],
      ans: 1,
      exp: raw`$a_y = u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y} = 0 + (-2y)(-2) = +4y = +12\text{ m/s}^2$.`
    },

    // --- Ch4 (+6 => 10: 2 NB, 3 TH, 3 VD, 2 VDC) ---
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'nb',
      q: raw`Khi viết phương trình năng lượng cho chất lỏng thực có bơm ($h_p$) và tổn thất cột áp ($h_w$) từ mặt cắt (1) đến (2), số hạng $h_w$ luôn nằm ở:`,
      opts: [raw`Vế thượng lưu (1) với dấu cộng`, raw`Vế hạ lưu (2) với dấu cộng`, raw`Vế hạ lưu (2) với dấu trừ`, raw`Cả hai vế`],
      ans: 1,
      exp: raw`$H_1 + h_p = H_2 + h_t + h_w$: tổng cột áp luôn giảm dần theo chiều dòng chảy do ma sát ($h_w \ge 0$).`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'th',
      q: raw`Khi nước chảy lý tưởng qua một đoạn ống <strong>mở rộng</strong> nằm ngang ($D_2 \gt D_1$), đường đo áp $\text{HGL}$ sẽ:`,
      opts: [raw`Đi xuống`, raw`Nằm ngang`, raw`Đi lên (áp suất tĩnh tăng)`, raw`Trùng với $\text{EGL}$`],
      ans: 2,
      exp: raw`Khi mở rộng, $V_2 \lt V_1$ nên động năng giảm và chuyển thành áp năng → $p_2 \gt p_1$ → $\text{HGL}$ đi lên, còn $\text{EGL}$ nằm ngang.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'vd',
      q: raw`Ống Venturi nằm ngang chở nước dùng áp kế vi sai chữ U thủy ngân chênh $h_{\text{Hg}} = 0{,}2\text{ m}$. Hiệu áp suất $p_1 - p_2$ tính bằng:`,
      opts: [raw`$\rho_{\text{Hg}} g h_{\text{Hg}}$`, raw`$(\rho_{\text{Hg}} - \rho_{\text{nước}}) g h_{\text{Hg}}$`, raw`$(\rho_{\text{Hg}} + \rho_{\text{nước}}) g h_{\text{Hg}}$`, raw`$\rho_{\text{nước}} g h_{\text{Hg}}$`],
      ans: 1,
      exp: raw`Phải trừ cột nước đối trọng cùng chiều cao $h_{\text{Hg}}$ ở nhánh kia: $p_1 - p_2 = (\rho_{\text{Hg}} - \rho_n) g h_{\text{Hg}}$.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'vd',
      q: raw`Ống Pitot đặt trong dòng nước cho chênh cột áp $\Delta h = 0{,}2\text{ m}$. Vận tốc dòng xấp xỉ ($g = 9{,}81\text{ m/s}^2$):`,
      opts: [raw`$1{,}40\text{ m/s}$`, raw`$1{,}98\text{ m/s}$`, raw`$3{,}92\text{ m/s}$`, raw`$0{,}99\text{ m/s}$`],
      ans: 1,
      exp: raw`$V = \sqrt{2 \times 9{,}81 \times 0{,}2} = \sqrt{3{,}924} \approx 1{,}98\text{ m/s}$.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'vdc',
      q: raw`Trong ống xi-phông đường kính đều hút nước từ bể ($z_A = 2\text{ m}$) qua đỉnh $B$ ($z_B = 5\text{ m}$) xả ra tại $C$ ($z_C = 0$). Bỏ qua ma sát, áp suất <strong>dư</strong> tại đỉnh $B$ bằng:`,
      opts: [raw`$-\rho g \cdot 3\text{ m}$`, raw`$-\rho g \cdot 5\text{ m}$`, raw`$-\rho g \cdot 2\text{ m}$`, raw`$+\rho g \cdot 2\text{ m}$`],
      ans: 1,
      exp: raw`Do $V_B = V_C$ và $p_{C,d} = 0$, Bernoulli giữa $B$ và $C$ cho $p_{B,d} = -\rho g(z_B - z_C) = -5\rho g$ (phụ thuộc độ cao so với <em>đầu ra $C$</em>, không phải mặt thoáng $A$!).`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli', level: 'vdc',
      q: raw`Khi bơm nước với $Q = 10\text{ lít/s}$, cột áp $h_p = 20\text{ m}$, hiệu suất bơm $\eta = 80\%$, công suất điện cần cấp xấp xỉ:`,
      opts: [raw`$1{,}57\text{ kW}$`, raw`$1{,}96\text{ kW}$`, raw`$2{,}45\text{ kW}$`, raw`$3{,}20\text{ kW}$`],
      ans: 2,
      exp: raw`$N_{\text{điện}} = \frac{\rho g Q h_p}{\eta} = \frac{1000 \times 9{,}81 \times 0{,}01 \times 20}{0{,}8} = 2452{,}5\text{ W} \approx 2{,}45\text{ kW}$.`
    },

    // --- Ch5 (+7 => 10: 3 NB, 3 TH, 2 VD, 2 VDC) ---
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'nb',
      q: raw`Trong ký hiệu tensor ứng suất $\tau_{ij}$, hai chỉ số $i$ và $j$ lần lượt biểu thị:`,
      opts: [
        raw`$i$: phương lực tác dụng; $j$: phương pháp tuyến mặt`,
        raw`$i$: phương pháp tuyến mặt; $j$: phương lực tác dụng`,
        raw`$i$: thời gian; $j$: không gian`,
        raw`$i$: áp suất; $j$: vận tốc`
      ],
      ans: 1,
      exp: raw`Theo quy ước chuẩn (Slide p.9): $i$ là hướng vuông góc (pháp tuyến) của mặt cắt, $j$ là hướng tác dụng của ứng suất.`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'th',
      q: raw`Sơ đồ sai phân hữu hạn hiện <strong>FTCS</strong> (tiến thời gian, trung tâm không gian) áp dụng cho hệ Saint-Venant không ma sát có tính chất ổn định nào?`,
      opts: [
        raw`Ổn định vô điều kiện`,
        raw`Ổn định khi $Cr \le 1$`,
        raw`Ổn định khi $Cr \le 0{,}5$`,
        raw`<strong>Không ổn định vô điều kiện</strong>`
      ],
      ans: 3,
      exp: raw`Với phương trình sóng hyperbolic không ma sát, hệ số khuếch đại Von Neumann của FTCS có $|G| \gt 1$ với mọi $\Delta t \gt 0$ — phải sửa thành Lax–Friedrichs, Upwind hoặc MacCormack!`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'th',
      q: raw`Điều kiện của trọng số thời gian $\theta$ để sơ đồ ẩn 4 điểm <strong>Preissmann</strong> ổn định vô điều kiện là:`,
      opts: [raw`$0 \le \theta \lt 0{,}5$`, raw`$0{,}5 \le \theta \le 1$`, raw`$\theta = 0$`, raw`$\theta \gt 1{,}5$`],
      ans: 1,
      exp: raw`Preissmann ổn định vô điều kiện khi $0{,}5 \le \theta \le 1$ ($\theta = 0{,}5$ bậc 2; thực tế hay dùng $0{,}6$–$0{,}7$ để dập dao động giả).`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'vd',
      q: raw`Kênh hở có $h = 2{,}5\text{ m}$, $u = 1\text{ m/s}$, lưới $\Delta x = 60\text{ m}$. Để thỏa điều kiện CFL ($Cr \le 1$), bước thời gian tối đa $\Delta t_{\max}$ xấp xỉ:`,
      opts: [raw`$60\text{ s}$`, raw`$12{,}1\text{ s}$`, raw`$10{,}1\text{ s}$`, raw`$5{,}0\text{ s}$`],
      ans: 2,
      exp: raw`$c = \sqrt{9{,}81 \times 2{,}5} \approx 4{,}952\text{ m/s} \Rightarrow \Delta t_{\max} = \frac{60}{1 + 4{,}952} \approx 10{,}08\text{ s}$.`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'vd',
      q: raw`Một đoạn sông chảy êm ($Fr = 0{,}25 \lt 1$). Khi giải hệ Saint-Venant 1D trên đoạn $[0, L]$, số lượng điều kiện biên bắt buộc phải cung cấp là:`,
      opts: [
        raw`2 điều kiện biên ở thượng lưu, 0 ở hạ lưu`,
        raw`0 ở thượng lưu, 2 ở hạ lưu`,
        raw`1 điều kiện biên ở thượng lưu và 1 ở hạ lưu`,
        raw`2 ở thượng lưu và 2 ở hạ lưu`
      ],
      ans: 2,
      exp: raw`Khi $Fr \lt 1$, hai vận tốc đặc trưng $\lambda_1 = u + c \gt 0$ và $\lambda_2 = u - c \lt 0$ trái dấu nên sóng truyền theo cả 2 hướng → cần 1 ĐK biên thượng lưu và 1 ĐK biên hạ lưu.`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'vdc',
      q: raw`Trong hệ phương trình Reynolds (RANS) 3D cho chất lỏng không nén được, tổng số ẩn số (gồm trường trung bình và tensor ứng suất Reynolds đối xứng) là:`,
      opts: [raw`4 ẩn`, raw`6 ẩn`, raw`8 ẩn`, raw`10 ẩn (4 phương trình → bài toán khép kín)`],
      ans: 3,
      exp: raw`Gồm 4 ẩn $(\bar{u}, \bar{v}, \bar{w}, \bar{p})$ + 6 thành phần độc lập của $-\rho\overline{u_i'u_j'}$ (vì $\overline{u'v'} = \overline{v'u'}$, ...) = 10 ẩn!`
    },
    {
      cat: 'ch5', catLabel: 'N–S & FDM', level: 'vdc',
      q: raw`Khi rút gọn lực nhớt trong Navier–Stokes trục $Ox$ từ $\frac{\partial\sigma_{xx}}{\partial x} + \frac{\partial\tau_{yx}}{\partial y} + \frac{\partial\tau_{zx}}{\partial z}$ thành $\mu\nabla^2 u$, số hạng $\mu\frac{\partial}{\partial x}\!\left(\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z}\right)$ bị triệt tiêu nhờ:`,
      opts: [
        raw`Giả thiết dòng không xoáy`,
        raw`Phương trình liên tục của chất lỏng không nén được`,
        raw`Định lý Bernoulli`,
        raw`Giả thiết dòng ổn định`
      ],
      ans: 1,
      exp: raw`Do chất lỏng không nén được nên $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0$, làm ngoặc trên triệt tiêu hoàn toàn (Slide p.11).`
    },

    // --- Enthalpy (+6 => 56 MCQs total) ---
    {
      cat: 'ch4', catLabel: 'Enthalpy (White §3.6)', level: 'nb',
      q: raw`Định nghĩa đúng của <strong>enthalpy tĩnh riêng</strong> $h$ (White §1.6 &amp; §3.6) là:`,
      opts: [raw`$h = \hat{u} - \frac{p}{\rho}$`, raw`$h = \hat{u} + \frac{p}{\rho}$`, raw`$h = \hat{u} + \frac{V^2}{2}$`, raw`$h = \hat{u} + gz$`],
      ans: 1,
      exp: raw`$h = \hat{u} + pv = \hat{u} + p/\rho$: tổng nội năng riêng và công đẩy dòng chảy (flow work).`
    },
    {
      cat: 'ch4', catLabel: 'Enthalpy (White §3.6)', level: 'nb',
      q: raw`<strong>Enthalpy hãm</strong> (hay enthalpy tổng riêng) $h_0$ được định nghĩa là:`,
      opts: [raw`$h_0 = h + gz$`, raw`$h_0 = h + \frac{V^2}{2}$`, raw`$h_0 = h + \frac{p}{\rho}$`, raw`$h_0 = \hat{u} + \frac{V^2}{2}$`],
      ans: 1,
      exp: raw`$h_0 = h + \frac{V^2}{2} = \hat{u} + \frac{p}{\rho} + \frac{V^2}{2}$ (giá trị enthalpy đạt được khi hãm đoạn nhiệt dòng về $V = 0$).`
    },
    {
      cat: 'ch4', catLabel: 'Enthalpy (White §3.6)', level: 'th',
      q: raw`Trong phương trình năng lượng tích phân cho thể tích khống chế (White §3.6), enthalpy $h = \hat{u} + p/\rho$ xuất hiện ở đâu?`,
      opts: [
        raw`Chỉ trong tích phân thể tích $\int_{\text{CV}}$`,
        raw`Chỉ trong tích phân mặt kiểm soát $\int_{\text{CS}}$ (do gộp công đẩy $\dot{W}_p$)`,
        raw`Trong cả hai tích phân $\int_{\text{CV}}$ và $\int_{\text{CS}}$`,
        raw`Chỉ ở vế công suất trục $\dot{W}_s$`
      ],
      ans: 1,
      exp: raw`Trong $\int_{\text{CV}}$ vẫn giữ nội năng $\hat{u}$; chỉ trên mặt biên $\text{CS}$ mới có công đẩy $\int_{\text{CS}} \frac{p}{\rho}\rho(\mathbf{V}\cdot\mathbf{n})\,dA$ gộp với $\hat{u}$ thành $h$.`
    },
    {
      cat: 'ch4', catLabel: 'Enthalpy (White §3.6)', level: 'vd',
      q: raw`Nước ($\rho = 1000\text{ kg/m}^3$) đi qua bơm <strong>đẳng nhiệt</strong> ($T_1 = T_2$), áp suất tăng từ $100\text{ kPa}$ lên $500\text{ kPa}$. Độ biến thiên enthalpy $\Delta h = h_2 - h_1$ bằng:`,
      opts: [raw`$0\text{ J/kg}$`, raw`$400\text{ J/kg}$`, raw`$400\text{ kJ/kg}$`, raw`$500\text{ J/kg}$`],
      ans: 1,
      exp: raw`Với chất lỏng không nén được: $\Delta h = c\Delta T + \frac{\Delta p}{\rho} = 0 + \frac{400\,000}{1000} = 400\text{ J/kg}$!`
    },
    {
      cat: 'ch5', catLabel: 'Enthalpy (White §4.5)', level: 'vd',
      q: raw`Dạng đúng của phương trình năng lượng vi phân viết theo <strong>enthalpy tĩnh $h$</strong> (White §4.5) là:`,
      opts: [
        raw`$\rho\frac{Dh}{Dt} = \nabla\cdot(k\nabla T) + \Phi$`,
        raw`$\rho\frac{Dh}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$`,
        raw`$\rho\frac{Dh}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$`,
        raw`$\rho\frac{Dh}{Dt} = -\frac{Dp}{Dt} + \Phi$`
      ],
      ans: 1,
      exp: raw`Đổi từ $\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V})$ bằng $h = \hat{u} + p/\rho$ và PT liên tục cho $\rho\frac{Dh}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$.`
    },
    {
      cat: 'ch5', catLabel: 'Enthalpy (White §4.5)', level: 'vdc',
      q: raw`Phát biểu nào <strong>ĐÚNG</strong> về hàm tiêu tán nhớt $\Phi$ trong phương trình năng lượng vi phân (White §4.5)?`,
      opts: [
        raw`Có thể âm khi dòng chảy chậm lại`,
        raw`Luôn bằng $0$ với chất lỏng không nén được`,
        raw`Luôn $\Phi \ge 0$ (cơ năng chuyển bất thuận nghịch thành nhiệt)`,
        raw`Tỉ lệ nghịch với độ nhớt $\mu$`
      ],
      ans: 2,
      exp: raw`$\Phi$ là tích của $\mu \ge 0$ với tổng các bình phương đạo hàm vận tốc, nên luôn $\Phi \ge 0$ (phù hợp định luật II nhiệt động lực học).`
    }
  ];

  const EXTRA_FC = [
    { cat: 'Tính chất', q: raw`Cơ chế vì sao tăng nhiệt độ làm $\mu$ chất lỏng giảm còn $\mu$ chất khí tăng?`, a: raw`Chất lỏng: lực <strong>kết dính phân tử</strong> yếu đi → $\mu$ giảm.<br>Chất khí: va chạm nhiệt trao đổi động lượng mạnh hơn → $\mu$ tăng.` },
    { cat: 'Tĩnh học', q: raw`Cách xử lý bài cửa van phẳng khi bể <strong>kín</strong> có khí nén dư $p_0$ phía trên?`, a: raw`Dùng <strong>mặt thoáng tương đương</strong>: dịch mặt thoáng lên thêm $h_{\text{tđ}} = \frac{p_0}{\rho g}$, rồi đo $y_A, y_C, y_D$ từ mặt thoáng mới đó!` },
    { cat: 'Tĩnh học', q: raw`Công thức sai phân trung tâm đạo hàm bậc 2 $p''(z_i)$ và sai phân tiến bậc 2 $p'(z_i)$?`, a: raw`$p''_i \approx \frac{p_{i+1} - 2p_i + p_{i-1}}{\Delta z^2} + O(\Delta z^2)$.<br>Tiến bậc 2: $p'_i \approx \frac{-3p_i + 4p_{i+1} - p_{i+2}}{2\Delta z} + O(\Delta z^2)$.` },
    { cat: 'Động học', q: raw`So sánh $V_{\text{tb}} / u_{\max}$ của dòng chảy tầng parabol trong ống tròn và giữa 2 bản phẳng?`, a: raw`Ống tròn (trụ): $V_{\text{tb}} = \frac{1}{2} u_{\max}$.<br>Giữa 2 bản phẳng (2D): $V_{\text{tb}} = \frac{2}{3} u_{\max}$.` },
    { cat: 'N–S', q: raw`Định luật cấu thành ứng suất Stokes–Newton trong Navier–Stokes (không nén được)?`, a: raw`Ứng suất pháp: $\sigma_{ii} = 2\mu\frac{\partial u_i}{\partial x_i}$.<br>Ứng suất tiếp: $\tau_{ij} = \mu\left(\frac{\partial u_i}{\partial x_j} + \frac{\partial u_j}{\partial x_i}\right)$. ($i$: pháp tuyến mặt, $j$: phương lực.)` },
    { cat: 'N–S', q: raw`Vấn đề khép kín dòng rối (Closure problem) trong RANS là gì?`, a: raw`Hệ RANS có <strong>4 PT</strong> nhưng tới <strong>10 ẩn</strong> (4 trường trung bình + 6 ứng suất Reynolds đối xứng) → phải dùng mô hình rối (vd. Boussinesq với $\nu_t$).` },
    { cat: 'Saint-Venant', q: raw`Viết hệ Saint-Venant 1D dạng $(h, u)$ và giải thích $S_0, S_f$?`, a: raw`$\frac{\partial h}{\partial t} + \frac{\partial(hu)}{\partial x} = 0$; &nbsp;$\frac{\partial u}{\partial t} + u\frac{\partial u}{\partial x} + g\frac{\partial h}{\partial x} = g(S_0 - S_f)$.<br>$S_0 = -\partial z_b/\partial x$ (độ dốc đáy); $S_f$ = độ dốc ma sát Manning.` },
    { cat: 'Saint-Venant', q: raw`Phân biệt 3 xấp xỉ: sóng động lực, sóng khuếch tán, sóng động học?`, a: raw`• Động lực: giữ đủ 5 số hạng.<br>• Khuếch tán: bỏ 2 số hạng quán tính ($\partial h/\partial x = S_0 - S_f$).<br>• Động học: chỉ giữ $S_0 = S_f$.` },
    { cat: 'FDM', q: raw`Sự khác nhau giữa sơ đồ FTCS và Lax–Friedrichs?`, a: raw`Lax–Friedrichs thay $f_i^n$ trong $\frac{f_i^{n+1}-f_i^n}{\Delta t}$ bằng trung bình $\frac{1}{2}(f_{i+1}^n + f_{i-1}^n)$, sinh ra <em>khuếch tán số</em> giúp ổn định khi $Cr \le 1$ (trong khi FTCS không ổn định vô điều kiện!).` },
    { cat: 'FDM', q: raw`3 công thức rời rạc của sơ đồ ẩn 4 điểm Preissmann (trọng số $\theta$)?`, a: raw`$f \approx \frac{\theta}{2}(f_{i+1}^{n+1}+f_i^{n+1}) + \frac{1-\theta}{2}(f_{i+1}^n+f_i^n)$;<br>$\frac{\partial f}{\partial t} \approx \frac{f_{i+1}^{n+1}+f_i^{n+1}-f_{i+1}^n-f_i^n}{2\Delta t}$; &nbsp;$\frac{\partial f}{\partial x} \approx \theta\frac{f_{i+1}^{n+1}-f_i^{n+1}}{\Delta x} + (1-\theta)\frac{f_{i+1}^n-f_i^n}{\Delta x}$.` },
    { cat: 'FDM', q: raw`Điều kiện ổn định CFL cho Saint-Venant 1D (sơ đồ hiện)?`, a: raw`$$Cr = \frac{(|u| + \sqrt{gh})\,\Delta t}{\Delta x} \le 1$$ Trong 1 bước $\Delta t$, sóng nhanh nhất ($|u|+c$) không vượt quá 1 ô lưới $\Delta x$.` },
    { cat: 'FDM', q: raw`Số điều kiện biên của Saint-Venant 1D theo số Froude $Fr = |u|/\sqrt{gh}$?`, a: raw`• Chảy êm ($Fr \lt 1$): <strong>1 thượng lưu + 1 hạ lưu</strong>.<br>• Chảy xiết ($Fr \gt 1$): <strong>2 thượng lưu + 0 hạ lưu</strong>.` },
    { cat: 'Enthalpy', q: raw`Chuỗi quy đổi 4 loại enthalpy riêng ($\hat{u} \to h \to h_0 \to h_t^*$) và đơn vị?`, a: raw`$h = \hat{u} + \frac{p}{\rho}$ (tĩnh) → $h_0 = h + \frac{V^2}{2}$ (hãm) → $h_t^* = h_0 + gz$ (toàn phần), đơn vị $[\text{J/kg}]$.<br>Đổi sang cột áp: chia $g$ ($1\text{ kJ/kg} \approx 101{,}94\text{ m}$).` },
    { cat: 'Enthalpy', q: raw`Phân biệt $\Delta h$ của khí lý tưởng và chất lỏng không nén được?`, a: raw`• Khí lý tưởng: $\Delta h = c_p\Delta T = k\,\Delta\hat{u}$ (không phụ thuộc $p$).<br>• Chất lỏng không nén: $\Delta h = c\Delta T + \frac{\Delta p}{\rho}$ (bơm đẳng nhiệt vẫn có $\Delta h = \Delta p/\rho \neq 0$!).` },
    { cat: 'Enthalpy', q: raw`Trong PT năng lượng tích phân (White §3.6), tổn thất ma sát $h_f$ liên hệ gì với $\hat{u}$ và $q$?`, a: raw`$$h_f = \frac{\hat{u}_2 - \hat{u}_1 - q}{g} \ge 0$$ Ma sát biến cơ năng thành nội năng ($\Delta\hat{u}$) hoặc nhiệt tỏa ra ngoài ($-q$).` },
    { cat: 'Enthalpy', q: raw`PT năng lượng vi phân (White §4.5) dạng $\hat{u}$, dạng $h$, và dạng chất lỏng không nén theo $T$?`, a: raw`• Dạng $\hat{u}$: $\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$.<br>• Dạng $h$: $\rho\frac{Dh}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$.<br>• Không nén: $\rho c\frac{DT}{Dt} = k\nabla^2 T + \Phi$ ($\frac{Dp}{Dt}$ triệt tiêu!).` }
  ];

  root.FM = root.FM || {};
  root.FM.QUIZ = (root.FM.QUIZ || []).concat(EXTRA_QUIZ);
  root.FM.FLASHCARDS = (root.FM.FLASHCARDS || []).concat(EXTRA_FC);

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUIZ: root.FM.QUIZ, FLASHCARDS: root.FM.FLASHCARDS };
  }
})(typeof window !== 'undefined' ? window : global);
