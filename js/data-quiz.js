/* ==========================================================================
   data-quiz.js — 24 Multiple-Choice Questions & 20 Flashcards
   Strictly aligned with syllabus (NO curved surfaces!)
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  const QUIZ = [
    // --- Chuyên đề 1 ---
    {
      cat: 'ch1', catLabel: 'Tính chất',
      q: raw`Khi chất lỏng ở trạng thái <strong>đứng yên</strong> (tĩnh học), ứng suất tiếp $\tau$ tại mọi điểm có giá trị bằng:`,
      opts: [raw`$\mu \cdot g$`, raw`$0$`, raw`$\rho g h$`, raw`Phụ thuộc độ nhớt $\mu$`],
      ans: 1,
      exp: raw`Chất lỏng đứng yên không có vận tốc biến dạng góc ($du/dy = 0$), nên $\tau = 0$; chỉ tồn tại áp suất pháp tuyến $p$.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất',
      q: raw`Khi nhiệt độ tăng, độ nhớt động lực $\mu$ của chất lỏng và chất khí thay đổi như thế nào?`,
      opts: [
        raw`Cả hai đều giảm`,
        raw`Cả hai đều tăng`,
        raw`Chất lỏng giảm, chất khí tăng`,
        raw`Chất lỏng tăng, chất khí giảm`
      ],
      ans: 2,
      exp: raw`Ở chất lỏng, tăng nhiệt độ làm yếu lực hút phân tử nên $\mu$ giảm; ở chất khí, tăng nhiệt độ làm phân tử va chạm trao đổi động lượng mạnh hơn nên $\mu$ tăng.`
    },
    {
      cat: 'ch1', catLabel: 'Tính chất',
      q: raw`Mối liên hệ đúng giữa độ nhớt động học $\nu$ và độ nhớt động lực $\mu$ là:`,
      opts: [raw`$\nu = \mu \rho$`, raw`$\nu = \frac{\mu}{\rho}$`, raw`$\nu = \frac{\rho}{\mu}$`, raw`$\nu = \mu g$`],
      ans: 1,
      exp: raw`$\nu = \mu/\rho$, đơn vị SI là $\text{m}^2/\text{s}$ (trong khi $\mu$ có đơn vị $\text{Pa}\cdot\text{s}$).`
    },
    // --- Chuyên đề 2: Tĩnh học ---
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Tại một điểm trong nước ở độ sâu $h = 5\text{ m}$ dưới mặt thoáng hở ($p_a = 101{,}3\text{ kPa}$, $\rho = 1000\text{ kg/m}^3$, $g = 9{,}81\text{ m/s}^2$), áp suất <strong>dư</strong> bằng:`,
      opts: [raw`$49{,}05\text{ kPa}$`, raw`$150{,}35\text{ kPa}$`, raw`$52{,}25\text{ kPa}$`, raw`$9{,}81\text{ kPa}$`],
      ans: 0,
      exp: raw`Áp suất dư $p_d = \rho g h = 1000 \times 9{,}81 \times 5 = 49\,050\text{ Pa} = 49{,}05\text{ kPa}$. ($150{,}35\text{ kPa}$ là áp suất tuyệt đối!)`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Hai bình thông nhau tiết diện $S_1 = 2 S_2$ chứa nước. Rót dầu (khối lượng $m_d = 2{,}4\text{ kg}$) vào bình 2. Đặt pít-tông lên bình 1 để mực nước hai bình ngang nhau thì tổng khối lượng pít-tông + vật nặng phải là:`,
      opts: [raw`$1{,}2\text{ kg}$`, raw`$2{,}4\text{ kg}$`, raw`$4{,}8\text{ kg}$`, raw`$9{,}6\text{ kg}$`],
      ans: 2,
      exp: raw`Cần $\frac{mg}{S_1} = \frac{m_d g}{S_2} \Rightarrow m = m_d \frac{S_1}{S_2} = 2{,}4 \times 2 = 4{,}8\text{ kg}$ (chính là Bài 1c đề mẫu!).`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Tâm áp lực $D$ tác dụng lên một tấm phẳng <strong>nghiêng hoặc thẳng đứng</strong> ngập hoàn toàn trong chất lỏng tĩnh luôn nằm:`,
      opts: [
        raw`Phía trên trọng tâm $C$`,
        raw`Trùng với trọng tâm $C$`,
        raw`Phía dưới (sâu hơn) trọng tâm $C$`,
        raw`Tùy thuộc vào góc nghiêng $\alpha$`
      ],
      ans: 2,
      exp: raw`Vì $y_D = y_C + \frac{I_{xx}}{y_C A}$ và $I_{xx}, y_C, A \gt 0$ nên luôn có $y_D \gt y_C$. (Chỉ khi tấm nằm ngang thì $D \equiv C$.)`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Khi tấm phẳng ngập càng sâu dưới mặt thoáng (tăng $h_A$), khoảng cách $CD = y_D - y_C$ giữa tâm áp lực và trọng tâm sẽ:`,
      opts: [raw`Tăng lên`, raw`Không đổi`, raw`Giảm dần (D tiến sát về C)`, raw`Bằng $L/6$`],
      ans: 2,
      exp: raw`Vì $y_D - y_C = \frac{I_{xx}}{y_C A}$ với $I_{xx}, A$ không đổi; khi $y_C$ tăng thì $y_D - y_C \to 0$ (phân bố áp suất tiến gần đều!).`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Một cửa van hình chữ nhật rộng $b$, dài dọc $L$, ngập thẳng đứng với <strong>mép trên chạm đúng mặt thoáng</strong> nước. Tâm áp lực $D$ cách mặt thoáng một đoạn bằng:`,
      opts: [raw`$L/2$`, raw`$L/3$`, raw`$2L/3$`, raw`$3L/4$`],
      ans: 2,
      exp: raw`$y_C = L/2$, $I_{xx} = bL^3/12$, $A = bL \Rightarrow y_D = \frac{L}{2} + \frac{bL^3/12}{(L/2)(bL)} = \frac{L}{2} + \frac{L}{6} = \frac{2}{3}L$.`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Trong tầng đối lưu với $T(z) = T_0 - \beta z$, biểu thức đúng của áp suất khí quyển tĩnh $p(z)$ là:`,
      opts: [
        raw`$p_0 \exp\left(-\frac{gz}{RT_0}\right)$`,
        raw`$p_0 \left(1 - \frac{\beta z}{T_0}\right)^{\frac{g}{\beta R}}$`,
        raw`$p_0 \left(1 - \frac{\beta z}{T_0}\right)^{-\frac{g}{\beta R}}$`,
        raw`$p_0 - \rho_0 g z$`
      ],
      ans: 1,
      exp: raw`Từ $\frac{dp}{p} = \frac{-g\,dz}{R(T_0 - \beta z)}$, tích phân cho số mũ <strong>dương</strong> $+\frac{g}{\beta R} \approx 5{,}26$.`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`So sánh bậc sai số cắt của sai phân tiến và sai phân trung tâm khi tính gần đúng $p'(z_i)$ với bước đều $\Delta z$:`,
      opts: [
        raw`Cả hai đều $O(\Delta z)$`,
        raw`Tiến $O(\Delta z)$, trung tâm $O(\Delta z^2)$`,
        raw`Tiến $O(\Delta z^2)$, trung tâm $O(\Delta z)$`,
        raw`Cả hai đều $O(\Delta z^2)$`
      ],
      ans: 1,
      exp: raw`Sai phân trung tâm $\frac{p_{i+1}-p_{i-1}}{2\Delta z}$ triệt tiêu số hạng $p''\Delta z^2$ trong khai triển Taylor nên đạt bậc 2 $O(\Delta z^2)$.`
    },
    {
      cat: 'ch2', catLabel: 'Tĩnh học',
      q: raw`Cho bảng $z = 1500, 2000, 2500\text{ m}$ có $p = 84\,540;\; 79\,475;\; 74\,658\text{ Pa}$. Giá trị sai phân <strong>trung tâm</strong> tại $z = 2000\text{ m}$ là:`,
      opts: [raw`$-9{,}634\text{ Pa/m}$`, raw`$-10{,}130\text{ Pa/m}$`, raw`$-9{,}882\text{ Pa/m}$`, raw`$-19{,}764\text{ Pa/m}$`],
      ans: 2,
      exp: raw`$D_0 p = \frac{74\,658 - 84\,540}{2 \times 500} = \frac{-9882}{1000} = -9{,}882\text{ Pa/m}$. (Chú ý chia cho $2\Delta z = 1000\text{ m}$!)`
    },
    // --- Chuyên đề 3: Động học ---
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Quỹ đạo (pathline), đường dòng (streamline) và đường gân (streakline) trùng nhau khi dòng chảy là:`,
      opts: [raw`Không nén được`, raw`Ổn định (dừng)`, raw`Không xoáy`, raw`Chảy tầng`],
      ans: 1,
      exp: raw`Khi dòng ổn định ($\partial\mathbf{V}/\partial t = 0$), trường vận tốc không đổi theo thời gian nên cả 3 đường hoàn toàn trùng nhau.`
    },
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Nước chảy <strong>ổn định</strong> qua một đoạn ống thu hẹp (Venturi). Phát biểu nào đúng về gia tốc của hạt nước?`,
      opts: [
        raw`Gia tốc bằng 0 vì dòng ổn định`,
        raw`Chỉ có gia tốc cục bộ, gia tốc đối lưu bằng 0`,
        raw`Gia tốc cục bộ bằng 0, vẫn có gia tốc đối lưu khác 0`,
        raw`Cả hai thành phần đều khác 0`
      ],
      ans: 2,
      exp: raw`Ổn định $\Rightarrow \partial\mathbf{V}/\partial t = 0$ (cục bộ = 0). Ống thu hẹp $\Rightarrow$ dòng không đều $\Rightarrow (\mathbf{V}\cdot\nabla)\mathbf{V} \neq 0$ (đối lưu khác 0).`
    },
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Trường vận tốc 2D nào dưới đây thỏa mãn phương trình liên tục của chất lỏng <strong>không nén được</strong>?`,
      opts: [
        raw`$u = x^2,\; v = y^2$`,
        raw`$u = 3x,\; v = -3y$`,
        raw`$u = 2x,\; v = 2y$`,
        raw`$u = xy,\; v = xy$`
      ],
      ans: 1,
      exp: raw`Với $u = 3x, v = -3y$: $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 3 + (-3) = 0$.`
    },
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Cho dòng 2D có hàm dòng $\psi = 4xy$ (quy ước White). Thành phần vận tốc $(u, v)$ là:`,
      opts: [
        raw`$u = 4y,\; v = 4x$`,
        raw`$u = 4x,\; v = -4y$`,
        raw`$u = 4y,\; v = -4x$`,
        raw`$u = -4y,\; v = 4x$`
      ],
      ans: 1,
      exp: raw`$u = \frac{\partial\psi}{\partial y} = 4x$ và $v = -\frac{\partial\psi}{\partial x} = -4y$.`
    },
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Điều kiện cần và đủ để tồn tại hàm <strong>thế vận tốc</strong> $\phi$ ($\mathbf{V} = \nabla\phi$) là dòng chảy:`,
      opts: [raw`Không nén được`, raw`Ổn định`, raw`Không xoáy ($\nabla\times\mathbf{V} = 0$)`, raw`2 chiều`],
      ans: 2,
      exp: raw`Vì $\nabla\times(\nabla\phi) \equiv 0$, hàm thế $\phi$ chỉ tồn tại khi dòng không xoáy (còn hàm dòng $\psi$ cần điều kiện không nén được 2D).`
    },
    {
      cat: 'ch3', catLabel: 'Động học',
      q: raw`Xét dòng cắt đơn giản $u = 5y,\; v = 0$. Độ xoáy $\zeta_z$ của dòng chảy này bằng:`,
      opts: [raw`$0$ (không xoáy)`, raw`$+5\text{ s}^{-1}$`, raw`$-5\text{ s}^{-1}$`, raw`$-2{,}5\text{ s}^{-1}$`],
      ans: 2,
      exp: raw`$\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0 - 5 = -5\text{ s}^{-1} \neq 0$. Dù đường dòng thẳng, phần tử vẫn tự quay theo chiều kim đồng hồ ($\omega_z = -2{,}5\text{ s}^{-1}$)!`
    },
    // --- Chuyên đề 4: Bernoulli ---
    {
      cat: 'ch4', catLabel: 'Bernoulli',
      q: raw`Trong phương trình Bernoulli dạng cột áp $z + \frac{p}{\gamma} + \frac{V^2}{2g} = H$, đại lượng $z + \frac{p}{\gamma}$ biểu diễn:`,
      opts: [
        raw`Đường năng (EGL)`,
        raw`Đường đo áp (HGL)`,
        raw`Cột áp động năng`,
        raw`Áp suất toàn phần`
      ],
      ans: 1,
      exp: raw`HGL (Hydraulic Grade Line) $= z + p/\gamma$. Đường năng EGL $= z + p/\gamma + V^2/(2g)$ nằm cao hơn HGL đúng $V^2/(2g)$.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli',
      q: raw`Giả thiết nào sau đây <strong>KHÔNG</strong> phải là điều kiện để áp dụng phương trình Bernoulli cơ bản dọc theo một đường dòng?`,
      opts: [
        raw`Dòng ổn định`,
        raw`Chất lỏng không nén được`,
        raw`Chất lỏng không nhớt (lý tưởng)`,
        raw`Dòng phải chảy đều (tiết diện không đổi)`
      ],
      ans: 3,
      exp: raw`Bernoulli áp dụng rất tốt cho dòng <em>không đều</em> (như ống Venturi thu hẹp). 5 ĐK là: ổn định, không nén, không nhớt, dọc 1 đường dòng, không bơm/tuabin.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli',
      q: raw`Nước chảy trong ống tròn nằm ngang co hẹp từ $D_1 = 20\text{ cm}$ xuống $D_2 = 10\text{ cm}$. Nếu $V_1 = 1\text{ m/s}$ thì $V_2$ bằng:`,
      opts: [raw`$0{,}5\text{ m/s}$`, raw`$2\text{ m/s}$`, raw`$4\text{ m/s}$`, raw`$8\text{ m/s}$`],
      ans: 2,
      exp: raw`$V_2 = V_1 (A_1/A_2) = V_1 (D_1/D_2)^2 = 1 \times 2^2 = 4\text{ m/s}$.`
    },
    {
      cat: 'ch4', catLabel: 'Bernoulli',
      q: raw`Lỗ nhỏ ở thành bể hở rất lớn nằm sâu $h = 5\text{ m}$ dưới mặt thoáng. Bỏ qua ma sát ($g = 9{,}81\text{ m/s}^2$), vận tốc tia nước phun ra xấp xỉ:`,
      opts: [raw`$7{,}0\text{ m/s}$`, raw`$9{,}9\text{ m/s}$`, raw`$14{,}0\text{ m/s}$`, raw`$49{,}05\text{ m/s}$`],
      ans: 1,
      exp: raw`Theo Torricelli: $V = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 5} = \sqrt{98{,}1} \approx 9{,}90\text{ m/s}$.`
    },
    // --- Chuyên đề 5: N-S, Reynolds, SWE ---
    {
      cat: 'ch5', catLabel: 'N–S & Sông',
      q: raw`Về mặt toán học, hệ phương trình Navier–Stokes là hệ phương trình vi phân đạo hàm riêng:`,
      opts: [
        raw`Cấp 1, tuyến tính`,
        raw`Cấp 1, phi tuyến`,
        raw`Cấp 2, tuyến tính`,
        raw`Cấp 2, phi tuyến`
      ],
      ans: 3,
      exp: raw`Cấp 2 do toán tử Laplace nhớt $\mu\nabla^2 u$, và phi tuyến do tích gia tốc đối lưu $u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} + w\frac{\partial u}{\partial z}$ (Slide p.13).`
    },
    {
      cat: 'ch5', catLabel: 'N–S & Sông',
      q: raw`Khi lấy trung bình thời gian hệ Navier–Stokes để lập hệ phương trình Reynolds (RANS), thành phần mới xuất hiện $-\rho\left(\frac{\partial\overline{u'^2}}{\partial x} + \frac{\partial\overline{u'v'}}{\partial y} + \frac{\partial\overline{u'w'}}{\partial z}\right)$ gắn liền với:`,
      opts: [
        raw`Lực Coriolis`,
        raw`Ứng suất Reynolds (do dao động rối)`,
        raw`Áp suất thủy tĩnh`,
        raw`Lực căng bề mặt`
      ],
      ans: 1,
      exp: raw`Đó là ứng suất Reynolds $\tau_{ij}^R = -\rho\overline{u_i'u_j'}$, đại diện cho lực quán tính đối lưu sinh ra bởi thành phần dao động của dòng chảy rối (Slide p.18).`
    },
    {
      cat: 'ch5', catLabel: 'N–S & Sông',
      q: raw`Trong hệ phương trình sóng nước nông 2D, giả thiết bỏ qua quán tính và khuếch tán theo phương thẳng đứng $Oz$ dẫn đến phân bố áp suất:`,
      opts: [
        raw`Không đổi theo độ sâu ($p = p_a$)`,
        raw`Phân bố thủy tĩnh ($\frac{\partial\bar{p}}{\partial z} = -\rho g$)`,
        raw`Tăng theo hàm mũ của độ sâu`,
        raw`Bằng 0 tại đáy sông`
      ],
      ans: 1,
      exp: raw`Phương trình Reynolds theo $Oz$ rút gọn thành $\frac{\partial\bar{p}}{\partial z} = -\rho g \Rightarrow p = p_a + \rho g(z_s - z)$ (Slide p.23).`
    }
  ];

  const FLASHCARDS = [
    { cat: 'Tính chất', q: raw`Định luật Newton về ma sát nhớt và đơn vị của $\mu$?`, a: raw`$$\tau = \mu \frac{du}{dy}$$ $\mu$: độ nhớt động lực $[\text{Pa}\cdot\text{s} = \text{kg/(m}\cdot\text{s)}]$. Độ nhớt động học: $\nu = \mu/\rho$ $[\text{m}^2/\text{s}]$.` },
    { cat: 'Tính chất', q: raw`Phương trình trạng thái khí lý tưởng theo $\rho$?`, a: raw`$$p = \rho R T \;\Longleftrightarrow\; \rho = \frac{p}{R T}$$ Với không khí: $R = 287\text{ J/(kg}\cdot\text{K)}$. Chú ý $p$ tuyệt đối (Pa), $T$ độ Kelvin (K)!` },
    { cat: 'Tĩnh học', q: raw`Quan hệ giữa áp suất tuyệt đối, áp suất dư và áp suất chân không?`, a: raw`$p_d = p_{\text{tđ}} - p_a$. Nếu $p_{\text{tđ}} \lt p_a$: $p_{\text{ck}} = p_a - p_{\text{tđ}} = -p_d$.` },
    { cat: 'Tĩnh học', q: raw`Điều kiện được phép lấy hai điểm cùng độ cao có áp suất bằng nhau (mặt đẳng áp)?`, a: raw`Cả hai điểm phải nằm trong <strong>cùng một chất lỏng</strong>, <strong>liên tục</strong> (nối thông nhau) và <strong>đứng yên</strong>.` },
    { cat: 'Tĩnh học', q: raw`Công thức tính áp lực $F$ lên tấm phẳng ngập nước (theo áp suất dư)?`, a: raw`$$F = p_C A = \rho g h_C A$$ Vuông góc với tấm, hướng từ nước vào tấm. $h_C$ là độ sâu thẳng đứng của trọng tâm $C$.` },
    { cat: 'Tĩnh học', q: raw`Công thức xác định tọa độ tâm áp lực $D$ trên tấm phẳng nghiêng?`, a: raw`$$y_D = y_C + \frac{I_{xx}}{y_C A}$$ Đo dọc theo tấm từ giao điểm $O$ với mặt thoáng ($y_A = h_A/\sin\alpha$). $D$ luôn nằm <strong>dưới</strong> $C$.` },
    { cat: 'Tĩnh học', q: raw`Mô-men quán tính $I_{xx}$ của hình chữ nhật ($b \times L$), hình tròn ($R$) và tam giác ($b \times h$)?`, a: raw`Chữ nhật: $\frac{b L^3}{12}$ ($L$ dọc theo tấm).<br>Tròn: $\frac{\pi R^4}{4}$.<br>Tam giác: $\frac{b h^3}{36}$.` },
    { cat: 'Tĩnh học', q: raw`Công thức áp suất khí quyển tầng đối lưu $T(z) = T_0 - \beta z$?`, a: raw`$$p(z) = p_0 \left(1 - \frac{\beta z}{T_0}\right)^{\frac{g}{\beta R}}$$ Đạo hàm: $\frac{dp}{dz} = -\frac{g p}{R(T_0 - \beta z)}$. (Với $\beta=0{,}0065$, số mũ $\approx 5{,}2586$.)` },
    { cat: 'Tĩnh học', q: raw`Công thức và bậc sai số của sai phân tiến vs sai phân trung tâm?`, a: raw`Tiến: $\frac{p_{i+1} - p_i}{\Delta z}$ — bậc $O(\Delta z)$.<br>Trung tâm: $\frac{p_{i+1} - p_{i-1}}{2\Delta z}$ — bậc $O(\Delta z^2)$ (chính xác hơn rất nhiều!).` },
    { cat: 'Động học', q: raw`Khi nào quỹ đạo, đường dòng và đường gân trùng nhau? PT đường dòng là gì?`, a: raw`Trùng nhau khi dòng chảy <strong>ổn định</strong> ($\partial\mathbf{V}/\partial t = 0$).<br>PT đường dòng: $\frac{dx}{u} = \frac{dy}{v} = \frac{dz}{w}$.` },
    { cat: 'Động học', q: raw`Công thức gia tốc toàn phần (tách cục bộ và đối lưu)?`, a: raw`$$\frac{D\mathbf{V}}{Dt} = \bbrace{\frac{\partial\mathbf{V}}{\partial t}}_{\text{cục bộ}} + \bbrace{u\frac{\partial\mathbf{V}}{\partial x} + v\frac{\partial\mathbf{V}}{\partial y} + w\frac{\partial\mathbf{V}}{\partial z}}_{\text{đối lưu}}$$` },
    { cat: 'Động học', q: raw`Định nghĩa hàm dòng $\psi$ (quy ước White) và 3 tính chất?`, a: raw`$u = \frac{\partial\psi}{\partial y}$, $v = -\frac{\partial\psi}{\partial x}$.<br>(1) Tự thỏa liên tục 2D không nén; (2) $\psi = C$ là đường dòng; (3) $q = \psi_2 - \psi_1$ là lưu lượng đơn vị.` },
    { cat: 'Động học', q: raw`Định nghĩa thế vận tốc $\phi$ và điều kiện tồn tại?`, a: raw`$\mathbf{V} = \nabla\phi$ ($u = \partial\phi/\partial x, v = \partial\phi/\partial y, w = \partial\phi/\partial z$).<br>Chỉ tồn tại khi dòng <strong>không xoáy</strong> ($\nabla\times\mathbf{V} = 0$). Nếu thêm không nén: $\nabla^2\phi = 0$.` },
    { cat: 'Động học', q: raw`Công thức độ xoáy $\zeta_z$ (2D) và hoàn lưu $\Gamma$?`, a: raw`$\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 2\omega_z$.<br>$\Gamma = \oint_C \mathbf{V}\cdot d\mathbf{r} = \iint_A \zeta_z\,dA$.` },
    { cat: 'Động học', q: raw`Phân biệt xoáy cưỡng bức và xoáy tự do?`, a: raw`<strong>Cưỡng bức</strong> ($v_\theta = \omega r$): <strong>CÓ xoáy</strong> ($\zeta_z = 2\omega$).<br><strong>Tự do</strong> ($v_\theta = K/r$): <strong>KHÔNG xoáy</strong> ($\zeta_z = 0$ với $r \gt 0$).` },
    { cat: 'Bernoulli', q: raw`Nêu 5 giả thiết bắt buộc để dùng định lý Bernoulli!`, a: raw`(1) Ổn định; (2) Không nén được; (3) Không nhớt (lý tưởng); (4) Dọc theo 1 đường dòng (hoặc khắp miền nếu không xoáy); (5) Không có bơm/tuabin hay trao đổi nhiệt.` },
    { cat: 'Bernoulli', q: raw`Viết công thức Bernoulli dạng cột áp & phân biệt EGL, HGL?`, a: raw`$$z + \frac{p}{\gamma} + \frac{V^2}{2g} = H = \text{const}$$ HGL $= z + p/\gamma$; EGL $= H$ (luôn cao hơn HGL đúng $V^2/(2g)$).` },
    { cat: 'N–S & Sông', q: raw`Từ Navier–Stokes dạng vector (Lamb), cần 3 điều kiện gì để suy ra Bernoulli?`, a: raw`$\operatorname{grad}(\rho\frac{V^2}{2} + p + \rho gz) = -\rho\frac{\partial\mathbf{V}}{\partial t} - \rho(\operatorname{curl}\mathbf{V})\times\mathbf{V} + \mu\nabla^2\mathbf{V}$.<br>Cần: <strong>ổn định</strong> ($\partial\mathbf{V}/\partial t = 0$), <strong>không xoáy</strong> ($\operatorname{curl}\mathbf{V} = 0$), <strong>lý tưởng</strong> ($\mu = 0$).` },
    { cat: 'N–S & Sông', q: raw`Phép phân tách Reynolds là gì? Sự khác biệt giữa RANS và Navier–Stokes?`, a: raw`$V = \bar{V} + V'$, $p = \bar{p} + p'$ với $\overline{V'} = 0, \overline{p'} = 0$.<br>RANS viết cho giá trị <strong>trung bình</strong> và xuất hiện thêm <strong>ứng suất Reynolds</strong> $-\rho\overline{u_i'u_j'}$ do dao động rối.` },
    { cat: 'N–S & Sông', q: raw`Viết PT liên tục 2D sóng nước nông (có mưa $i$, thấm $i_b$)?`, a: raw`$$\frac{\partial h}{\partial t} + \frac{\partial(h V_x)}{\partial x} + \frac{\partial(h V_y)}{\partial y} + i_b - i = 0$$ (Với $h = z_w - z_b$; và theo phương $Oz$ giả thiết áp suất thủy tĩnh $\partial\bar{p}/\partial z = -\rho g$.)` }
  ];

  root.FM = root.FM || {};
  root.FM.QUIZ = QUIZ;
  root.FM.FLASHCARDS = FLASHCARDS;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUIZ: QUIZ, FLASHCARDS: FLASHCARDS };
  }
})(typeof window !== 'undefined' ? window : global);
