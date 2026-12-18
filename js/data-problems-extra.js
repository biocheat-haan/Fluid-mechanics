/* ==========================================================================
   data-problems-extra.js — 18 Additional Essay Problems (NB, TH, VD, VDC)
   Combined with data-problems.js (9) => 27 problems covering Ch.1–Ch.5 × 4 levels.
   All numbers verified via calc_new.js in Node.js.
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  const EXTRA = [
    /* ===================== CHƯƠNG 1 (NB, TH, VD, VDC) ===================== */
    {
      id: 'p1_nb',
      num: 'Bài 1.1',
      title: 'Tính ρ, γ, tỷ trọng SG & khối lượng riêng không khí lý tưởng',
      category: 'ch1', catLabel: 'Ch.1 Tính chất', level: 'nb', isExam: false,
      points: 'Cơ bản • White §1.6',
      statement: raw`
        <ol type="a">
          <li>Một can chứa $V = 4\text{ lít}$ chất lỏng có khối lượng $m = 3{,}6\text{ kg}$ (không kể vỏ). Tính khối lượng riêng $\rho$, trọng lượng riêng $\gamma$ và tỷ trọng $SG$ của chất lỏng đó.</li>
          <li>Một bình kín chứa không khí ($R = 287\text{ J/(kg}\cdot\text{K)}$) ở áp suất <strong>dư</strong> $p_d = 200\text{ kPa}$ và nhiệt độ $t = 27^\circ\text{C}$. Biết $p_a = 101\,325\text{ Pa}$. Tính khối lượng riêng của không khí trong bình.</li>
        </ol>
      `,
      hint: raw`Đổi $4\text{ lít} = 4\times 10^{-3}\text{ m}^3$. Ở câu b, bắt buộc đổi $p_d \to p_{\text{tđ}} = p_d + p_a$ và $t(^\circ\text{C}) \to T(\text{K}) = t + 273{,}15$.`,
      checks: [
        { label: 'a) ρ (kg/m³)', answer: 900, tol: 1, unit: 'kg/m³' },
        { label: 'a) γ (N/m³)', answer: 8829, tol: 5, unit: 'N/m³' },
        { label: 'b) ρ không khí (kg/m³)', answer: 3.50, tol: 0.02, unit: 'kg/m³' }
      ],
      steps: [
        {
          title: 'Câu a — Tính ρ, γ và SG',
          body: raw`
            <p>$V = 4\text{ lít} = 0{,}004\text{ m}^3$.</p>
            $$\rho = \frac{m}{V} = \frac{3{,}6}{0{,}004} = \mathbf{900\text{ kg/m}^3}, \qquad \gamma = \rho g = 900 \times 9{,}81 = \mathbf{8829\text{ N/m}^3}, \qquad SG = \frac{900}{1000} = \mathbf{0{,}9}$$
          `
        },
        {
          title: 'Câu b — Khối lượng riêng không khí',
          body: raw`
            <p>Đổi sang đại lượng tuyệt đối: $p_{\text{tđ}} = 101\,325 + 200\,000 = 301\,325\text{ Pa}$; $T = 27 + 273{,}15 = 300{,}15\text{ K}$.</p>
            $$\rho_{\text{kk}} = \frac{p_{\text{tđ}}}{R T} = \frac{301\,325}{287 \times 300{,}15} \approx \mathbf{3{,}50\text{ kg/m}^3}$$
          `
        }
      ],
      trap: raw`Lỗi kinh điển: thay trực tiếp $200\text{ kPa}$ (dư) hoặc $27^\circ\text{C}$ vào $p = \rho R T$!`
    },
    {
      id: 'p1_th',
      num: 'Bài 1.2',
      title: 'Dòng trượt Couette — Ứng suất cắt, lực kéo & công suất',
      category: 'ch1', catLabel: 'Ch.1 Tính chất', level: 'th', isExam: false,
      points: 'Trung bình • White §1.7',
      labHref: '#lab-couette',
      statement: raw`
        <p>Một tấm phẳng diện tích $A = 0{,}5\text{ m}^2$ được kéo trượt đều với vận tốc $U = 1{,}6\text{ m/s}$ song song và cách mặt sàn cố định một khe hở $h = 2\text{ mm}$ chứa đầy dầu có độ nhớt động lực $\mu = 0{,}25\text{ Pa}\cdot\text{s}$. Coi phân bố vận tốc trong khe dầu là tuyến tính. Tính ứng suất tiếp $\tau$, lực kéo $F$ và công suất tiêu hao $P$.</p>
      `,
      hint: raw`$\tau = \mu \frac{U}{h}$, $F = \tau A$, $P = F \cdot U$. Nhớ đổi $h = 2\text{ mm} = 2\times 10^{-3}\text{ m}$.`,
      checks: [
        { label: 'Ứng suất τ (Pa)', answer: 200, tol: 1, unit: 'Pa' },
        { label: 'Lực kéo F (N)', answer: 100, tol: 0.5, unit: 'N' },
        { label: 'Công suất P (W)', answer: 160, tol: 1, unit: 'W' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            $$\tau = \mu\frac{du}{dy} = \mu\frac{U}{h} = 0{,}25 \times \frac{1{,}6}{0{,}002} = \mathbf{200\text{ Pa}}$$
            $$F = \tau \cdot A = 200 \times 0{,}5 = \mathbf{100\text{ N}}, \qquad P = F \cdot U = 100 \times 1{,}6 = \mathbf{160\text{ W}}$$
          `
        }
      ],
      trap: raw`Đừng quên đổi $\text{mm} \to \text{m}$ ($1\text{ mm} = 10^{-3}\text{ m}$) — quên sẽ sai lệch 1000 lần!`
    },
    {
      id: 'p1_vd',
      num: 'Bài 1.3',
      title: 'Khối hộp trượt trên mặt phẳng nghiêng có màng dầu bôi trơn',
      category: 'ch1', catLabel: 'Ch.1 Tính chất', level: 'vd', isExam: false,
      points: 'Vận dụng • White Ch.1',
      labHref: '#lab-couette',
      statement: raw`
        <p>Một khối hộp nặng $m = 10\text{ kg}$, mặt đáy vuông cạnh $0{,}4\text{ m} \times 0{,}4\text{ m}$, trượt xuống đều trên một mặt phẳng nghiêng góc $\theta = 30^\circ$ so với phương ngang. Giữa đáy hộp và mặt nghiêng có lớp dầu mỏng dày đều $h = 0{,}5\text{ mm}$, độ nhớt động lực $\mu = 0{,}2\text{ Pa}\cdot\text{s}$. Coi phân bố vận tốc trong dầu tuyến tính, tính vận tốc trượt ổn định $U$ của khối hộp.</p>
      `,
      hint: raw`Khi trượt đều, thành phần trọng lực dọc mặt nghiêng $mg\sin\theta$ cân bằng với lực ma sát nhớt $F_{\text{ms}} = \mu\frac{U}{h}A$.`,
      checks: [
        { label: 'Vận tốc ổn định U (m/s)', answer: 0.766, tol: 0.01, unit: 'm/s' }
      ],
      steps: [
        {
          title: 'Cân bằng lực dọc mặt phẳng nghiêng',
          body: raw`
            <p>Diện tích tiếp xúc: $A = 0{,}4 \times 0{,}4 = 0{,}16\text{ m}^2$; $h = 0{,}5\times 10^{-3}\text{ m}$. Cân bằng lực: $mg\sin\theta = \tau A = \mu\frac{U}{h}A$.</p>
            $$U = \frac{m g h \sin 30^\circ}{\mu A} = \frac{10 \times 9{,}81 \times 0{,}0005 \times 0{,}5}{0{,}2 \times 0{,}16} = \frac{0{,}024525}{0{,}032} \approx \mathbf{0{,}766\text{ m/s}}$$
          `
        }
      ],
      trap: raw`Thành phần kéo hộp trượt xuống là $mg\sin\theta$, không phải $mg\cos\theta$!`
    },
    {
      id: 'p1_vdc',
      num: 'Bài 1.4',
      title: 'Nhớt kế hai hình trụ đồng trục quay',
      category: 'ch1', catLabel: 'Ch.1 Tính chất', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §1.7',
      statement: raw`
        <p>Một nhớt kế gồm trụ trong bán kính $R = 5\text{ cm}$, chiều dài $L = 20\text{ cm}$ quay đều với tốc độ $n = 300\text{ vòng/phút}$ bên trong một ống trụ ngoài cố định. Khe hở hướng kính giữa hai trụ rất nhỏ, đều bằng $h = 1\text{ mm}$, chứa đầy dầu có $\mu = 0{,}15\text{ Pa}\cdot\text{s}$. Bỏ qua ma sát hai đáy, coi profile vận tốc trong khe là tuyến tính. Tính mô-men xoắn $M$ cần thiết để duy trì chuyển động quay và công suất tiêu hao $P$.</p>
      `,
      hint: raw`Vận tốc góc $\omega = \frac{2\pi n}{60}$; vận tốc dài thành trụ trong $V = \omega R$; diện tích mặt xung quanh $A = 2\pi R L$; mô-men $M = F \cdot R = \frac{2\pi \mu \omega R^3 L}{h}$; $P = M\omega$.`,
      checks: [
        { label: 'Mô-men xoắn M (N·m)', answer: 0.74, tol: 0.01, unit: 'N·m' },
        { label: 'Công suất P (W)', answer: 23.25, tol: 0.2, unit: 'W' }
      ],
      steps: [
        {
          title: 'Bước 1 — Vận tốc góc, vận tốc dài & ứng suất tiếp',
          body: raw`
            $$\omega = \frac{2\pi \times 300}{60} = 10\pi \approx 31{,}42\text{ rad/s}, \qquad V = \omega R = 31{,}42 \times 0{,}05 \approx 1{,}571\text{ m/s}$$
            $$\tau = \mu\frac{V}{h} = 0{,}15 \times \frac{1{,}5708}{0{,}001} \approx 235{,}62\text{ Pa}$$
          `
        },
        {
          title: 'Bước 2 — Mô-men xoắn M và công suất P',
          body: raw`
            <p>Diện tích mặt trụ ướt: $A = 2\pi R L = 2\pi (0{,}05)(0{,}20) = 0{,}02\pi \approx 0{,}06283\text{ m}^2$.</p>
            $$M = (\tau A) R = 235{,}62 \times 0{,}06283 \times 0{,}05 \approx \mathbf{0{,}740\text{ N}\cdot\text{m}}$$
            $$P = M\omega = 0{,}7402 \times 31{,}416 \approx \mathbf{23{,}25\text{ W}}$$
          `
        }
      ],
      trap: raw`Khi tính công suất quay, dùng $P = M\omega$ với $\omega$ (rad/s), không dùng $n$ (vòng/phút)!`
    },

    /* ===================== CHƯƠNG 2 (NB, VDC1, VDC2 — cộng TH & 3 bài Đề mẫu = 7 bài!) ===================== */
    {
      id: 'p2_nb',
      num: 'Bài 2.1',
      title: 'Áp suất thủy tĩnh trong bể hở chứa 2 lớp chất lỏng',
      category: 'ch2', catLabel: 'Ch.2 Tĩnh học', level: 'nb', isExam: false,
      points: 'Cơ bản • White §2.3',
      statement: raw`
        <p>Một bể hở ra khí quyển ($p_a = 101\,325\text{ Pa}$) chứa lớp dầu dày $h_d = 1{,}5\text{ m}$ ($SG_d = 0{,}8$) nổi trên lớp nước dày $h_n = 2{,}5\text{ m}$. Tính:</p>
        <ol type="a">
          <li>Áp suất dư tại mặt phân cách dầu – nước.</li>
          <li>Áp suất dư và áp suất tuyệt đối tại đáy bể.</li>
        </ol>
      `,
      hint: raw`$\rho_d = 0{,}8 \times 1000 = 800\text{ kg/m}^3$. Cộng dồn áp suất khi đi xuống: $p_{\text{đáy},d} = \rho_d g h_d + \rho_n g h_n$.`,
      checks: [
        { label: 'a) p_d mặt phân cách (Pa)', answer: 11772, tol: 10, unit: 'Pa' },
        { label: 'b) p_d đáy bể (Pa)', answer: 36297, tol: 20, unit: 'Pa' },
        { label: 'b) p_tđ đáy bể (Pa)', answer: 137622, tol: 30, unit: 'Pa' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>a) $p_{\text{pc},d} = \rho_d g h_d = 800 \times 9{,}81 \times 1{,}5 = \mathbf{11\,772\text{ Pa}}$.</p>
            <p>b) $p_{\text{đáy},d} = 11\,772 + 1000 \times 9{,}81 \times 2{,}5 = 11\,772 + 24\,525 = \mathbf{36\,297\text{ Pa}}$.</p>
            <p>$p_{\text{đáy,tđ}} = 101\,325 + 36\,297 = \mathbf{137\,622\text{ Pa}}$.</p>
          `
        }
      ],
      trap: raw`Phân biệt rõ câu hỏi yêu cầu áp suất <em>dư</em> hay <em>tuyệt đối</em> (chênh nhau $101\,325\text{ Pa}$!).`
    },
    {
      id: 'p2_vdc1',
      num: 'Bài 2.6',
      title: 'Cửa van phẳng trên bể KÍN có khí nén phía trên mặt thoáng',
      category: 'ch2', catLabel: 'Ch.2 Tĩnh học', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §2.5',
      labHref: '#lab-gate',
      statement: raw`
        <p>Một bể <strong>kín</strong> chứa nước, khoảng không phía trên mặt nước có khí nén với áp suất <strong>dư</strong> $p_0 = 19\,620\text{ Pa}$. Trên thành bể thẳng đứng ($\alpha = 90^\circ$) có cửa van phẳng hình chữ nhật $AB$ rộng $b = 2\text{ m}$, cao $L = 3\text{ m}$. Mép trên $A$ cách mặt nước $h_A = 1\text{ m}$; <strong>cạnh dưới $B$ là bản lề ngang</strong>; mặt ngoài cửa van tiếp xúc khí quyển.</p>
        <ol type="a">
          <li>Tính độ lớn áp lực dư $F$ tác dụng lên cửa van.</li>
          <li>Dùng phương pháp <em>mặt thoáng tương đương</em>, tìm khoảng cách $AD$ (từ mép trên $A$ đến tâm áp lực $D$) và $BD$.</li>
          <li>Tính lực giữ ngang $T_A$ đặt tại mép trên $A$ để cửa van đóng kín.</li>
        </ol>
      `,
      hint: raw`Thay khí nén $p_0$ bằng lớp nước tưởng tượng $h_{\text{tđ}} = \frac{p_0}{\rho_n g} = 2\text{ m}$ đặt phía trên mặt nước thật! Khi đó $y_{A,\text{tđ}} = h_A + h_{\text{tđ}} = 3\text{ m}$.`,
      checks: [
        { label: 'a) Áp lực F (N)', answer: 264870, tol: 100, unit: 'N' },
        { label: 'b) AD (m)', answer: 1.667, tol: 0.01, unit: 'm' },
        { label: 'c) Lực giữ T_A tại A (N)', answer: 117720, tol: 100, unit: 'N' }
      ],
      steps: [
        {
          title: 'Câu a — Mặt thoáng tương đương & Áp lực F',
          body: raw`
            <p>Chiều cao cột nước tương đương của khí nén: $h_{\text{tđ}} = \frac{p_0}{\rho_n g} = \frac{19\,620}{9810} = 2\text{ m}$.</p>
            <p>Đo từ mặt thoáng tương đương: $y_A = 1 + 2 = 3\text{ m}$, $y_C = h_C = 3 + 1{,}5 = 4{,}5\text{ m}$, $y_B = 6\text{ m}$. Diện tích $A = 2 \times 3 = 6\text{ m}^2$.</p>
            $$F = (p_0 + \rho_n g \cdot 2{,}5)A = \rho_n g h_C A = 1000 \times 9{,}81 \times 4{,}5 \times 6 = \mathbf{264\,870\text{ N}}$$
          `
        },
        {
          title: 'Câu b — Tâm áp lực D',
          body: raw`
            <p>$I_{xx} = \frac{b L^3}{12} = \frac{2 \times 27}{12} = 4{,}5\text{ m}^4$. Đo từ mặt thoáng tương đương:</p>
            $$y_D = y_C + \frac{I_{xx}}{y_C A} = 4{,}5 + \frac{4{,}5}{4{,}5 \times 6} = 4{,}5 + \frac{1}{6} = \frac{14}{3} \approx 4{,}667\text{ m}$$
            $$AD = y_D - y_A = \frac{14}{3} - 3 = \frac{5}{3} \approx \mathbf{1{,}667\text{ m}}, \qquad BD = 3 - \frac{5}{3} = \frac{4}{3} \approx \mathbf{1{,}333\text{ m}}$$
          `
        },
        {
          title: 'Câu c — Lực giữ T_A quanh bản lề B',
          body: raw`
            <p>Cân bằng mô-men quanh bản lề $B$: $T_A \cdot L = F \cdot BD$:</p>
            $$T_A = 264\,870 \times \frac{4/3}{3} = 264\,870 \times \frac{4}{9} = \mathbf{117\,720\text{ N}} = \mathbf{117{,}72\text{ kN}}$$
          `
        }
      ],
      trap: raw`<strong>2 bẫy nối tiếp:</strong> (1) Nếu bạn quên cộng $h_{\text{tđ}} = 2\text{ m}$ vào $y_C$ khi tính $y_D$, kết quả tâm áp lực sẽ sai hoàn toàn! (2) Đọc kỹ bản lề ở <strong>cạnh dưới $B$</strong> nên cánh tay đòn của $F$ là $BD$, không phải $AD$!`
    },
    {
      id: 'p2_vdc2',
      num: 'Bài 2.7',
      title: 'Khí quyển 2 tầng & Sai phân tiến bậc hai O(Δz²) tại điểm biên',
      category: 'ch2', catLabel: 'Ch.2 Tĩnh học', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §2.3 & FDM',
      labHref: '#lab-atm',
      statement: raw`
        <p>Cho các hằng số khí quyển như Bài 3 ($p_0 = 101\,325\text{ Pa}, T_0 = 288\text{ K}, \beta = 0{,}0065\text{ K/m}, R = 287\text{ J/(kg}\cdot\text{K)}$).</p>
        <ol type="a">
          <li>Tầng đối lưu kéo dài từ $z = 0$ đến $z_1 = 11\,000\text{ m}$, phía trên là tầng bình lưu <strong>đẳng nhiệt</strong> ($T = T_1 = \text{const}$). Tính $T_1$, áp suất $p(11\,000)$ và áp suất $p(15\,000)$.</li>
          <li>Tại nút biên trái $z = 1500\text{ m}$ (không có nút $1000\text{ m}$ để dùng sai phân trung tâm), dùng bảng $(1500: 84\,540;\; 2000: 79\,475;\; 2500: 74\,658\text{ Pa})$ với $\Delta z = 500\text{ m}$, hãy chứng minh và áp dụng công thức <strong>sai phân tiến bậc 2</strong>: $p'_i \approx \frac{-3p_i + 4p_{i+1} - p_{i+2}}{2\Delta z}$. So sánh với đạo hàm đúng $p'(1500) \approx -10{,}385\text{ Pa/m}$.</li>
        </ol>
      `,
      hint: raw`• Câu a: tầng 1 dùng $p_1 = p_0(T_1/T_0)^{g/(\beta R)}$; tầng 2 đẳng nhiệt dùng $p_2 = p_1 e^{-g(z_2 - z_1)/(RT_1)}$.<br>• Câu b: khai triển Taylor $p_{i+1}$ (bước $\Delta z$) và $p_{i+2}$ (bước $2\Delta z$), tính $4p_{i+1} - p_{i+2}$ để triệt tiêu $p''$!`,
      checks: [
        { label: 'a) p(11 000 m) (Pa)', answer: 22594, tol: 30, unit: 'Pa' },
        { label: 'a) p(15 000 m) (Pa)', answer: 12015, tol: 20, unit: 'Pa' },
        { label: 'b) Sai phân tiến bậc 2 (Pa/m)', answer: -10.378, tol: 0.01, unit: 'Pa/m' }
      ],
      steps: [
        {
          title: 'Câu a — Áp suất ở 11 km và 15 km',
          body: raw`
            <p>$T_1 = 288 - 0{,}0065 \times 11\,000 = 216{,}5\text{ K}$. Số mũ $\frac{g}{\beta R} \approx 5{,}258644$.</p>
            $$p(11\,000) = 101\,325 \left(\frac{216{,}5}{288}\right)^{5{,}258644} \approx \mathbf{22\,594\text{ Pa}}$$
            $$p(15\,000) = 22\,593{,}8 \cdot \exp\!\left(-\frac{9{,}81 \times 4000}{287 \times 216{,}5}\right) \approx \mathbf{12\,015\text{ Pa}}$$
          `
        },
        {
          title: 'Câu b — Sai phân tiến bậc 2 từ Taylor',
          body: raw`
            <p>$p_{i+1} = p_i + p'_i\Delta z + \frac{1}{2}p''_i\Delta z^2 + \frac{1}{6}p'''_i\Delta z^3 + \cdots$ và $p_{i+2} = p_i + 2p'_i\Delta z + 2p''_i\Delta z^2 + \frac{4}{3}p'''_i\Delta z^3 + \cdots$. Lấy $4p_{i+1} - p_{i+2} = 3p_i + 2p'_i\Delta z - \frac{2}{3}p'''_i\Delta z^3 \Rightarrow p'_i = \frac{-3p_i + 4p_{i+1} - p_{i+2}}{2\Delta z} + O(\Delta z^2)$.</p>
            $$D_+^{(2)} p = \frac{-3(84\,540) + 4(79\,475) - 74\,658}{1000} = \frac{-10\,378}{1000} = \mathbf{-10{,}378\text{ Pa/m}}$$
            <p>Sai số tương đối: $\frac{|-10{,}378 - (-10{,}385)|}{10{,}385}\times 100\% \approx \mathbf{0{,}069\%}$ — nhỏ hơn <strong>36 lần</strong> so với sai phân tiến bậc 1 ($-10{,}130\text{ Pa/m}$, sai số $2{,}46\%$)!</p>
          `
        }
      ],
      trap: raw`Trong tầng bình lưu đẳng nhiệt, $\Delta z = 15\,000 - 11\,000 = 4000\text{ m}$ (không phải $15\,000\text{ m}$!) và mốc là $p_1 = p(11\,000)$.`
    },

    /* ===================== CHƯƠNG 3 (NB, TH, VDC — cộng p4, p5 = 5 bài!) ===================== */
    {
      id: 'p3_nb',
      num: 'Bài 3.1',
      title: 'Kiểm tra PT liên tục & tìm thành phần vận tốc còn thiếu',
      category: 'ch3', catLabel: 'Ch.3 Động học', level: 'nb', isExam: false,
      points: 'Cơ bản • Mục 4.2',
      statement: raw`
        <p>Một dòng chảy phẳng 2D không nén được có thành phần vận tốc theo trục $Ox$ là $u = 3x^2 - y$ (m/s). Biết rằng dọc theo trục $Ox$ ($y = 0$), chất lỏng không xuyên qua tường nên $v(x, 0) = 0$.</p>
        <ol type="a">
          <li>Tìm biểu thức thành phần vận tốc $v(x, y)$.</li>
          <li>Tính vận tốc $(u, v)$ tại điểm $P(2; 1)$.</li>
        </ol>
      `,
      hint: raw`Từ $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0 \Rightarrow \frac{\partial v}{\partial y} = -\frac{\partial u}{\partial x}$. Tích phân theo $y$ (nhớ cộng $+f(x)$!) rồi dùng $v(x, 0) = 0$.`,
      checks: [
        { label: 'b) u(2; 1) (m/s)', answer: 11, tol: 0.05, unit: 'm/s' },
        { label: 'b) v(2; 1) (m/s)', answer: -12, tol: 0.05, unit: 'm/s' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>a) $\frac{\partial u}{\partial x} = 6x \Rightarrow \frac{\partial v}{\partial y} = -6x \Rightarrow v(x, y) = -6xy + f(x)$. Thay $v(x, 0) = 0 \Rightarrow f(x) = 0 \Rightarrow \mathbf{v(x, y) = -6xy}$.</p>
            <p>b) Tại $P(2; 1)$: $u = 3(4) - 1 = \mathbf{11\text{ m/s}}$, $v = -6(2)(1) = \mathbf{-12\text{ m/s}}$.</p>
          `
        }
      ],
      trap: raw`Khi tích phân theo $y$, hằng số tích phân là hàm $f(x)$ — chỉ biết $f(x) = 0$ nhờ điều kiện biên $v(x, 0) = 0$!`
    },
    {
      id: 'p3_th',
      num: 'Bài 3.2',
      title: 'Lưu lượng & vận tốc trung bình từ phân bố vận tốc parabol trong ống',
      category: 'ch3', catLabel: 'Ch.3 Động học', level: 'th', isExam: false,
      points: 'Trung bình • Mục 4.1.3',
      statement: raw`
        <p>Nước chảy tầng trong ống tròn bán kính $R = 5\text{ cm}$ có phân bố vận tốc dạng parabol: $u(r) = u_{\max}\left(1 - \frac{r^2}{R^2}\right)$, với $u_{\max} = 2\text{ m/s}$.</p>
        <ol type="a">
          <li>Bằng tích phân $Q = \int_0^R u(r)\cdot 2\pi r\,dr$, chứng minh $V_{\text{tb}} = \frac{1}{2}u_{\max}$.</li>
          <li>Tính giá trị số của lưu lượng $Q$ (lít/s).</li>
        </ol>
      `,
      hint: raw`Chia tiết diện thành các vành khuyên đồng tâm diện tích $dA = 2\pi r\,dr$.`,
      checks: [
        { label: 'b) Vận tốc trung bình (m/s)', answer: 1, tol: 0.01, unit: 'm/s' },
        { label: 'b) Lưu lượng Q (lít/s)', answer: 7.85, tol: 0.05, unit: 'lít/s' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>a) $Q = \int_0^R u_{\max}\left(r - \frac{r^3}{R^2}\right)2\pi\,dr = 2\pi u_{\max}\left[\frac{r^2}{2} - \frac{r^4}{4R^2}\right]_0^R = \frac{1}{2}\pi R^2 u_{\max}$. Chia cho $A = \pi R^2 \Rightarrow \mathbf{V_{\text{tb}} = \frac{u_{\max}}{2}}$.</p>
            <p>b) $V_{\text{tb}} = 1\text{ m/s}$; $Q = \pi(0{,}05)^2 \times 1 = 0{,}007854\text{ m}^3/\text{s} \approx \mathbf{7{,}85\text{ lít/s}}$.</p>
          `
        }
      ],
      trap: raw`Phân biệt: trong <strong>ống tròn</strong> $V_{\text{tb}} = \frac{1}{2}u_{\max}$, còn giữa <strong>2 bản phẳng</strong> (Poiseuille 2D) $V_{\text{tb}} = \frac{2}{3}u_{\max}$!`
    },
    {
      id: 'p3_vdc',
      num: 'Bài 3.5',
      title: 'Tính độ xoáy & kiểm chứng định lý Stokes cho hoàn lưu Γ',
      category: 'ch3', catLabel: 'Ch.3 Động học', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • Mục 4.3',
      labHref: '#lab-flow2d',
      statement: raw`
        <p>Cho trường vận tốc 2D: $u = 2y^2$, $v = 3x$ (m/s). Xét miền hình vuông $S = [0; 2] \times [0; 2]$ (đơn vị m) có biên $C$ định hướng ngược chiều kim đồng hồ.</p>
        <ol type="a">
          <li>Tính độ xoáy $\zeta_z(x, y)$ và kiểm tra xem dòng có tồn tại hàm thế vận tốc $\phi$ không?</li>
          <li>Tính hoàn lưu $\Gamma = \oint_C (u\,dx + v\,dy)$ trực tiếp theo 4 cạnh hình vuông.</li>
          <li>Tính lại $\Gamma$ bằng định lý Stokes $\iint_S \zeta_z\,dx\,dy$ để kiểm chứng.</li>
        </ol>
      `,
      hint: raw`$\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 3 - 4y$. Khi đi dọc 4 cạnh, chú ý dấu của $dx$ trên cạnh trên ($2 \to 0$) và $dy$ trên cạnh trái ($2 \to 0$)!`,
      checks: [
        { label: 'a) ζ_z tại tâm (1; 1) (s⁻¹)', answer: -1, tol: 0.01, unit: 's⁻¹' },
        { label: 'b) Hoàn lưu Γ (m²/s)', answer: -4, tol: 0.05, unit: 'm²/s' }
      ],
      steps: [
        {
          title: 'Câu a — Độ xoáy ζ_z',
          body: raw`
            $$\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 3 - 4y$$
            <p>Vì $\zeta_z \nequiv 0$ nên dòng <strong>có xoáy</strong> → <strong>không tồn tại</strong> thế vận tốc $\phi$. (Tại $(1;1)$: $\zeta_z = -1\text{ s}^{-1}$. Tuy nhiên $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0$ nên vẫn tồn tại hàm dòng $\psi = \frac{2}{3}y^3 - \frac{3}{2}x^2$!)</p>
          `
        },
        {
          title: 'Câu b — Tích phân đường quanh 4 cạnh',
          body: raw`
            <ul>
              <li>Cạnh đáy ($y = 0, x: 0 \to 2$): $u = 0 \Rightarrow I_1 = 0$.</li>
              <li>Cạnh phải ($x = 2, y: 0 \to 2$): $v = 6 \Rightarrow I_2 = \int_0^2 6\,dy = +12$.</li>
              <li>Cạnh trên ($y = 2, x: 2 \to 0$): $u = 8 \Rightarrow I_3 = \int_2^0 8\,dx = -16$.</li>
              <li>Cạnh trái ($x = 0, y: 2 \to 0$): $v = 0 \Rightarrow I_4 = 0$.</li>
            </ul>
            <p>Tổng: $\Gamma = 0 + 12 - 16 + 0 = \mathbf{-4\text{ m}^2/\text{s}}$.</p>
          `
        },
        {
          title: 'Câu c — Kiểm chứng bằng Stokes',
          body: raw`
            $$\Gamma = \int_0^2 dx \int_0^2 (3 - 4y)\,dy = 2\left[3y - 2y^2\right]_0^2 = 2(6 - 8) = \mathbf{-4\text{ m}^2/\text{s}} \;\; (\text{khớp tuyệt đối!})$$
          `
        }
      ],
      trap: raw`Chiều dương của định lý Stokes là <strong>ngược chiều kim đồng hồ</strong> — nếu đi cùng chiều kim đồng hồ, $\Gamma$ đổi dấu thành $+4$.`
    },

    /* ===================== CHƯƠNG 4 (NB, TH, VDC — cộng p6, p7 = 5 bài!) ===================== */
    {
      id: 'p4_nb',
      num: 'Bài 4.1',
      title: 'Ống Pitot đo vận tốc & Lỗ thoát Torricelli',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli', level: 'nb', isExam: false,
      points: 'Cơ bản • Mục 4.4',
      statement: raw`
        <ol type="a">
          <li>Đặt một ống Pitot hướng ngược dòng trong kênh nước hở, thấy mực nước trong ống dâng cao hơn mặt thoáng kênh một đoạn $\Delta h = 45\text{ cm}$. Tính vận tốc dòng chảy $V$ và áp suất động $\Delta p$.</li>
          <li>Một bể nước hở rất lớn có lỗ tròn nhỏ đường kính $d = 4\text{ cm}$ nằm ở độ sâu $h = 4\text{ m}$ dưới mặt thoáng. Bỏ qua ma sát, tính vận tốc phun $V_t$ và lưu lượng $Q$ (lít/s).</li>
        </ol>
      `,
      hint: raw`Cả hai câu đều dùng $V = \sqrt{2gh}$ (từ Bernoulli)!`,
      checks: [
        { label: 'a) Vận tốc V (m/s)', answer: 2.97, tol: 0.02, unit: 'm/s' },
        { label: 'b) Lưu lượng Q (lít/s)', answer: 11.13, tol: 0.1, unit: 'lít/s' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>a) $V = \sqrt{2 g \Delta h} = \sqrt{2 \times 9{,}81 \times 0{,}45} \approx \mathbf{2{,}97\text{ m/s}}$; $\Delta p = \frac{1}{2}\rho V^2 = \rho g \Delta h = \mathbf{4414{,}5\text{ Pa}}$.</p>
            <p>b) $V_t = \sqrt{2 \times 9{,}81 \times 4} \approx \mathbf{8{,}86\text{ m/s}}$; $Q = \frac{\pi(0{,}04)^2}{4}\times 8{,}859 \approx 0{,}01113\text{ m}^3/\text{s} \approx \mathbf{11{,}13\text{ lít/s}}$.</p>
          `
        }
      ],
      trap: raw`Khi đo bằng ống Pitot trong kênh hở, $\Delta h$ tính từ <em>mặt thoáng kênh</em>, không phải từ vị trí đặt mũi ống!`
    },
    {
      id: 'p4_th',
      num: 'Bài 4.2',
      title: 'Ống mở rộng nằm ngang — Tính áp suất, HGL và EGL',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli', level: 'th', isExam: false,
      points: 'Trung bình • Mục 4.4',
      labHref: '#lab-venturi',
      statement: raw`
        <p>Nước chảy ổn định, lý tưởng qua đoạn ống tròn nằm ngang ($z_1 = z_2 = 0$) mở rộng từ $D_1 = 10\text{ cm}$ sang $D_2 = 20\text{ cm}$. Tại mặt cắt (1), $V_1 = 4\text{ m/s}$ và áp suất dư $p_1 = 50\text{ kPa}$. Tính $V_2$, áp suất dư $p_2$ và cao độ các đường đo áp $\text{HGL}_1, \text{HGL}_2$ và đường năng $\text{EGL}$.</p>
      `,
      hint: raw`Ống mở rộng nên vận tốc <em>giảm</em> 4 lần → áp suất $p_2$ <em>tăng</em>! Với dòng lý tưởng, $\text{EGL}_1 = \text{EGL}_2$.`,
      checks: [
        { label: 'Vận tốc V₂ (m/s)', answer: 1, tol: 0.01, unit: 'm/s' },
        { label: 'Áp suất dư p₂ (kPa)', answer: 57.5, tol: 0.1, unit: 'kPa' },
        { label: 'Cao độ EGL (m)', answer: 5.91, tol: 0.02, unit: 'm' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>$V_2 = V_1(D_1/D_2)^2 = 4 \times (1/2)^2 = \mathbf{1\text{ m/s}}$.</p>
            <p>Bernoulli ($z_1 = z_2$): $p_2 = p_1 + \frac{1}{2}\rho(V_1^2 - V_2^2) = 50\,000 + 500(16 - 1) = \mathbf{57\,500\text{ Pa}} = \mathbf{57{,}5\text{ kPa}}$.</p>
            <p>$\text{HGL}_1 = \frac{50\,000}{9810} \approx \mathbf{5{,}10\text{ m}}$; &nbsp;$\text{HGL}_2 = \frac{57\,500}{9810} \approx \mathbf{5{,}86\text{ m}}$; &nbsp;$\text{EGL} = 5{,}097 + \frac{4^2}{19{,}62} \approx \mathbf{5{,}91\text{ m}}$.</p>
          `
        }
      ],
      trap: raw`Khi ống mở rộng, $\text{HGL}$ <strong>đi lên</strong> dù nước chảy từ trái sang phải (vì động năng chuyển thành áp năng), còn $\text{EGL}$ nằm ngang!`
    },
    {
      id: 'p4_vdc',
      num: 'Bài 4.5',
      title: 'Phương trình năng lượng có bơm, tổn thất cột áp & hiệu suất',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §3.6',
      statement: raw`
        <p>Một máy bơm hút nước từ bể thấp ($z_1 = 0$) bơm lên bể cao ($z_2 = 15\text{ m}$) với lưu lượng $Q = 20\text{ lít/s}$ qua đường ống đường kính $d = 10\text{ cm}$. Cả hai bể đều lớn và hở ra khí quyển; tổng tổn thất cột áp trên toàn tuyến là $h_w = 3{,}5\text{ m}$ (lấy $\alpha = 1$).</p>
        <ol type="a">
          <li>Nếu đầu ống xả ngập trong bể cao (mặt thoáng bể cao ở $z_2 = 15\text{ m}$), tính cột áp bơm $h_p$ và công suất điện cần cấp cho bơm biết hiệu suất $\eta = 80\%$.</li>
          <li>Nếu đầu ống xả đặt cao $z_2 = 15\text{ m}$ và phun thành <strong>tia tự do</strong> ra không khí (không xả ngập), cột áp bơm $h_p'$ phải bằng bao nhiêu?</li>
        </ol>
      `,
      hint: raw`Viết PT năng lượng $z_1 + \frac{p_1}{\gamma} + \frac{V_1^2}{2g} + h_p = z_2 + \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + h_w$. Công suất điện $N_{\text{điện}} = \frac{\rho g Q h_p}{\eta}$.`,
      checks: [
        { label: 'a) Cột áp bơm h_p (m)', answer: 18.5, tol: 0.05, unit: 'm' },
        { label: 'a) Công suất điện (W)', answer: 4537, tol: 20, unit: 'W' },
        { label: 'b) Cột áp h_p′ tia tự do (m)', answer: 18.83, tol: 0.02, unit: 'm' }
      ],
      steps: [
        {
          title: 'Câu a — Xả ngập trong bể cao',
          body: raw`
            <p>Chọn (1) trên mặt thoáng bể thấp, (2) trên mặt thoáng bể cao: $p_1 = p_2 = 0$ (dư), $V_1 \approx V_2 \approx 0$.</p>
            $$h_p = (z_2 - z_1) + h_w = 15 + 3{,}5 = \mathbf{18{,}5\text{ m}}$$
            <p>Công suất hữu ích: $N_{\text{hi}} = \rho g Q h_p = 1000 \times 9{,}81 \times 0{,}02 \times 18{,}5 = 3629{,}7\text{ W}$.</p>
            $$N_{\text{điện}} = \frac{N_{\text{hi}}}{\eta} = \frac{3629{,}7}{0{,}80} \approx \mathbf{4537\text{ W}} \approx \mathbf{4{,}54\text{ kW}}$$
          `
        },
        {
          title: 'Câu b — Xả thành tia tự do',
          body: raw`
            <p>Chọn (2) ngay miệng ống phun: $p_2 = 0$ (dư), nhưng $V_2 = \frac{Q}{\pi d^2/4} = \frac{0{,}02}{\pi(0{,}05)^2} \approx 2{,}546\text{ m/s}$.</p>
            $$h_p' = 15 + 3{,}5 + \frac{2{,}546^2}{2 \times 9{,}81} = 18{,}5 + 0{,}331 \approx \mathbf{18{,}83\text{ m}}$$
          `
        }
      ],
      trap: raw`Luôn đặt $h_p$ ở <strong>vế thượng lưu (1)</strong> và tổn thất $h_w$ ở <strong>vế hạ lưu (2)</strong>; khi đổi sang công suất điện phải <em>chia</em> cho $\eta$ (vì $N_{\text{điện}} \gt N_{\text{hi}}$)!`
    },

    /* ===================== CHƯƠNG 5 (NB, TH, VD2, VDC1, VDC2 — cộng p9 = 6 bài!) ===================== */
    {
      id: 'p5_nb',
      num: 'Bài 5.1',
      title: 'Kiểm tra số Froude, đặt điều kiện biên & điều kiện CFL',
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'nb', isExam: false,
      points: 'Cơ bản • Saint-Venant & CFL',
      labHref: '#lab-svfdm',
      statement: raw`
        <p>Một đoạn kênh chữ nhật rộng có độ sâu dòng chảy lớn nhất $h = 4\text{ m}$ và vận tốc dòng lớn nhất $u = 2\text{ m/s}$. Ta dùng sơ đồ sai phân hữu hạn <strong>hiện</strong> (Lax–Friedrichs) với bước lưới không gian $\Delta x = 100\text{ m}$ để giải hệ Saint-Venant 1D.</p>
        <ol type="a">
          <li>Tính tốc độ sóng trọng lực $c = \sqrt{gh}$ và số Froude $Fr$. Dòng là chảy êm hay chảy xiết? Cần bao nhiêu điều kiện biên ở thượng lưu và hạ lưu?</li>
          <li>Tính bước thời gian lớn nhất $\Delta t_{\max}$ để thỏa mãn điều kiện ổn định CFL ($Cr \le 1$).</li>
        </ol>
      `,
      hint: raw`$c = \sqrt{gh}$; $Fr = u/c$; $\Delta t_{\max} = \frac{\Delta x}{|u| + c}$.`,
      checks: [
        { label: 'a) Tốc độ sóng c (m/s)', answer: 6.26, tol: 0.02, unit: 'm/s' },
        { label: 'a) Số Froude Fr', answer: 0.319, tol: 0.01, unit: '' },
        { label: 'b) Δt_max (s)', answer: 12.10, tol: 0.1, unit: 's' }
      ],
      steps: [
        {
          title: 'Lời giải',
          body: raw`
            <p>a) $c = \sqrt{9{,}81 \times 4} = \sqrt{39{,}24} \approx \mathbf{6{,}264\text{ m/s}}$. Số Froude: $Fr = \frac{2}{6{,}264} \approx \mathbf{0{,}319} \lt 1$ → dòng <strong>chảy êm (subcritical)</strong>. Do đó cần <strong>1 điều kiện biên thượng lưu</strong> và <strong>1 điều kiện biên hạ lưu</strong>.</p>
            <p>b) Điều kiện CFL: $\Delta t_{\max} = \frac{\Delta x}{|u| + c} = \frac{100}{2 + 6{,}264} \approx \mathbf{12{,}10\text{ s}}$. (Thực tế nên chọn $\Delta t \approx 10\text{ s}$ cho an toàn.)</p>
          `
        }
      ],
      trap: raw`Đừng quên cộng $|u|$ vào $c$! Nhiều bạn chỉ viết $\Delta x / \sqrt{gh}$ (hoặc $\Delta x / |u|$) sẽ cho $\Delta t_{\max}$ quá lớn gây nổ sơ đồ!`
    },
    {
      id: 'p5_th',
      num: 'Bài 5.2',
      title: 'Phân tách Reynolds & tính ứng suất rối từ chuỗi số liệu đo',
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'th', isExam: false,
      points: 'Trung bình • Slide p.15–18',
      statement: raw`
        <p>Thiết bị đo vận tốc tức thời tại một điểm trong sông ($\rho = 1000\text{ kg/m}^3$) ghi được 5 mẫu cách đều nhau (m/s):</p>
        <ul>
          <li>$u = [1{,}8;\; 2{,}2;\; 1{,}9;\; 2{,}3;\; 1{,}8]$</li>
          <li>$w = [0{,}2;\; -0{,}1;\; 0{,}1;\; -0{,}2;\; 0{,}0]$</li>
        </ul>
        <ol type="a">
          <li>Tính vận tốc trung bình $\bar{u}, \bar{w}$ và lập bảng thành phần dao động $u', w'$. Kiểm tra $\overline{u'} = \overline{w'} = 0$.</li>
          <li>Tính ứng suất tiếp Reynolds $\tau_{xz}^R = -\rho\overline{u'w'}$ và ứng suất pháp Reynolds $\tau_{xx}^R = -\rho\overline{u'^2}$.</li>
        </ol>
      `,
      hint: raw`$u'_k = u_k - \bar{u}$; $\overline{u'w'} = \frac{1}{5}\sum u'_k w'_k$. Chú ý dấu trừ trước $\rho$ trong $-\rho\overline{u'w'}$!`,
      checks: [
        { label: 'a) ū (m/s)', answer: 2, tol: 0.01, unit: 'm/s' },
        { label: 'b) τ_xz^R (Pa)', answer: 26, tol: 0.2, unit: 'Pa' },
        { label: 'b) τ_xx^R (Pa)', answer: -44, tol: 0.2, unit: 'Pa' }
      ],
      steps: [
        {
          title: 'Câu a — Giá trị trung bình & dao động',
          body: raw`
            <p>$\bar{u} = \frac{1{,}8+2{,}2+1{,}9+2{,}3+1{,}8}{5} = \frac{10}{5} = \mathbf{2{,}0\text{ m/s}}$; &nbsp;$\bar{w} = \frac{0{,}2-0{,}1+0{,}1-0{,}2+0}{5} = \mathbf{0{,}0\text{ m/s}}$.</p>
            <p>$u' = [-0{,}2;\; +0{,}2;\; -0{,}1;\; +0{,}3;\; -0{,}2]$ (tổng $= 0$); &nbsp;$w' = [+0{,}2;\; -0{,}1;\; +0{,}1;\; -0{,}2;\; 0]$ (tổng $= 0$).</p>
          `
        },
        {
          title: 'Câu b — Ứng suất Reynolds',
          body: raw`
            <p>$u'w' = [-0{,}04;\; -0{,}02;\; -0{,}01;\; -0{,}06;\; 0] \Rightarrow \overline{u'w'} = \frac{-0{,}13}{5} = -0{,}026\text{ m}^2/\text{s}^2$.</p>
            <p>$u'^2 = [0{,}04;\; 0{,}04;\; 0{,}01;\; 0{,}09;\; 0{,}04] \Rightarrow \overline{u'^2} = \frac{0{,}22}{5} = 0{,}044\text{ m}^2/\text{s}^2$.</p>
            $$\tau_{xz}^R = -1000(-0{,}026) = \mathbf{+26\text{ Pa}}, \qquad \tau_{xx}^R = -1000(0{,}044) = \mathbf{-44\text{ Pa}}$$
            <p><em>Nhận xét:</em> Dù $\overline{u'} = \overline{w'} = 0$, trung bình tích $\overline{u'w'} \neq 0$ (và lớn gấp hàng trăm lần ứng suất nhớt phân tử trong sông!).</p>
          `
        }
      ],
      trap: raw`Đừng nhầm $\overline{u'w'} = \overline{u'}\cdot\overline{w'} = 0$ — phải nhân từng cặp trước rồi mới lấy trung bình!`
    },
    {
      id: 'p5_vd2',
      num: 'Bài 5.4',
      title: 'Tính tay 1 bước sai phân hữu hạn Saint-Venant 1D (Lax–Friedrichs)',
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'vd', isExam: false,
      points: 'Vận dụng • FDM Saint-Venant',
      labHref: '#lab-svfdm',
      statement: raw`
        <p>Xét hệ Saint-Venant 1D dạng bảo toàn trên kênh chữ nhật nằm ngang, bỏ qua ma sát ($S_0 = S_f = 0$): $\frac{\partial h}{\partial t} + \frac{\partial q}{\partial x} = 0$ và $\frac{\partial q}{\partial t} + \frac{\partial F}{\partial x} = 0$ với $q = hu$, $F = \frac{q^2}{h} + \frac{1}{2}gh^2$. Dùng lưới $\Delta x = 100\text{ m}$, $\Delta t = 10\text{ s}$. Tại thời điểm $t^n$, biết giá trị ở 3 nút liên tiếp:</p>
        <div class="table-wrap" style="max-width:440px;margin:8px auto">
          <table>
            <thead><tr><th>Nút</th><th>$i - 1$</th><th>$i$</th><th>$i + 1$</th></tr></thead>
            <tbody>
              <tr><td>$h^n$ (m)</td><td>4,2</td><td>4,0</td><td>3,6</td></tr>
              <tr><td>$u^n$ (m/s)</td><td>1,6</td><td>1,5</td><td>1,2</td></tr>
            </tbody>
          </table>
        </div>
        <ol type="a">
          <li>Kiểm tra điều kiện ổn định CFL ($Cr \le 1$) tại nút có vận tốc sóng lớn nhất ($i - 1$).</li>
          <li>Dùng sơ đồ <strong>Lax–Friedrichs</strong>, tính độ sâu $h_i^{n+1}$, lưu lượng đơn vị $q_i^{n+1}$ và vận tốc $u_i^{n+1} = q_i^{n+1}/h_i^{n+1}$.</li>
          <li>So sánh $h_i^{n+1}$ vừa tìm với giá trị nếu tính bằng sơ đồ FTCS.</li>
        </ol>
      `,
      hint: raw`Tính $q_{i-1}^n, q_{i+1}^n$ và $F_{i-1}^n, F_{i+1}^n$, rồi thay vào $h_i^{n+1} = \frac{h_{i+1}^n + h_{i-1}^n}{2} - \frac{\Delta t}{2\Delta x}(q_{i+1}^n - q_{i-1}^n)$ (với $\frac{\Delta t}{2\Delta x} = \frac{10}{200} = 0{,}05$).`,
      checks: [
        { label: 'a) Số Courant Cr', answer: 0.802, tol: 0.01, unit: '' },
        { label: 'b) $h_i^{n+1}$ Lax–Friedrichs (m)', answer: 4.02, tol: 0.01, unit: 'm' },
        { label: 'b) $q_i^{n+1}$ (m²/s)', answer: 6.946, tol: 0.02, unit: 'm²/s' },
        { label: 'c) $h_i^{n+1}$ FTCS (m)', answer: 4.12, tol: 0.01, unit: 'm' }
      ],
      steps: [
        {
          title: 'Câu a — Kiểm tra điều kiện CFL',
          body: raw`
            <p>Tại nút $i - 1$: $c = \sqrt{9{,}81 \times 4{,}2} \approx 6{,}419\text{ m/s}$.</p>
            $$Cr = \frac{(1{,}6 + 6{,}419) \times 10}{100} \approx \mathbf{0{,}802} \le 1 \;\Longrightarrow\; \text{thỏa mãn CFL!}$$
          `
        },
        {
          title: 'Câu b — Tính $h_i^{n+1}, q_i^{n+1}, u_i^{n+1}$ bằng Lax–Friedrichs',
          body: raw`
            <p>Lưu lượng đơn vị: $q_{i-1}^n = 4{,}2 \times 1{,}6 = 6{,}72\text{ m}^2/\text{s}$; &nbsp;$q_{i+1}^n = 3{,}6 \times 1{,}2 = 4{,}32\text{ m}^2/\text{s}$. Tỷ số $\frac{\Delta t}{2\Delta x} = \frac{10}{200} = 0{,}05\text{ s/m}$.</p>
            $$h_i^{n+1} = \frac{3{,}6 + 4{,}2}{2} - 0{,}05(4{,}32 - 6{,}72) = 3{,}90 + 0{,}12 = \mathbf{4{,}02\text{ m}}$$
            <p>Thông lượng động lượng $F = q u + \frac{1}{2}g h^2$:</p>
            <ul>
              <li>$F_{i-1}^n = 6{,}72(1{,}6) + 0{,}5(9{,}81)(4{,}2)^2 = 10{,}752 + 86{,}5242 = 97{,}2762\text{ m}^3/\text{s}^2$.</li>
              <li>$F_{i+1}^n = 4{,}32(1{,}2) + 0{,}5(9{,}81)(3{,}6)^2 = 5{,}184 + 63{,}5688 = 68{,}7528\text{ m}^3/\text{s}^2$.</li>
            </ul>
            $$q_i^{n+1} = \frac{4{,}32 + 6{,}72}{2} - 0{,}05(68{,}7528 - 97{,}2762) = 5{,}52 + 1{,}4262 \approx \mathbf{6{,}946\text{ m}^2/\text{s}}$$
            $$u_i^{n+1} = \frac{6{,}9462}{4{,}02} \approx \mathbf{1{,}728\text{ m/s}}$$
          `
        },
        {
          title: 'Câu c — So sánh với FTCS',
          body: raw`
            <p>FTCS giữ nguyên $h_i^n = 4{,}0\text{ m}$: $h_i^{n+1} = 4{,}0 - 0{,}05(4{,}32 - 6{,}72) = \mathbf{4{,}12\text{ m}}$ (cao hơn $0{,}10\text{ m}$ vì không bị làm trơn bởi phép trung bình $\frac{h_{i+1}^n + h_{i-1}^n}{2} = 3{,}90\text{ m}$ — chính phần chênh lệch $-0{,}10\text{ m}$ này là <em>khuếch tán số</em> giúp Lax–Friedrichs ổn định!).</p>
          `
        }
      ],
      trap: raw`Chú ý thứ tự <strong>$q_{i+1} - q_{i-1}$</strong> (phải trừ trái) và dấu trừ trước $\frac{\Delta t}{2\Delta x}$. Kiểm tra trực giác: lưu lượng vào ($6{,}72$) lớn hơn ra ($4{,}32$) → nước dâng lên ($4{,}0 \to 4{,}02\text{ m}$, hợp lý!).`
    },
    {
      id: 'p5_vdc1',
      num: 'Bài 5.5',
      title: 'Rút gọn Navier–Stokes: Màng chất lỏng chảy trên mặt nghiêng',
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §4.10',
      statement: raw`
        <p>Một lớp dầu mỏng dày đều $\delta = 4\text{ mm}$ ($\rho = 900\text{ kg/m}^3$, $\mu = 0{,}1\text{ Pa}\cdot\text{s}$) chảy tầng, ổn định, phát triển đầy đủ xuống một mặt phẳng nghiêng góc $\theta = 30^\circ$ so với phương ngang. Đặt trục $Ox$ dọc theo mặt phẳng nghiêng hướng xuống dưới, trục $Oy$ vuông góc mặt phẳng hướng lên ($y = 0$ tại đáy rắn, $y = \delta$ tại mặt thoáng hở ra khí quyển nên $\frac{\partial p}{\partial x} = 0$ và ứng suất cắt mặt thoáng $\tau(\delta) = 0$).</p>
        <ol type="a">
          <li>Từ PT liên tục và Navier–Stokes trục $Ox$ (có thành phần trọng lực $g_x = +g\sin\theta$), chứng minh $u(y) = \frac{\rho g\sin\theta}{2\mu}(2\delta y - y^2)$.</li>
          <li>Tính vận tốc cực đại $u_{\max}$ tại mặt thoáng và ứng suất cắt tại đáy $\tau_w$.</li>
        </ol>
      `,
      hint: raw`Rút gọn N–S trục $Ox$ còn $0 = \rho g\sin\theta + \mu\frac{d^2 u}{dy^2}$. Tích phân 2 lần và áp 2 ĐK biên: (1) $\left.\frac{du}{dy}\right|_{y=\delta} = 0$; (2) $u(0) = 0$.`,
      checks: [
        { label: 'b) u_max tại mặt thoáng (m/s)', answer: 0.353, tol: 0.005, unit: 'm/s' },
        { label: 'b) Ứng suất đáy τ_w (Pa)', answer: 17.66, tol: 0.05, unit: 'Pa' }
      ],
      steps: [
        {
          title: 'Câu a — Thiết lập u(y) từ Navier–Stokes',
          body: raw`
            <p>Vì $v = w = 0$, PT liên tục cho $\frac{\partial u}{\partial x} = 0 \Rightarrow u = u(y)$. Dòng ổn định ($\partial/\partial t = 0$), $\partial p/\partial x = 0$, N–S trục $Ox$ còn:</p>
            $$0 = \rho g\sin\theta + \mu\frac{d^2 u}{dy^2} \;\Longrightarrow\; \frac{d^2 u}{dy^2} = -\frac{\rho g\sin\theta}{\mu}$$
            <p>Tích phân lần 1: $\frac{du}{dy} = -\frac{\rho g\sin\theta}{\mu}y + C_1$. Do $\tau(\delta) = \mu\left.\frac{du}{dy}\right|_\delta = 0 \Rightarrow C_1 = \frac{\rho g\sin\theta}{\mu}\delta$.</p>
            <p>Tích phân lần 2: $u(y) = \frac{\rho g\sin\theta}{\mu}\left(\delta y - \frac{y^2}{2}\right) + C_2$. Do $u(0) = 0 \Rightarrow C_2 = 0 \Rightarrow \mathbf{u(y) = \frac{\rho g\sin\theta}{2\mu}(2\delta y - y^2)}$.</p>
          `
        },
        {
          title: 'Câu b — Thay số',
          body: raw`
            $$u_{\max} = u(\delta) = \frac{\rho g\sin 30^\circ\,\delta^2}{2\mu} = \frac{900 \times 9{,}81 \times 0{,}5 \times (0{,}004)^2}{2 \times 0{,}1} \approx \mathbf{0{,}353\text{ m/s}}$$
            $$\tau_w = \mu\left.\frac{du}{dy}\right|_{y=0} = \rho g \delta \sin 30^\circ = 900 \times 9{,}81 \times 0{,}004 \times 0{,}5 = \mathbf{17{,}658\text{ Pa}}$$
          `
        }
      ],
      trap: raw`Khác với Poiseuille (có 2 thành rắn $u = 0$), mặt thoáng hở có điều kiện biên loại Neumann (<strong>ứng suất bằng 0</strong>: $du/dy = 0$), nên vận tốc đạt cực đại ngay tại $y = \delta$!`
    },
    {
      id: 'p5_vdc2',
      num: 'Bài 5.6',
      title: 'Rời rạc hóa & giải phương trình sơ đồ ẩn 4 điểm Preissmann',
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • Preissmann FDM',
      labHref: '#lab-svfdm',
      statement: raw`
        <p>Áp dụng sơ đồ ẩn 4 điểm <strong>Preissmann</strong> với trọng số $\theta = 0{,}6$, $\Delta x = 200\text{ m}$, $\Delta t = 20\text{ s}$ cho phương trình liên tục Saint-Venant 1D $\frac{\partial h}{\partial t} + \frac{\partial q}{\partial x} = 0$ trên ô lưới $[i, i+1]$.</p>
        <ol type="a">
          <li>Viết phương trình đại số tuyến tính dạng tổng quát $a_1 h_i^{n+1} + a_2 h_{i+1}^{n+1} + b_1 q_i^{n+1} + b_2 q_{i+1}^{n+1} = R$ và tính các hệ số $a_1, b_2$.</li>
          <li>Biết tại $t^n$: $h_i^n = 3{,}0\text{ m}$, $h_{i+1}^n = 2{,}8\text{ m}$, $q_i^n = 5{,}0\text{ m}^2/\text{s}$, $q_{i+1}^n = 4{,}6\text{ m}^2/\text{s}$. Trong một bước lặp giải hệ tại $t^{n+1}$, biết $h_i^{n+1} = 3{,}10\text{ m}$, $q_i^{n+1} = 5{,}8\text{ m}^2/\text{s}$, $q_{i+1}^{n+1} = 4{,}8\text{ m}^2/\text{s}$. Tính $h_{i+1}^{n+1}$.</li>
        </ol>
      `,
      hint: raw`Thay $\frac{\partial h}{\partial t} \approx \frac{h_{i+1}^{n+1}+h_i^{n+1}-h_{i+1}^n-h_i^n}{2\Delta t}$ và $\frac{\partial q}{\partial x} \approx \theta\frac{q_{i+1}^{n+1}-q_i^{n+1}}{\Delta x} + (1-\theta)\frac{q_{i+1}^n - q_i^n}{\Delta x}$, rồi chuyển toàn bộ các đại lượng tầng $n$ sang vế phải!`,
      checks: [
        { label: 'a) Hệ số a₁ (s⁻¹)', answer: 0.025, tol: 0.0005, unit: 's⁻¹' },
        { label: 'a) Hệ số b₂ (m⁻¹)', answer: 0.003, tol: 0.0002, unit: 'm⁻¹' },
        { label: 'b) Độ sâu $h_{i+1}^{n+1}$ (m)', answer: 2.852, tol: 0.005, unit: 'm' }
      ],
      steps: [
        {
          title: 'Câu a — Phương trình đại số Preissmann',
          body: raw`
            $$\frac{h_i^{n+1} + h_{i+1}^{n+1} - h_i^n - h_{i+1}^n}{2\Delta t} + \theta\frac{q_{i+1}^{n+1} - q_i^{n+1}}{\Delta x} + (1 - \theta)\frac{q_{i+1}^n - q_i^n}{\Delta x} = 0$$
            <p>Chuyển các số hạng đã biết (tầng $n$) sang vế phải:</p>
            $$\frac{1}{2\Delta t}h_i^{n+1} + \frac{1}{2\Delta t}h_{i+1}^{n+1} - \frac{\theta}{\Delta x}q_i^{n+1} + \frac{\theta}{\Delta x}q_{i+1}^{n+1} = \frac{h_i^n + h_{i+1}^n}{2\Delta t} - \frac{1-\theta}{\Delta x}(q_{i+1}^n - q_i^n)$$
            <p>Thay $\Delta t = 20\text{ s}, \Delta x = 200\text{ m}, \theta = 0{,}6$:</p>
            $$a_1 = a_2 = \frac{1}{40} = \mathbf{0{,}025\text{ s}^{-1}}, \qquad b_1 = -\frac{0{,}6}{200} = -0{,}003\text{ m}^{-1}, \qquad b_2 = \mathbf{+0{,}003\text{ m}^{-1}}$$
          `
        },
        {
          title: 'Câu b — Tính $h_{i+1}^{n+1}$',
          body: raw`
            <p>Vế phải: $R = 0{,}025(3{,}0 + 2{,}8) - \frac{0{,}4}{200}(4{,}6 - 5{,}0) = 0{,}145 + 0{,}0008 = 0{,}1458\text{ m/s}$.</p>
            <p>Thay $h_i^{n+1} = 3{,}10$, $q_i^{n+1} = 5{,}8$, $q_{i+1}^{n+1} = 4{,}8$:</p>
            $$0{,}025(3{,}10 + h_{i+1}^{n+1}) + 0{,}003(4{,}8 - 5{,}8) = 0{,}1458 \;\Longrightarrow\; 0{,}025(3{,}10 + h_{i+1}^{n+1}) = 0{,}1488$$
            $$3{,}10 + h_{i+1}^{n+1} = \frac{0{,}1488}{0{,}025} = 5{,}952 \;\Longrightarrow\; h_{i+1}^{n+1} = \mathbf{2{,}852\text{ m}}$$
          `
        }
      ],
      trap: raw`Để ý dấu: $\theta\frac{q_{i+1}^{n+1} - q_i^{n+1}}{\Delta x}$ cho $b_1 \lt 0$ và $b_2 \gt 0$; và ở thực tế, $h_i^{n+1}, h_{i+1}^{n+1}, q_i^{n+1}, q_{i+1}^{n+1}$ được giải <em>đồng thời</em> cùng PT động lượng qua ma trận dải!`
    },

    /* ===================== ENTHALPY (NB, TH, VD, VDC — White §3.6 & §4.5) ===================== */
    {
      id: 'p4_e_nb',
      num: 'Bài 4.E1',
      title: 'Tính & đổi các loại Enthalpy (tĩnh, hãm, toàn phần, cột áp)',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli & Enthalpy', level: 'nb', isExam: false,
      points: 'Cơ bản • White §1.6, §3.6',
      labHref: '#ch4-enthalpy',
      statement: raw`
        <ol type="a">
          <li>Một dòng không khí lý tưởng ($c_p = 1005\text{ J/(kg}\cdot\text{K)}$, $c_v = 718\text{ J/(kg}\cdot\text{K)}$, $R = 287\text{ J/(kg}\cdot\text{K)}$) chảy ở nhiệt độ $T = 300\text{ K}$ với vận tốc $V = 200\text{ m/s}$ (lấy mốc $h = 0$ tại $0\text{ K}$). Tính enthalpy tĩnh $h$, enthalpy hãm $h_0$ (theo kJ/kg) và nhiệt độ hãm $T_0$ (K).</li>
          <li>Một dòng nước ($\rho = 1000\text{ kg/m}^3$) có nội năng riêng $\hat{u} = 84\,000\text{ J/kg}$, áp suất $p = 300\,000\text{ Pa}$, vận tốc $V = 10\text{ m/s}$ ở cao trình $z = 20\text{ m}$. Tính $h$, $h_0$ và $h_t^* = h_0 + gz$ (J/kg).</li>
        </ol>
      `,
      hint: raw`Khí lý tưởng: $h = c_p T$, $h_0 = h + V^2/2$, $T_0 = h_0/c_p$ (nhớ đổi $1\text{ kJ/kg} = 1000\text{ J/kg}$!). Nước: $h = \hat{u} + p/\rho$, $h_0 = h + V^2/2$, $h_t^* = h_0 + gz$.`,
      checks: [
        { label: 'a) Enthalpy tĩnh $h$ (kJ/kg)', answer: 301.5, tol: 0.2, unit: 'kJ/kg' },
        { label: 'a) Enthalpy hãm $h_0$ (kJ/kg)', answer: 321.5, tol: 0.2, unit: 'kJ/kg' },
        { label: 'a) Nhiệt độ hãm $T_0$ (K)', answer: 319.9, tol: 0.1, unit: 'K' },
        { label: 'b) Nước $h_t^* = h_0 + gz$ (J/kg)', answer: 84546.2, tol: 5, unit: 'J/kg' }
      ],
      steps: [
        {
          title: 'Câu a — Không khí lý tưởng',
          body: raw`
            $$h = c_p T = 1005 \times 300 = 301\,500\text{ J/kg} = \mathbf{301{,}5\text{ kJ/kg}}$$
            <p>Động năng riêng: $\frac{V^2}{2} = \frac{200^2}{2} = 20\,000\text{ J/kg} = 20\text{ kJ/kg}$.</p>
            $$h_0 = h + \frac{V^2}{2} = 301{,}5 + 20 = \mathbf{321{,}5\text{ kJ/kg}}, \qquad T_0 = \frac{h_0}{c_p} = \frac{321\,500}{1005} \approx \mathbf{319{,}90\text{ K}}$$
          `
        },
        {
          title: 'Câu b — Nước không nén được',
          body: raw`
            $$h = \hat{u} + \frac{p}{\rho} = 84\,000 + \frac{300\,000}{1000} = 84\,000 + 300 = \mathbf{84\,300\text{ J/kg}}$$
            $$h_0 = 84\,300 + \frac{10^2}{2} = \mathbf{84\,350\text{ J/kg}}, \qquad h_t^* = 84\,350 + 9{,}81 \times 20 = \mathbf{84\,546{,}2\text{ J/kg}}$$
          `
        }
      ],
      trap: raw`<strong>Bẫy đổi đơn vị:</strong> $\frac{V^2}{2}$ có đơn vị $\text{m}^2/\text{s}^2 = \mathbf{\text{J/kg}}$ (KHÔNG phải kJ/kg!). Khi cộng vào $h$ tính bằng kJ/kg, phải chia cho $1000$!`
    },
    {
      id: 'p4_e_th',
      num: 'Bài 4.E2',
      title: 'So sánh Δh & công suất trục: Bơm nước đẳng nhiệt vs Máy nén khí',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli & Enthalpy', level: 'th', isExam: false,
      points: 'Trung bình • White §3.6',
      labHref: '#ch4-enthalpy',
      statement: raw`
        <p>Sử dụng phương trình năng lượng ổn định $\dot{Q} - \dot{W}_s = \dot{m}(h_2 - h_1)$ (bỏ qua thay đổi động năng, thế năng và tổn thất nhiệt $\dot{Q} = 0$):</p>
        <ol type="a">
          <li>Một máy bơm nước ($\rho = 1000\text{ kg/m}^3$) tăng áp suất từ $p_1 = 100\text{ kPa}$ lên $p_2 = 600\text{ kPa}$ ở nhiệt độ không đổi ($T_1 = T_2$), lưu lượng khối $\dot{m} = 20\text{ kg/s}$. Tính $\Delta h = h_2 - h_1$ (J/kg) và độ lớn công suất trục $|\dot{W}_s|$ (W).</li>
          <li>Một máy nén khí lý tưởng ($c_p = 1005$, $c_v = 718\text{ J/(kg}\cdot\text{K)}$) nén đoạn nhiệt không khí với $\dot{m} = 0{,}5\text{ kg/s}$ từ $T_1 = 300\text{ K}$ lên $T_2 = 460\text{ K}$. Tính $\Delta\hat{u}$, $\Delta h$ (kJ/kg) và $|\dot{W}_s|$ (kW).</li>
        </ol>
      `,
      hint: raw`• Bơm nước đẳng nhiệt: $\Delta h = c\Delta T + \frac{\Delta p}{\rho} = \frac{p_2 - p_1}{\rho}$ (không bằng 0!).<br>• Máy nén khí lý tưởng: $\Delta h = c_p(T_2 - T_1)$, $\Delta\hat{u} = c_v(T_2 - T_1)$.`,
      checks: [
        { label: 'a) Δh bơm nước (J/kg)', answer: 500, tol: 1, unit: 'J/kg' },
        { label: 'a) |Ẇ_s| bơm nước (W)', answer: 10000, tol: 20, unit: 'W' },
        { label: 'b) Δh máy nén (kJ/kg)', answer: 160.8, tol: 0.2, unit: 'kJ/kg' },
        { label: 'b) |Ẇ_s| máy nén (kW)', answer: 80.4, tol: 0.2, unit: 'kW' }
      ],
      steps: [
        {
          title: 'Câu a — Bơm nước (chất lỏng không nén được)',
          body: raw`
            $$\Delta h = \cancel{c(T_2 - T_1)} + \frac{p_2 - p_1}{\rho} = \frac{600\,000 - 100\,000}{1000} = \mathbf{500\text{ J/kg}}$$
            $$\dot{W}_s = -\dot{m}\Delta h = -20 \times 500 = -10\,000\text{ W} \;\Longrightarrow\; |\dot{W}_s| = \mathbf{10\,000\text{ W}} = 10\text{ kW}$$
            <p><em>(Dấu âm nghĩa là chất lỏng <strong>nhận</strong> công từ trục bơm.)</em></p>
          `
        },
        {
          title: 'Câu b — Máy nén khí lý tưởng',
          body: raw`
            $$\Delta\hat{u} = c_v(T_2 - T_1) = 718 \times 160 = 114\,880\text{ J/kg} = \mathbf{114{,}88\text{ kJ/kg}}$$
            $$\Delta h = c_p(T_2 - T_1) = 1005 \times 160 = 160\,800\text{ J/kg} = \mathbf{160{,}8\text{ kJ/kg}}$$
            $$|\dot{W}_s| = \dot{m}\Delta h = 0{,}5 \times 160{,}8 = \mathbf{80{,}4\text{ kW}}$$
          `
        }
      ],
      trap: raw`Ở câu b (hệ hở / CV), phải nhân $\dot{m}$ với <strong>$\Delta h = c_p\Delta T$</strong> (đã bao gồm công đẩy $p/\rho$), KHÔNG phải $\Delta\hat{u} = c_v\Delta T$!`
    },
    {
      id: 'p4_e_vd',
      num: 'Bài 4.E3',
      title: 'Vòi phun đoạn nhiệt bảo toàn Enthalpy hãm $h_0$',
      category: 'ch4', catLabel: 'Ch.4 Bernoulli & Enthalpy', level: 'vd', isExam: false,
      points: 'Vận dụng • White §3.6',
      labHref: '#ch4-enthalpy',
      statement: raw`
        <p>Không khí lý tưởng ($c_p = 1005\text{ J/(kg}\cdot\text{K)}$) chảy ổn định qua một vòi phun nằm ngang, cách nhiệt hoàn toàn ($\dot{Q} = 0$) và không có công trục ($\dot{W}_s = 0$). Tại đầu vào (1): $T_1 = 500\text{ K}$, $V_1 = 40\text{ m/s}$. Tại đầu ra (2), nhiệt độ tĩnh đo được là $T_2 = 420\text{ K}$.</p>
        <ol type="a">
          <li>Tính enthalpy hãm $h_0$ (kJ/kg) và nhiệt độ hãm $T_0$ (K) dọc theo vòi phun.</li>
          <li>Tính độ biến thiên enthalpy tĩnh $\Delta h = h_2 - h_1$ (kJ/kg) và vận tốc dòng ra $V_2$ (m/s).</li>
        </ol>
      `,
      hint: raw`Vòi phun đoạn nhiệt, không công trục, ngang $\Rightarrow h_{0,1} = h_{0,2} \Rightarrow c_p T_1 + \frac{V_1^2}{2} = c_p T_2 + \frac{V_2^2}{2}$.`,
      checks: [
        { label: 'a) $h_0$ (kJ/kg)', answer: 503.3, tol: 0.2, unit: 'kJ/kg' },
        { label: 'b) Δh = $h_2 - h_1$ (kJ/kg)', answer: -80.4, tol: 0.2, unit: 'kJ/kg' },
        { label: 'b) Vận tốc ra $V_2$ (m/s)', answer: 403, tol: 0.5, unit: 'm/s' }
      ],
      steps: [
        {
          title: 'Câu a — Enthalpy hãm & nhiệt độ hãm',
          body: raw`
            $$h_{0,1} = c_p T_1 + \frac{V_1^2}{2} = 1005(500) + \frac{40^2}{2} = 502\,500 + 800 = \mathbf{503\,300\text{ J/kg}} = \mathbf{503{,}3\text{ kJ/kg}}$$
            $$T_0 = \frac{503\,300}{1005} \approx \mathbf{500{,}80\text{ K}}$$
          `
        },
        {
          title: 'Câu b — Δh và vận tốc ra V₂',
          body: raw`
            $$\Delta h = c_p(T_2 - T_1) = 1005(420 - 500) = -80\,400\text{ J/kg} = \mathbf{-80{,}4\text{ kJ/kg}}$$
            <p>Vì $h_{0,2} = h_{0,1} \Rightarrow \frac{V_2^2}{2} = \frac{V_1^2}{2} - \Delta h$:</p>
            $$V_2 = \sqrt{V_1^2 + 2 c_p(T_1 - T_2)} = \sqrt{1600 + 2(80\,400)} = \sqrt{162\,400} \approx \mathbf{403{,}0\text{ m/s}}$$
            <p><em>Lưu ý hay:</em> Dù trong vòi phun <strong>có ma sát</strong>, chỉ cần vẫn đoạn nhiệt thì $h_0$ và $T_0$ <strong>vẫn bảo toàn</strong> (ma sát làm tăng entropy và giảm áp suất $p_2$, chứ không đổi $h_0$!).</p>
          `
        }
      ],
      trap: raw`Đừng bỏ quên $V_1^2$ trong căn, và đừng cộng $\Delta h = -80{,}4$ bằng kJ với $V_1^2/2 = 800$ bằng J!`
    },
    {
      id: 'p5_e_vdc',
      num: 'Bài 5.7',
      title: raw`Biến đổi PT năng lượng vi phân ($\hat{u} \to h \to T$) & Tiêu tán nhớt Φ`,
      category: 'ch5', catLabel: 'Ch.5 N–S & FDM', level: 'vdc', isExam: false,
      points: 'Vận dụng cao • White §4.5',
      labHref: '#ch5-energy',
      statement: raw`
        <ol type="a">
          <li>Từ phương trình năng lượng vi phân theo nội năng $\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V}) = \nabla\cdot(k\nabla T) + \Phi$, hãy dùng $h = \hat{u} + p/\rho$ và PT liên tục để suy ra dạng theo $h$, sau đó chứng minh với <strong>chất lỏng không nén được</strong> ($\rho = \text{const}$) số hạng $\frac{Dp}{Dt}$ tự triệt tiêu để còn $\rho c\frac{DT}{Dt} = k\nabla^2 T + \Phi$.</li>
          <li><strong>Ống nước cách nhiệt có ma sát:</strong> Nước ($c = 4184\text{ J/(kg}\cdot\text{K)}$, $\rho = 1000\text{ kg/m}^3$) chảy ổn định qua ống tròn đường kính đều, nằm ngang, cách nhiệt ($q = 0, w_s = 0$). Do ma sát, áp suất giảm $\Delta p = p_2 - p_1 = -41\,840\text{ Pa}$. Từ $h_1 = h_2$, tính độ tăng nhiệt độ $\Delta T = T_2 - T_1$ (K).</li>
          <li><strong>Tiêu tán nhớt Couette:</strong> Một lớp dầu ($\rho = 800\text{ kg/m}^3$, $c = 2000\text{ J/(kg}\cdot\text{K)}$, $\mu = 0{,}5\text{ Pa}\cdot\text{s}$) chịu trượt đơn giản 1D $u = 2000 y$, $v = w = 0$. Tính hàm tiêu tán nhớt $\Phi$ ($\text{W/m}^3$) và tốc độ nóng lên $\frac{DT}{Dt}$ (K/s) nếu dầu cách nhiệt hoàn toàn ($k\nabla^2 T = 0$).</li>
        </ol>
      `,
      hint: raw`• Câu b: $h_2 - h_1 = c\Delta T + \frac{\Delta p}{\rho} = 0 \Rightarrow \Delta T = -\frac{\Delta p}{\rho c}$.<br>• Câu c: $\Phi = \mu\left(\frac{du}{dy}\right)^2$, rồi thay vào $\rho c\frac{DT}{Dt} = \Phi$.`,
      checks: [
        { label: 'b) Độ tăng nhiệt ΔT (K)', answer: 0.01, tol: 0.0005, unit: 'K' },
        { label: 'c) Tiêu tán nhớt Φ (kW/m³)', answer: 2000, tol: 10, unit: 'kW/m³' },
        { label: 'c) Tốc độ nóng DT/Dt (K/s)', answer: 1.25, tol: 0.02, unit: 'K/s' }
      ],
      steps: [
        {
          title: 'Câu a — Biến đổi û → h → T (chất lỏng không nén được)',
          body: raw`
            <p>$\rho\frac{Dh}{Dt} = \rho\frac{D\hat{u}}{Dt} + \frac{Dp}{Dt} - \frac{p}{\rho}\frac{D\rho}{Dt}$. Vì PT liên tục cho $-\frac{1}{\rho}\frac{D\rho}{Dt} = \nabla\cdot\mathbf{V}$ nên $\rho\frac{Dh}{Dt} = \left[\rho\frac{D\hat{u}}{Dt} + p(\nabla\cdot\mathbf{V})\right] + \frac{Dp}{Dt} = \frac{Dp}{Dt} + \nabla\cdot(k\nabla T) + \Phi$.</p>
            <p>Với chất lỏng không nén được ($\rho = C$): $dh = c\,dT + \frac{dp}{\rho} \Rightarrow \rho\frac{Dh}{Dt} = \rho c\frac{DT}{Dt} + \frac{Dp}{Dt}$. Thay vào vế trái, $\frac{Dp}{Dt}$ ở hai vế triệt tiêu nhau (và với $k = \text{const}$): $\mathbf{\rho c\frac{DT}{Dt} = k\nabla^2 T + \Phi}$.</p>
          `
        },
        {
          title: 'Câu b — Độ tăng nhiệt trong ống nước ma sát',
          body: raw`
            <p>Do $V_1 = V_2, z_1 = z_2, q = 0, w_s = 0 \Rightarrow h_2 = h_1$ (quá trình đẳng enthalpy!): $c\Delta T + \frac{\Delta p}{\rho} = 0$.</p>
            $$\Delta T = -\frac{-41\,840}{1000 \times 4184} = \mathbf{+0{,}01\text{ K}}$$
            <p><em>(Chỉ tăng $0{,}01^\circ\text{C}$! Đó là lý do trong thủy lực nước ta thường coi dòng là đẳng nhiệt!)</em></p>
          `
        },
        {
          title: 'Câu c — Tiêu tán nhớt Φ & tốc độ nóng lên',
          body: raw`
            $$\Phi = \mu\left(\frac{du}{dy}\right)^2 = 0{,}5 \times (2000)^2 = 2\,000\,000\text{ W/m}^3 = \mathbf{2000\text{ kW/m}^3}$$
            $$\frac{DT}{Dt} = \frac{\Phi}{\rho c} = \frac{2\times 10^6}{800 \times 2000} = \mathbf{1{,}25\text{ K/s}}$$
          `
        }
      ],
      trap: raw`Đừng nhầm $h_1 = h_2$ nghĩa là $T_1 = T_2$ cho chất lỏng không nén được! Ma sát làm áp suất giảm nhưng nhiệt độ <em>tăng nhẹ</em> (cơ năng chuyển thành nội năng!).`
    }
  ];

  root.FM = root.FM || {};
  root.FM.PROBLEMS = (root.FM.PROBLEMS || []).concat(EXTRA);
  // Sort cleanly by chapter (ch1 -> ch5) then level order (nb -> th -> vd -> vdc), keeping exam samples p1, p2, p3 together!
  const CH_ORD = { ch1: 1, ch2: 2, ch3: 3, ch4: 4, ch5: 5 };
  const LV_ORD = { nb: 1, th: 2, vd: 3, vdc: 4 };
  root.FM.PROBLEMS.sort(function (a, b) {
    const dc = (CH_ORD[a.category] || 9) - (CH_ORD[b.category] || 9);
    if (dc !== 0) return dc;
    const dl = (LV_ORD[a.level] || 9) - (LV_ORD[b.level] || 9);
    if (dl !== 0) return dl;
    if (a.isExam !== b.isExam) return a.isExam ? -1 : 1;
    return a.id.localeCompare(b.id);
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PROBLEMS: root.FM.PROBLEMS };
  }
})(typeof window !== 'undefined' ? window : global);
