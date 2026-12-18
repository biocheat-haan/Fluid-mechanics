/* ==========================================================================
   data-problems.js — 9 Solved Essay Problems (3 verbatim from exam docx + 6 extra)
   All numerical answers verified via Node.js double-precision calculations.
   ========================================================================== */
(function (root) {
  'use strict';
  const raw = String.raw;

  const PROBLEMS = [
    /* ===================== BÀI 1 (ĐỀ MẪU) ===================== */
    {
      id: 'p1',
      num: 'Bài 1',
      title: 'Bình thông nhau chứa nước, dầu và pít-tông',
      category: 'ch2',
      catLabel: 'Ch.2 Tĩnh học',
      level: 'vd',
      isExam: true,
      points: '2,0 điểm • Đề thi mẫu',
      labHref: '#lab-utube',
      statement: raw`
        <p>Hai bình trụ thẳng đứng, hở ra khí quyển, có tiết diện $S_1 = 200\text{ cm}^2$ và $S_2 = 100\text{ cm}^2$, được nối với nhau ở đáy bằng một ống nhỏ. Ban đầu hai bình chứa nước ở cùng độ cao $H = 40\text{ cm}$ (hình 1a). Rót từ từ $V_d = 3\text{ lít}$ dầu có khối lượng riêng $\rho_d = 800\text{ kg/m}^3$ vào bình 2; dầu không hòa tan trong nước và không tràn ra ngoài (hình 1b).</p>
        <ol type="a">
          <li>Tính độ chênh lệch $\Delta h$ giữa hai mặt thoáng ở hai bình. <em>(0,75 điểm)</em></li>
          <li>So với mức ban đầu, mực nước trong bình 1 dâng lên bao nhiêu và mặt phân cách dầu – nước trong bình 2 hạ xuống bao nhiêu? <em>(0,5 điểm)</em></li>
          <li>Đặt lên mặt nước trong bình 1 một pít-tông vừa khít, không ma sát (hình 1c). Tính tổng khối lượng $m$ của pít-tông và vật nặng để mực nước ở hai bình trở lại ngang nhau. <em>(0,75 điểm)</em></li>
        </ol>
      `,
      figure: {
        src: 'assets/hinh1.png',
        caption: 'Hình 1 (gốc từ đề thi mẫu). Hai bình thông nhau chứa nước và dầu'
      },
      hint: raw`
        Đổi toàn bộ về SI: $S_1 = 200 \times 10^{-4} = 0{,}02\text{ m}^2$, $S_2 = 0{,}01\text{ m}^2$, $V_d = 3 \times 10^{-3}\text{ m}^3$.
        <br>• <strong>Câu a:</strong> Tính chiều cao cột dầu $h_d = V_d / S_2$, sau đó chọn <em>mặt đẳng áp ngang mặt phân cách dầu – nước</em>.
        <br>• <strong>Câu b:</strong> Kết hợp $x_1 + x_2 = h_n$ và bảo toàn thể tích nước $x_1 S_1 = x_2 S_2$.
        <br>• <strong>Câu c:</strong> Cân bằng áp suất tại mặt nước ngang nhau: $\frac{mg}{S_1} = \rho_d g h_d$.
      `,
      checks: [
        { label: 'a) Δh (cm)', answer: 6, tol: 0.1, unit: 'cm' },
        { label: 'b) Bình 1 dâng x₁ (cm)', answer: 8, tol: 0.1, unit: 'cm' },
        { label: 'b) Bình 2 hạ x₂ (cm)', answer: 16, tol: 0.1, unit: 'cm' },
        { label: 'c) Khối lượng m (kg)', answer: 4.8, tol: 0.05, unit: 'kg' }
      ],
      steps: [
        {
          title: 'Bước 0 — Tóm tắt & Đổi đơn vị SI',
          body: raw`
            <p>$S_1 = 200\text{ cm}^2 = 0{,}02\text{ m}^2$; &nbsp;$S_2 = 100\text{ cm}^2 = 0{,}01\text{ m}^2$; &nbsp;$V_d = 3\text{ lít} = 3\times 10^{-3}\text{ m}^3$; &nbsp;$H = 0{,}40\text{ m}$; &nbsp;$\rho_n = 1000\text{ kg/m}^3$; &nbsp;$\rho_d = 800\text{ kg/m}^3$.</p>
          `
        },
        {
          title: 'Câu a — Độ chênh lệch Δh giữa hai mặt thoáng (0,75 điểm)',
          body: raw`
            <p>Chiều cao cột dầu trong bình 2:</p>
            $$h_d = \frac{V_d}{S_2} = \frac{3\times 10^{-3}}{0{,}01} = 0{,}30\text{ m} = 30\text{ cm}$$
            <p>Chọn mặt đẳng áp nằm ngang đi qua <strong>mặt phân cách dầu – nước</strong> ở bình 2 (cả hai điểm thuộc cùng khối nước liên tục đứng yên). Gọi $h_n$ là chiều cao cột nước ở bình 1 tính từ mặt đẳng áp lên mặt thoáng nước:</p>
            $$p_a + \rho_n g h_n = p_a + \rho_d g h_d \;\Longrightarrow\; h_n = \frac{\rho_d}{\rho_n} h_d = \frac{800}{1000}\times 0{,}30 = 0{,}24\text{ m} = 24\text{ cm}$$
            <p>Độ chênh lệch giữa hai mặt thoáng (mặt thoáng dầu ở bình 2 cao hơn mặt thoáng nước ở bình 1):</p>
            $$\Delta h = h_d - h_n = 30 - 24 = \mathbf{6\text{ cm}} = \mathbf{0{,}06\text{ m}}$$
          `
        },
        {
          title: 'Câu b — Độ dâng x₁ ở bình 1 và độ hạ x₂ ở bình 2 (0,5 điểm)',
          body: raw`
            <p>Gọi $x_1$ là độ dâng của mực nước bình 1 và $x_2$ là độ hạ của mặt phân cách dầu – nước bình 2 so với mức ban đầu $H$.</p>
            <p>Chênh lệch mực nước giữa hai nhánh chính là $h_n$:</p>
            $$x_1 + x_2 = h_n = 24\text{ cm} \qquad (1)$$
            <p>Do nước không nén được, thể tích nước dâng ở bình 1 bằng thể tích nước bị đẩy xuống ở bình 2:</p>
            $$x_1 S_1 = x_2 S_2 \;\Longrightarrow\; 200\, x_1 = 100\, x_2 \;\Longrightarrow\; x_2 = 2 x_1 \qquad (2)$$
            <p>Thay (2) vào (1): $3 x_1 = 24\text{ cm} \Rightarrow \mathbf{x_1 = 8\text{ cm}}$ và $\mathbf{x_2 = 16\text{ cm}}$.</p>
            <p><em>Kiểm tra điều kiện vật lý:</em> độ cao mực nước còn lại ở bình 2 là $H - x_2 = 40 - 16 = 24\text{ cm} \gt 0$ (dầu chưa tràn xuống ống nối đáy — hợp lệ!).</p>
          `
        },
        {
          title: 'Câu c — Tổng khối lượng pít-tông và vật nặng m (0,75 điểm)',
          body: raw`
            <p>Khi mực nước ở hai bình trở lại ngang nhau (bằng mức ban đầu $H$), chọn mặt đẳng áp ngang qua mặt phân cách dầu – nước (cũng chính là mặt đáy pít-tông ở bình 1). Áp suất tại hai nhánh bằng nhau:</p>
            $$p_a + \frac{m g}{S_1} = p_a + \rho_d g h_d$$
            <p>Rút gọn $p_a$ và $g$:</p>
            $$m = \rho_d h_d S_1 = 800 \times 0{,}30 \times 0{,}02 = \mathbf{4{,}8\text{ kg}}$$
          `
        }
      ],
      trap: raw`<strong>Bẫy kinh điển câu c:</strong> Rất nhiều bạn nhầm $m = m_d = \rho_d V_d = 2{,}4\text{ kg}$! Vì $S_1 = 2 S_2$, để tạo ra <em>cùng một áp suất</em> $\rho_d g h_d$ trên diện tích lớn gấp đôi, lực ép $mg$ phải lớn gấp đôi trọng lượng dầu: $m = m_d \cdot (S_1/S_2) = 4{,}8\text{ kg}$!`
    },

    /* ===================== BÀI 2 (ĐỀ MẪU) ===================== */
    {
      id: 'p2',
      num: 'Bài 2',
      title: 'Áp lực lên tấm phẳng nghiêng AB ngập trong nước',
      category: 'ch2',
      catLabel: 'Ch.2 Tĩnh học',
      level: 'vd',
      isExam: true,
      points: '2,0 điểm • Đề thi mẫu',
      labHref: '#lab-gate',
      statement: raw`
        <p>Cửa van $AB$ là một tấm phẳng hình chữ nhật, dài $L = 3\text{ m}$, rộng $b = 2\text{ m}$ (vuông góc với mặt phẳng hình vẽ), nằm trên thành bể nghiêng (hình 2), góc nghiêng $\alpha = 30^\circ$ so với phương ngang. Cạnh trên $A$ là bản lề nằm ngang, ở độ sâu $h_A = 1\text{ m}$ dưới mặt thoáng. Mặt thoáng và mặt ngoài của tấm đều tiếp xúc với khí quyển. Bỏ qua trọng lượng của tấm và ma sát ở bản lề.</p>
        <ol type="a">
          <li>Tính độ lớn áp lực $F$ của nước lên tấm (theo áp suất dư). <em>(0,75 điểm)</em></li>
          <li>Xác định vị trí điểm đặt $D$ của áp lực: tính khoảng cách $OD$ và $AD$ đo dọc theo tấm, với $O$ là giao của mặt phẳng tấm và mặt thoáng. <em>(0,75 điểm)</em></li>
          <li>Tính lực $T$ vuông góc với tấm, đặt tại cạnh dưới $B$, cần thiết để giữ tấm đóng kín. <em>(0,5 điểm)</em></li>
        </ol>
      `,
      figure: {
        src: 'assets/hinh2.png',
        caption: 'Hình 2 (gốc từ đề thi mẫu). Cửa van phẳng AB'
      },
      hint: raw`
        • Tính $OA = h_A / \sin\alpha$, suy ra tọa độ trọng tâm $OC = OA + L/2$ và độ sâu $h_C = OC \sin\alpha$.
        <br>• Dùng $F = \rho_n g h_C A$ và $OD = OC + \frac{I_{xx}}{OC \cdot A}$ với $I_{xx} = \frac{b L^3}{12}$.
        <br>• Cân bằng mô-men quanh bản lề $A$: $F \cdot AD = T \cdot L$.
      `,
      checks: [
        { label: 'a) Áp lực F (N)', answer: 103005, tol: 100, unit: 'N (= 103,005 kN)' },
        { label: 'b) OD (m)', answer: 3.714, tol: 0.01, unit: 'm' },
        { label: 'b) AD (m)', answer: 1.714, tol: 0.01, unit: 'm' },
        { label: 'c) Lực giữ T (N)', answer: 58860, tol: 100, unit: 'N (= 58,86 kN)' }
      ],
      steps: [
        {
          title: 'Câu a — Độ lớn áp lực F của nước lên tấm (0,75 điểm)',
          body: raw`
            <p>Diện tích tấm phẳng: $A = b \cdot L = 2 \times 3 = 6\text{ m}^2$.</p>
            <p>Khoảng cách từ $O$ đến $A$ và trọng tâm $C$ (trung điểm $AB$) đo dọc theo tấm:</p>
            $$OA = y_A = \frac{h_A}{\sin\alpha} = \frac{1}{\sin 30^\circ} = 2\text{ m}$$
            $$OC = y_C = OA + \frac{L}{2} = 2 + 1{,}5 = 3{,}5\text{ m}$$
            <p>Độ sâu thẳng đứng của trọng tâm $C$:</p>
            $$h_C = y_C \sin 30^\circ = 3{,}5 \times 0{,}5 = 1{,}75\text{ m}$$
            <p>Áp suất khí quyển $p_a$ tác dụng ở cả mặt thoáng và mặt ngoài tấm nên triệt tiêu nhau. Hợp lực dư của nước lên tấm:</p>
            $$F = \rho_n g h_C A = 1000 \times 9{,}81 \times 1{,}75 \times 6 = \mathbf{103\,005\text{ N}} \approx \mathbf{103{,}0\text{ kN}}$$
            <p>Phương vuông góc với tấm $AB$, hướng từ phía nước sang phía không khí.</p>
          `
        },
        {
          title: 'Câu b — Vị trí tâm áp lực D: tính OD và AD (0,75 điểm)',
          body: raw`
            <p>Mô-men quán tính của hình chữ nhật đối với trục ngang đi qua trọng tâm $C$ (song song với cạnh $b$):</p>
            $$I_{xx} = \frac{b L^3}{12} = \frac{2 \times 3^3}{12} = 4{,}5\text{ m}^4$$
            <p>Khoảng cách $OD = y_D$ đo dọc theo tấm từ $O$:</p>
            $$OD = y_C + \frac{I_{xx}}{y_C A} = 3{,}5 + \frac{4{,}5}{3{,}5 \times 6} = 3{,}5 + \frac{3}{14} = \frac{26}{7} \approx \mathbf{3{,}714\text{ m}}$$
            <p>Khoảng cách từ bản lề $A$ đến tâm áp lực $D$:</p>
            $$AD = OD - OA = \frac{26}{7} - 2 = \frac{12}{7} \approx \mathbf{1{,}714\text{ m}}$$
          `
        },
        {
          title: 'Câu c — Lực giữ T tại cạnh dưới B (0,5 điểm)',
          body: raw`
            <p>Viết phương trình cân bằng mô-men đối với trục bản lề $A$ ($\sum M_A = 0$):</p>
            $$F \cdot AD - T \cdot L = 0 \;\Longrightarrow\; T = F \cdot \frac{AD}{L}$$
            <p>Thay giá trị chính xác $AD = \frac{12}{7}\text{ m}$:</p>
            $$T = 103\,005 \times \frac{12/7}{3} = 103\,005 \times \frac{4}{7} = \mathbf{58\,860\text{ N}} = \mathbf{58{,}86\text{ kN}}$$
          `
        }
      ],
      trap: raw`<strong>2 lỗi dễ mất điểm:</strong> (1) Nhầm công thức $I_{xx}$ thành $\frac{L b^3}{12}$ — nhớ rằng trục $x$ nằm ngang song song $b$ nên <strong>chiều dọc $L$ luôn mũ 3</strong>! (2) Thay nhầm $h_C = 1{,}75$ vào mẫu của $y_D$ thay vì $y_C = 3{,}5\text{ m}$!`
    },

    /* ===================== BÀI 3 (ĐỀ MẪU) ===================== */
    {
      id: 'p3',
      num: 'Bài 3',
      title: 'Đạo hàm và sai phân của áp suất khí quyển',
      category: 'ch2',
      catLabel: 'Ch.2 Tĩnh học',
      level: 'vd',
      isExam: true,
      points: '2,0 điểm • Đề thi mẫu',
      labHref: '#lab-atm',
      statement: raw`
        <p>Trong tầng đối lưu, coi không khí là khí lí tưởng ở trạng thái tĩnh, nhiệt độ giảm tuyến tính theo độ cao $z$: $T(z) = T_0 - \beta z$. Cho $p_0 = 101\,325\text{ Pa}$, $T_0 = 288\text{ K}$, $\beta = 0{,}0065\text{ K/m}$, hằng số khí của không khí $R = 287\text{ J/(kg}\cdot\text{K)}$.</p>
        <ol type="a">
          <li>Từ điều kiện cân bằng của phân tố khí ở hình 3a, lập biểu thức đạo hàm $dp/dz$ theo $p$ và $z$, rồi tích phân để tìm $p(z)$. <em>(0,75 điểm)</em></li>
          <li>Tính áp suất $p$ và giá trị chính xác của đạo hàm $dp/dz$ tại độ cao $z = 2000\text{ m}$. <em>(0,5 điểm)</em></li>
          <li>Cho bảng áp suất dưới đây với bước $\Delta z = 500\text{ m}$. Dùng kết quả câu b cho ô còn trống, tính gần đúng $dp/dz$ tại $z = 2000\text{ m}$ bằng sai phân tiến và sai phân trung tâm. Tính sai số tương đối của mỗi cách so với câu b và nhận xét. <em>(0,75 điểm)</em></li>
        </ol>
        <div class="table-wrap" style="max-width:420px;margin:10px auto">
          <table>
            <thead><tr><th>$z$ (m)</th><th>1500</th><th>2000</th><th>2500</th></tr></thead>
            <tbody><tr><td><strong>$p$ (Pa)</strong></td><td>84 540</td><td><strong>?</strong></td><td>74 658</td></tr></tbody>
          </table>
        </div>
      `,
      figure: {
        src: 'assets/hinh3.png',
        caption: 'Hình 3 (gốc từ đề thi mẫu). Cân bằng của phân tố khí và ý nghĩa hình học của đạo hàm, sai phân'
      },
      hint: raw`
        • Từ $p = \rho R T \Rightarrow \rho = \frac{p}{R(T_0 - \beta z)}$, thay vào $\frac{dp}{dz} = -\rho g$ rồi tách biến $\frac{dp}{p}$ và $dz$.
        <br>• Giữ nguyên số mũ $\frac{g}{\beta R} = \frac{9{,}81}{0{,}0065 \times 287} \approx 5{,}258644$ trên máy tính!
        <br>• Câu c: tiến $= \frac{p(2500)-p(2000)}{500}$; trung tâm $= \frac{p(2500)-p(1500)}{1000}$.
      `,
      checks: [
        { label: 'b) p(2000) (Pa)', answer: 79475, tol: 10, unit: 'Pa' },
        { label: 'b) dp/dz đúng (Pa/m)', answer: -9.878, tol: 0.01, unit: 'Pa/m' },
        { label: 'c) Sai phân tiến (Pa/m)', answer: -9.634, tol: 0.01, unit: 'Pa/m' },
        { label: 'c) Sai phân trung tâm (Pa/m)', answer: -9.882, tol: 0.01, unit: 'Pa/m' }
      ],
      steps: [
        {
          title: 'Câu a — Lập dp/dz và tích phân tìm p(z) (0,75 điểm)',
          body: raw`
            <p>Xét phân tố cột khí dày $dz$, diện tích đáy $1\text{ m}^2$ (hình 3a). Điều kiện cân bằng lực theo phương $Oz$ hướng lên:</p>
            $$p - (p + dp) - \rho g\,dz = 0 \;\Longrightarrow\; \frac{dp}{dz} = -\rho g$$
            <p>Thay $\rho = \frac{p}{R T(z)} = \frac{p}{R(T_0 - \beta z)}$ (từ phương trình khí lí tưởng):</p>
            $$\frac{dp}{dz} = -\frac{g\, p}{R(T_0 - \beta z)}$$
            <p>Tách biến và tích phân từ mặt biển $(z = 0, p = p_0)$ đến độ cao $(z, p)$:</p>
            $$\int_{p_0}^{p} \frac{dp}{p} = -\frac{g}{R} \int_0^z \frac{dz}{T_0 - \beta z}$$
            $$\ln\left(\frac{p}{p_0}\right) = -\frac{g}{R}\left[-\frac{1}{\beta}\ln(T_0 - \beta z)\right]_0^z = \frac{g}{\beta R}\ln\left(\frac{T_0 - \beta z}{T_0}\right)$$
            <p>Lũy thừa cơ số $e$ hai vế:</p>
            $$p(z) = p_0\left(1 - \frac{\beta z}{T_0}\right)^{\frac{g}{\beta R}}$$
          `
        },
        {
          title: 'Câu b — Tính p và dp/dz tại z = 2000 m (0,5 điểm)',
          body: raw`
            <p>Tính số mũ (giữ nhiều chữ số để tránh sai số làm tròn):</p>
            $$\frac{g}{\beta R} = \frac{9{,}81}{0{,}0065 \times 287} = \frac{9{,}81}{1{,}8655} \approx 5{,}258644$$
            <p>Tại $z = 2000\text{ m}$: $T(2000) = 288 - 0{,}0065 \times 2000 = 275\text{ K}$, tỷ số $1 - \frac{13}{288} = \frac{275}{288} \approx 0{,}954861$.</p>
            $$p(2000) = 101\,325 \times \left(\frac{275}{288}\right)^{5{,}258644} \approx \mathbf{79\,474{,}8\text{ Pa}} \approx \mathbf{79\,475\text{ Pa}}$$
            <p><em>(Kiểm tra khớp bảng: $p(1500) \approx 84\,539{,}8 \to 84\,540\text{ Pa}$; $p(2500) \approx 74\,658{,}3 \to 74\,658\text{ Pa}$.)</em></p>
            <p>Giá trị chính xác của đạo hàm tại $z = 2000\text{ m}$:</p>
            $$\left.\frac{dp}{dz}\right|_{2000} = -\frac{g \cdot p(2000)}{R \cdot T(2000)} = -\frac{9{,}81 \times 79\,474{,}77}{287 \times 275} \approx \mathbf{-9{,}878\text{ Pa/m}}$$
          `
        },
        {
          title: 'Câu c — Sai phân tiến, sai phân trung tâm & Nhận xét (0,75 điểm)',
          body: raw`
            <p><strong>1. Sai phân tiến</strong> (lấy $p(2000) = 79\,475\text{ Pa}$, khớp quy cách làm tròn nguyên của bảng):</p>
            $$D_+ p = \frac{p(2500) - p(2000)}{\Delta z} = \frac{74\,658 - 79\,475}{500} = \frac{-4817}{500} = \mathbf{-9{,}634\text{ Pa/m}}$$
            <p><em>(Nếu giữ nguyên $79\,474{,}77$ thì $D_+ p = -9{,}6335\text{ Pa/m}$, sai số $2{,}48\%$.)</em></p>
            $$\varepsilon_{\text{tiến}} = \frac{|-9{,}634 - (-9{,}8783)|}{|-9{,}8783|} \times 100\% \approx \mathbf{2{,}47\%}$$
            <p><strong>2. Sai phân trung tâm</strong> (chia cho $2\Delta z = 1000\text{ m}$):</p>
            $$D_0 p = \frac{p(2500) - p(1500)}{2\Delta z} = \frac{74\,658 - 84\,540}{2 \times 500} = \frac{-9882}{1000} = \mathbf{-9{,}882\text{ Pa/m}}$$
            $$\varepsilon_{\text{tt}} = \frac{|-9{,}882 - (-9{,}8783)|}{|-9{,}8783|} \times 100\% \approx \mathbf{0{,}037\%}$$
            <p><strong>3. Nhận xét (ăn trọn điểm ý cuối!):</strong></p>
            <ul>
              <li><strong>Sai phân trung tâm chính xác hơn rất nhiều</strong> (sai số $0{,}037\%$ nhỏ hơn khoảng <strong>67 lần</strong> so với $2{,}47\%$ của sai phân tiến).</li>
              <li><strong>Giải thích giải tích:</strong> Theo khai triển Taylor, sai phân tiến có sai số cắt <em>bậc nhất</em> $O(\Delta z)$ (bỏ sót $\frac{1}{2}p''\Delta z$), trong khi sai phân trung tâm triệt tiêu được số hạng bậc 2 nên có sai số cắt <em>bậc hai</em> $O(\Delta z^2)$.</li>
              <li><strong>Giải thích hình học:</strong> Đường cong $p(z)$ lõm hướng lên trên ($p'' \gt 0$), nên cát tuyến tiến luôn thoải hơn tiếp tuyến ($|D_+ p| \lt |p'|$), còn cát tuyến trung tâm nối hai điểm đối xứng gần như song song với tiếp tuyến tại $z_i$.</li>
            </ul>
          `
        }
      ],
      trap: raw`<strong>Mẹo ghi điểm tối đa:</strong> Khi tích phân $\int \frac{dz}{T_0 - \beta z}$, đừng quên hệ số $-\frac{1}{\beta}$ (vì $d(T_0 - \beta z) = -\beta\,dz$)! Hai dấu trừ triệt tiêu nhau thành dấu <strong>cộng</strong> $+\frac{g}{\beta R}$. Và nhớ kiểm tra lại bằng trực giác: $z$ tăng → $1 - \beta z/T_0 \lt 1$ → nâng lũy thừa dương $5{,}26$ → $p$ <strong>giảm</strong> (đúng!).`
    },

    /* ===================== BÀI 4 (MỞ RỘNG — ĐỘNG HỌC) ===================== */
    {
      id: 'p4',
      num: 'Bài 3.3',
      title: 'Gia tốc cục bộ, gia tốc đối lưu & phương trình đường dòng',
      category: 'ch3',
      catLabel: 'Ch.3 Động học',
      level: 'vd',
      isExam: false,
      points: 'Mở rộng • Mục 4.1–4.3',
      labHref: '#lab-flow2d',
      statement: raw`
        <p>Cho trường vận tốc 2D (đơn vị m, s): $u = 2x(1 + t)$ và $v = -2y(1 + t)$.</p>
        <ol type="a">
          <li>Kiểm tra xem dòng chảy có thỏa mãn phương trình liên tục của chất lỏng không nén được không? Dòng có ổn định và có xoáy không?</li>
          <li>Tính gia tốc cục bộ, gia tốc đối lưu và độ lớn gia tốc toàn phần tại điểm $M(1; 2)$ lúc $t = 1\text{ s}$.</li>
          <li>Viết phương trình đường dòng đi qua điểm $M(1; 2)$ tại thời điểm $t = 1\text{ s}$.</li>
        </ol>
      `,
      hint: raw`
        • Liên tục: tính $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y}$. Xoáy: tính $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}$.
        <br>• Tách riêng $\mathbf{a}_{\text{cb}} = (\frac{\partial u}{\partial t}, \frac{\partial v}{\partial t})$ và $\mathbf{a}_{\text{đl}} = (u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y},\; u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y})$.
        <br>• Đường dòng: giải $\frac{dx}{u} = \frac{dy}{v}$.
      `,
      checks: [
        { label: 'b) a_x toàn phần (m/s²)', answer: 18, tol: 0.05, unit: 'm/s²' },
        { label: 'b) a_y toàn phần (m/s²)', answer: 28, tol: 0.05, unit: 'm/s²' },
        { label: 'b) Độ lớn |a| (m/s²)', answer: 33.29, tol: 0.05, unit: 'm/s²' }
      ],
      steps: [
        {
          title: 'Câu a — Kiểm tra liên tục, tính ổn định & độ xoáy',
          body: raw`
            <p>• <strong>Liên tục:</strong> $\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 2(1+t) + [-2(1+t)] = 0 \Rightarrow$ <strong>thỏa mãn</strong> (dòng không nén được).</p>
            <p>• <strong>Tính ổn định:</strong> Vì $u, v$ phụ thuộc tường minh vào $t$ ($\frac{\partial u}{\partial t} = 2x \neq 0$) $\Rightarrow$ dòng <strong>không ổn định</strong>.</p>
            <p>• <strong>Độ xoáy:</strong> $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0 - 0 = 0 \Rightarrow$ dòng <strong>không xoáy</strong>.</p>
          `
        },
        {
          title: 'Câu b — Gia tốc tại M(1; 2) lúc t = 1 s',
          body: raw`
            <p>Tại $x = 1, y = 2, t = 1$: $u = 2(1)(2) = 4\text{ m/s}$, $v = -2(2)(2) = -8\text{ m/s}$.</p>
            <p>• <strong>Gia tốc cục bộ:</strong></p>
            $$a_{x,\text{cb}} = \frac{\partial u}{\partial t} = 2x = 2\text{ m/s}^2, \qquad a_{y,\text{cb}} = \frac{\partial v}{\partial t} = -2y = -4\text{ m/s}^2$$
            <p>• <strong>Gia tốc đối lưu:</strong></p>
            $$a_{x,\text{đl}} = u\frac{\partial u}{\partial x} + v\frac{\partial u}{\partial y} = 4 \cdot 4 + (-8) \cdot 0 = 16\text{ m/s}^2$$
            $$a_{y,\text{đl}} = u\frac{\partial v}{\partial x} + v\frac{\partial v}{\partial y} = 4 \cdot 0 + (-8)(-4) = 32\text{ m/s}^2$$
            <p>• <strong>Gia tốc toàn phần:</strong> $a_x = 2 + 16 = \mathbf{18\text{ m/s}^2}$; $a_y = -4 + 32 = \mathbf{28\text{ m/s}^2}$.</p>
            $$|\mathbf{a}| = \sqrt{18^2 + 28^2} = \sqrt{1108} \approx \mathbf{33{,}29\text{ m/s}^2}$$
          `
        },
        {
          title: 'Câu c — Phương trình đường dòng qua M(1; 2)',
          body: raw`
            $$\frac{dx}{2x(1+t)} = \frac{dy}{-2y(1+t)} \;\Longrightarrow\; \frac{dx}{x} = -\frac{dy}{y}$$
            <p>Tích phân hai vế: $\ln|x| + \ln|y| = C_1 \Rightarrow xy = C$. Thay $M(1; 2) \Rightarrow C = 2$. Vậy đường dòng là hypebol $\mathbf{xy = 2}$ (trường hợp đặc biệt: hình dạng đường dòng không đổi theo thời gian!).</p>
          `
        }
      ],
      trap: raw`Khi tính $a_{y,\text{đl}}$ ở trên, chú ý dấu: $v = -8$ nhân $\frac{\partial v}{\partial y} = -4$ cho <strong>$+32\text{ m/s}^2$</strong> (dương!).`
    },

    /* ===================== BÀI 5 (MỞ RỘNG — HÀM DÒNG & THẾ) ===================== */
    {
      id: 'p5',
      num: 'Bài 3.4',
      title: 'Hàm dòng ψ, thế vận tốc φ, lưu lượng & tính trực giao',
      category: 'ch3',
      catLabel: 'Ch.3 Động học',
      level: 'vd',
      isExam: false,
      points: 'Mở rộng • Mục 4.1.5–4.1.6',
      labHref: '#lab-flow2d',
      statement: raw`
        <p>Một dòng chảy phẳng 2D không nén được có hàm dòng $\psi = 2x^2 - 2y^2$ (đơn vị $\text{m}^2/\text{s}$, theo quy ước White).</p>
        <ol type="a">
          <li>Tìm các thành phần vận tốc $u, v$ và độ lớn vận tốc tại điểm $B(2; 1)$.</li>
          <li>Tính lưu lượng đơn vị (trên $1\text{ m}$ bề rộng) chảy giữa hai điểm $A(1; 0)$ và $B(2; 1)$.</li>
          <li>Chứng minh dòng chảy là không xoáy, tìm hàm thế vận tốc $\phi(x, y)$ (chọn hằng số $C = 0$) và kiểm tra tính vuông góc giữa đường đẳng thế và đường dòng.</li>
        </ol>
      `,
      hint: raw`
        • Dùng $u = \frac{\partial\psi}{\partial y}$ và $v = -\frac{\partial\psi}{\partial x}$ (cẩn thận dấu trừ!).
        <br>• Lưu lượng đơn vị: $|q| = |\psi(B) - \psi(A)|$.
        <br>• Tìm $\phi$ từ $\frac{\partial\phi}{\partial x} = u \Rightarrow \phi = \int u\,dx + f(y)$, rồi đạo hàm theo $y$ đối chiếu với $v$!
      `,
      checks: [
        { label: 'a) Vận tốc tại B (m/s)', answer: 8.94, tol: 0.05, unit: 'm/s' },
        { label: 'b) Lưu lượng đơn vị |q| (m²/s)', answer: 4, tol: 0.05, unit: 'm²/s' }
      ],
      steps: [
        {
          title: 'Câu a — Vận tốc u, v và độ lớn tại B(2; 1)',
          body: raw`
            $$u = \frac{\partial\psi}{\partial y} = -4y, \qquad v = -\frac{\partial\psi}{\partial x} = -4x$$
            <p>Tại $B(2; 1)$: $u = -4\text{ m/s}$, $v = -8\text{ m/s}$ $\Rightarrow V_B = \sqrt{(-4)^2 + (-8)^2} = \sqrt{80} = 4\sqrt{5} \approx \mathbf{8{,}94\text{ m/s}}$.</p>
          `
        },
        {
          title: 'Câu b — Lưu lượng đơn vị giữa A(1; 0) và B(2; 1)',
          body: raw`
            <p>$\psi(A) = 2(1)^2 - 0 = 2\text{ m}^2/\text{s}$; &nbsp;$\psi(B) = 2(2)^2 - 2(1)^2 = 6\text{ m}^2/\text{s}$.</p>
            $$|q| = |\psi(B) - \psi(A)| = |6 - 2| = \mathbf{4\text{ m}^2/\text{s}} \;\; (= 4\text{ m}^3/\text{s trên 1 m bề rộng})$$
          `
        },
        {
          title: 'Câu c — Kiểm tra không xoáy, tìm φ và chứng minh trực giao',
          body: raw`
            <p>• <strong>Không xoáy:</strong> $\zeta_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = (-4) - (-4) = 0 \Rightarrow$ dòng không xoáy (và $\nabla^2\psi = 4 - 4 = 0$), suy ra <strong>tồn tại $\phi$</strong>.</p>
            <p>• <strong>Tìm $\phi$:</strong></p>
            $$\frac{\partial\phi}{\partial x} = u = -4y \;\Longrightarrow\; \phi(x, y) = -4xy + f(y)$$
            <p>Đạo hàm theo $y$ và cho bằng $v$: $\frac{\partial\phi}{\partial y} = -4x + f'(y) = -4x \Rightarrow f'(y) = 0 \Rightarrow f(y) = C = 0$. Vậy $\mathbf{\phi(x, y) = -4xy}$.</p>
            <p>• <strong>Kiểm tra trực giao:</strong> $\nabla\psi = (4x, -4y)$ và $\nabla\phi = (-4y, -4x)$. Tích vô hướng:</p>
            $$\nabla\psi \cdot \nabla\phi = (4x)(-4y) + (-4y)(-4x) = -16xy + 16xy = 0 \;\Longrightarrow\; \text{luôn vuông góc!}$$
          `
        }
      ],
      trap: raw`Đừng quên cộng hàm $f(y)$ (không phải hằng số $C$) khi tích phân $\frac{\partial\phi}{\partial x}$ theo $x$! Trong bài khác (như $u = 2x, v = -2y + 3$), $f(y) = -y^2 + 3y$ khác 0.`
    },

    /* ===================== BÀI 6 (MỞ RỘNG — VENTURI) ===================== */
    {
      id: 'p6',
      num: 'Bài 4.3',
      title: 'Ống Venturi nằm ngang kết hợp áp kế thủy ngân',
      category: 'ch4',
      catLabel: 'Ch.4 Bernoulli',
      level: 'vd',
      isExam: false,
      points: 'Mở rộng • Mục 4.4',
      labHref: '#lab-venturi',
      statement: raw`
        <p>Nước ($\rho = 1000\text{ kg/m}^3$) chảy ổn định, coi là lý tưởng qua một ống Venturi đặt nằm ngang có đường kính đầu vào $D_1 = 20\text{ cm}$ và cổ ống $D_2 = 10\text{ cm}$. Một áp kế vi sai chữ U chứa thủy ngân ($\rho_{\text{Hg}} = 13\,600\text{ kg/m}^3$) nối giữa mặt cắt (1) và (2) đo được độ chênh mực thủy ngân $h_{\text{Hg}} = 15\text{ cm}$.</p>
        <ol type="a">
          <li>Tính hiệu áp suất $p_1 - p_2$ giữa hai mặt cắt.</li>
          <li>Tính vận tốc $V_1, V_2$ và lưu lượng $Q$ qua ống (theo lít/s).</li>
        </ol>
      `,
      hint: raw`
        • Do phía trên thủy ngân là cột nước cùng chiều cao $h_{\text{Hg}}$, áp kế cho $p_1 - p_2 = (\rho_{\text{Hg}} - \rho) g h_{\text{Hg}}$ (chú ý <strong>trừ $\rho$</strong>!).
        <br>• $A_1 / A_2 = (D_1 / D_2)^2 = 4 \Rightarrow V_2 = 4 V_1$.
      `,
      checks: [
        { label: 'a) p₁ − p₂ (Pa)', answer: 18541, tol: 30, unit: 'Pa' },
        { label: 'b) Vận tốc V₁ (m/s)', answer: 1.57, tol: 0.02, unit: 'm/s' },
        { label: 'b) Lưu lượng Q (lít/s)', answer: 49.4, tol: 0.3, unit: 'lít/s' }
      ],
      steps: [
        {
          title: 'Câu a — Hiệu áp suất p₁ − p₂ từ áp kế chữ U',
          body: raw`
            <p>Viết quy tắc nhảy tầng từ mặt cắt (1) sang (2) qua đáy chữ U (mực thủy ngân nhánh 1 thấp hơn nhánh 2 đúng $h_{\text{Hg}} = 0{,}15\text{ m}$):</p>
            $$p_1 - p_2 = (\rho_{\text{Hg}} - \rho) g h_{\text{Hg}} = (13\,600 - 1000) \times 9{,}81 \times 0{,}15 = \mathbf{18\,540{,}9\text{ Pa}}$$
          `
        },
        {
          title: 'Câu b — Vận tốc V₁, V₂ và lưu lượng Q',
          body: raw`
            <p>Diện tích mặt cắt: $A_1 = \frac{\pi D_1^2}{4} = \frac{\pi (0{,}2)^2}{4} = 0{,}03142\text{ m}^2$; &nbsp;tỷ số $\frac{A_1}{A_2} = \left(\frac{20}{10}\right)^2 = 4$.</p>
            <p>Từ PT liên tục: $V_2 = 4 V_1$. Áp dụng Bernoulli cho ống nằm ngang ($z_1 = z_2$):</p>
            $$p_1 - p_2 = \frac{1}{2}\rho(V_2^2 - V_1^2) = \frac{1}{2}\rho(16 V_1^2 - V_1^2) = 7{,}5\,\rho V_1^2$$
            $$V_1 = \sqrt{\frac{18\,540{,}9}{7{,}5 \times 1000}} = \sqrt{2{,}4721} \approx \mathbf{1{,}572\text{ m/s}}$$
            $$V_2 = 4 V_1 \approx \mathbf{6{,}289\text{ m/s}}$$
            $$Q = A_1 V_1 = 0{,}031416 \times 1{,}5723 \approx 0{,}0494\text{ m}^3/\text{s} \approx \mathbf{49{,}4\text{ lít/s}}$$
          `
        }
      ],
      trap: raw`<strong>2 lỗi phổ biến:</strong> (1) Quên trừ $\rho$ nước trong $(\rho_{\text{Hg}} - \rho) g h_{\text{Hg}}$ (chỉ bỏ qua $\rho$ khi chất lưu trong ống là <em>khí</em>!). (2) Quên bình phương tỷ số đường kính $(D_1/D_2)^2 = 4$, viết nhầm thành $2$!`
    },

    /* ===================== BÀI 7 (MỞ RỘNG — XI-PHÔNG) ===================== */
    {
      id: 'p7',
      num: 'Bài 4.4',
      title: 'Ống xi-phông (Torricelli & áp suất chân không tại đỉnh)',
      category: 'ch4',
      catLabel: 'Ch.4 Bernoulli',
      level: 'vd',
      isExam: false,
      points: 'Mở rộng • Mục 4.4',
      labHref: '#lab-venturi',
      statement: raw`
        <p>Một ống xi-phông đường kính đều $d = 5\text{ cm}$ hút nước từ bể chứa rất lớn. Mặt thoáng bể $A$ có cao trình $z_A = 3\text{ m}$, đỉnh cong cao nhất $B$ của ống ở cao trình $z_B = 5\text{ m}$, và đầu ra tự do $C$ ở cao trình $z_C = 0\text{ m}$. Bỏ qua ma sát; cho $p_a = 101\,325\text{ Pa}$.</p>
        <ol type="a">
          <li>Tính vận tốc nước phun ra tại $C$ và lưu lượng $Q$ (lít/s).</li>
          <li>Tính áp suất dư và áp suất tuyệt đối tại đỉnh $B$.</li>
          <li>Đỉnh $B$ có thể nâng cao tối đa bao nhiêu <em>so với mặt thoáng $A$</em> để nước không bị hóa hơi (xâm thực), biết áp suất hơi bão hòa $p_v = 2340\text{ Pa}$ (tuyệt đối)?</li>
        </ol>
      `,
      hint: raw`
        • Viết Bernoulli từ $A$ đến $C$ ($p_A = p_C = p_a$, $V_A \approx 0$).
        <br>• Do ống có đường kính đều nên $V_B = V_C$! Viết Bernoulli từ $A$ đến $B$ (hoặc $B$ đến $C$).
        <br>• Điều kiện không hóa hơi: $p_{B,\text{tđ}} \ge p_v$.
      `,
      checks: [
        { label: 'a) Vận tốc V_C (m/s)', answer: 7.67, tol: 0.02, unit: 'm/s' },
        { label: 'a) Lưu lượng Q (lít/s)', answer: 15.06, tol: 0.1, unit: 'lít/s' },
        { label: 'b) p_B dư (kPa)', answer: -49.05, tol: 0.1, unit: 'kPa' },
        { label: 'c) Cao tối đa trên A (m)', answer: 7.09, tol: 0.05, unit: 'm' }
      ],
      steps: [
        {
          title: 'Câu a — Vận tốc tại C và lưu lượng Q',
          body: raw`
            <p>Áp dụng Bernoulli (dư) giữa $A$ ($p_A = 0, V_A \approx 0, z_A = 3\text{ m}$) và $C$ ($p_C = 0, z_C = 0$):</p>
            $$z_A = \frac{V_C^2}{2g} \;\Longrightarrow\; V_C = \sqrt{2 g z_A} = \sqrt{2 \times 9{,}81 \times 3} = \sqrt{58{,}86} \approx \mathbf{7{,}672\text{ m/s}}$$
            <p>Lưu lượng: $Q = \frac{\pi d^2}{4} V_C = \frac{\pi (0{,}05)^2}{4}\times 7{,}672 \approx 0{,}01506\text{ m}^3/\text{s} \approx \mathbf{15{,}06\text{ lít/s}}$.</p>
          `
        },
        {
          title: 'Câu b — Áp suất tại đỉnh B',
          body: raw`
            <p>Do tiết diện ống không đổi: $V_B = V_C$. Viết Bernoulli giữa $B$ và $C$:</p>
            $$\frac{p_{B,d}}{\rho g} + \frac{V_B^2}{2g} + z_B = 0 + \frac{V_C^2}{2g} + z_C \;\Longrightarrow\; p_{B,d} = -\rho g(z_B - z_C)$$
            $$p_{B,d} = -1000 \times 9{,}81 \times 5 = \mathbf{-49\,050\text{ Pa}} = \mathbf{-49{,}05\text{ kPa}}$$
            <p>(Tức áp suất chân không là $49{,}05\text{ kPa}$.) Áp suất tuyệt đối: $p_{B,\text{tđ}} = p_a + p_{B,d} = 101\,325 - 49\,050 = \mathbf{52\,275\text{ Pa}}$.</p>
          `
        },
        {
          title: 'Câu c — Độ cao tối đa của đỉnh B',
          body: raw`
            <p>Điều kiện $p_{B,\text{tđ}} = p_a - \rho g z_B \ge p_v$:</p>
            $$z_{B,\max} = \frac{p_a - p_v}{\rho g} = \frac{101\,325 - 2340}{9810} \approx 10{,}09\text{ m} \;\; (\text{so với đầu ra } C)$$
            <p>So với mặt thoáng $A$ ($z_A = 3\text{ m}$): $h_{\max} = 10{,}09 - 3 = \mathbf{7{,}09\text{ m}}$.</p>
          `
        }
      ],
      trap: raw`Đọc kỹ câu hỏi: $z_{B,\max} = 10{,}09\text{ m}$ là đo từ <em>đầu ra $C$</em>, nên phải trừ đi $z_A = 3\text{ m}$ mới ra độ cao so với mặt thoáng bể!`
    },

    /* ===================== BÀI 8 (MỞ RỘNG — ÁP KẾ NHIỀU CHẤT LỎNG) ===================== */
    {
      id: 'p8',
      num: 'Bài 2.2',
      title: 'Áp kế chữ U nhiều chất lỏng (nước – thủy ngân – dầu)',
      category: 'ch2',
      catLabel: 'Ch.2 Tĩnh học',
      level: 'th',
      isExam: false,
      points: 'Mở rộng • White §2.4',
      labHref: '#lab-utube',
      statement: raw`
        <p>Một bình kín $A$ chứa nước ($\rho_n = 1000\text{ kg/m}^3$) được nối với áp kế chữ U. Từ tâm bình $A$, đi xuống $h_1 = 40\text{ cm}$ nước thì gặp mặt phân cách nước – thủy ngân ($\rho_{\text{Hg}} = 13\,600\text{ kg/m}^3$). Ở nhánh phải, cột thủy ngân cao hơn mặt phân cách $h_2 = 25\text{ cm}$; phía trên thủy ngân là lớp dầu ($\rho_d = 800\text{ kg/m}^3$) dày $h_3 = 50\text{ cm}$ hở ra khí quyển ($p_a = 101\,325\text{ Pa}$).</p>
        <p>Tính áp suất dư và áp suất tuyệt đối tại tâm bình $A$.</p>
      `,
      hint: raw`Áp dụng quy tắc nhảy tầng từ $A$ sang mặt thoáng khí quyển ($p_d = 0$): đi xuống cộng $+\rho g h$, đi lên trừ $-\rho g h$.`,
      checks: [
        { label: 'p_A dư (kPa)', answer: 33.354, tol: 0.05, unit: 'kPa' },
        { label: 'p_A tuyệt đối (Pa)', answer: 134679, tol: 50, unit: 'Pa' }
      ],
      steps: [
        {
          title: 'Bước 1 — Thiết lập phương trình nhảy tầng (áp suất dư)',
          body: raw`
            <p>Xuất phát từ $A$ ($p_{A,d}$): đi xuống $0{,}4\text{ m}$ nước, nhảy ngang qua nhánh phải (cùng trong thủy ngân liên tục!), đi lên $0{,}25\text{ m}$ thủy ngân, đi lên tiếp $0{,}5\text{ m}$ dầu ra khí quyển ($p_d = 0$):</p>
            $$p_{A,d} + \rho_n g h_1 - \rho_{\text{Hg}} g h_2 - \rho_d g h_3 = 0$$
          `
        },
        {
          title: 'Bước 2 — Thay số',
          body: raw`
            $$p_{A,d} = g(\rho_{\text{Hg}} h_2 + \rho_d h_3 - \rho_n h_1) = 9{,}81(13\,600\times 0{,}25 + 800\times 0{,}5 - 1000\times 0{,}4)$$
            $$p_{A,d} = 9{,}81(3400 + 400 - 400) = 9{,}81 \times 3400 = \mathbf{33\,354\text{ Pa}} = \mathbf{33{,}354\text{ kPa}}$$
            $$p_{A,\text{tđ}} = p_a + p_{A,d} = 101\,325 + 33\,354 = \mathbf{134\,679\text{ Pa}}$$
          `
        }
      ],
      trap: raw`Tuyệt đối không được nhảy ngang qua mực dầu hoặc mực nước nếu bên dưới hai nhánh <em>không nối thông</em> bởi cùng một chất lỏng đó!`
    },

    /* ===================== BÀI 9 (MỞ RỘNG — NAVIER-STOKES) ===================== */
    {
      id: 'p9',
      num: 'Bài 5.3',
      title: 'Rút gọn Navier–Stokes: Dòng Poiseuille giữa hai bản phẳng',
      category: 'ch5',
      catLabel: 'Ch.5 N–S & FDM',
      level: 'vd',
      isExam: false,
      points: 'Mở rộng • Slide & White §4.10',
      labHref: '#lab-couette',
      statement: raw`
        <p>Xét dòng chảy tầng, ổn định, không nén được, 2D (nằm ngang, bỏ qua trọng lực theo $Ox$) và phát triển đầy đủ dọc theo trục $Ox$ ($v = 0, w = 0$) kẹp giữa hai bản phẳng cố định song song đặt tại $y = -h$ và $y = +h$, chịu gradient áp suất không đổi $\frac{dp}{dx} = -120\text{ Pa/m}$. Cho $h = 1\text{ cm}$, độ nhớt động lực $\mu = 0{,}1\text{ Pa}\cdot\text{s}$.</p>
        <ol type="a">
          <li>Từ phương trình liên tục và phương trình Navier–Stokes (trục $Ox$), rút gọn và tích phân tìm phân bố vận tốc $u(y)$.</li>
          <li>Tính vận tốc cực đại $u_{\max}$, vận tốc trung bình $u_{\text{tb}}$ và ứng suất cắt tại thành $\tau_w$.</li>
        </ol>
      `,
      hint: raw`
        • Liên tục với $v = w = 0 \Rightarrow \frac{\partial u}{\partial x} = 0 \Rightarrow u$ chỉ phụ thuộc $y$!
        <br>• Gạch tất cả số hạng chứa $\frac{\partial}{\partial t}, \frac{\partial}{\partial x}, \frac{\partial}{\partial z}, v, w$ trong N–S trục $Ox$ → còn $0 = -\frac{dp}{dx} + \mu\frac{d^2 u}{dy^2}$.
        <br>• Tích phân 2 lần và áp điều kiện không trượt $u(\pm h) = 0$.
      `,
      checks: [
        { label: 'b) u_max (m/s)', answer: 0.06, tol: 0.002, unit: 'm/s' },
        { label: 'b) u_tb (m/s)', answer: 0.04, tol: 0.002, unit: 'm/s' },
        { label: 'b) Ứng suất thành τ_w (Pa)', answer: 1.2, tol: 0.05, unit: 'Pa' }
      ],
      steps: [
        {
          title: 'Câu a — Rút gọn Navier–Stokes & Tìm u(y)',
          body: raw`
            <p>• <strong>PT liên tục:</strong> $\frac{\partial u}{\partial x} + \cancel{\frac{\partial v}{\partial y}} + \cancel{\frac{\partial w}{\partial z}} = 0 \Rightarrow \frac{\partial u}{\partial x} = 0$. Vì 2D nên $u = u(y)$.</p>
            <p>• <strong>N–S trục $Ox$:</strong></p>
            $$\rho\left(\cancel{\frac{\partial u}{\partial t}} + u\cancel{\frac{\partial u}{\partial x}} + \cancel{v}\frac{\partial u}{\partial y} + \cancel{w}\frac{\partial u}{\partial z}\right) = -\frac{\partial p}{\partial x} + \mu\left(\cancel{\frac{\partial^2 u}{\partial x^2}} + \frac{\partial^2 u}{\partial y^2} + \cancel{\frac{\partial^2 u}{\partial z^2}}\right)$$
            $$\Longrightarrow\; \frac{d^2 u}{dy^2} = \frac{1}{\mu}\frac{dp}{dx}$$
            <p>Tích phân hai lần theo $y$: $u(y) = \frac{1}{2\mu}\frac{dp}{dx} y^2 + C_1 y + C_2$.</p>
            <p>Áp điều kiện biên không trượt $u(+h) = 0$ và $u(-h) = 0 \Rightarrow C_1 = 0$ và $C_2 = -\frac{h^2}{2\mu}\frac{dp}{dx}$:</p>
            $$u(y) = \frac{1}{2\mu}\left(-\frac{dp}{dx}\right)(h^2 - y^2) \;\; (\text{dạng parabol!})$$
          `
        },
        {
          title: 'Câu b — Tính u_max, u_tb và τ_w',
          body: raw`
            <p>• Đạt cực đại tại tâm khe ($y = 0$), với $-\frac{dp}{dx} = +120\text{ Pa/m}$, $h = 0{,}01\text{ m}$:</p>
            $$u_{\max} = \frac{120 \times (0{,}01)^2}{2 \times 0{,}1} = \mathbf{0{,}06\text{ m/s}}$$
            <p>• Lưu lượng đơn vị $q = \int_{-h}^{h} u(y)\,dy = \frac{2 h^3}{3\mu}\left(-\frac{dp}{dx}\right)$, suy ra:</p>
            $$u_{\text{tb}} = \frac{q}{2h} = \frac{2}{3} u_{\max} = \mathbf{0{,}04\text{ m/s}}$$
            <p>• Ứng suất cắt: $\tau(y) = \mu\frac{du}{dy} = y\frac{dp}{dx}$. Tại thành $y = \pm h$: $|\tau_w| = h\left|\frac{dp}{dx}\right| = 0{,}01 \times 120 = \mathbf{1{,}2\text{ Pa}}$.</p>
          `
        }
      ],
      trap: raw`Dòng chảy về phía $+Ox$ nên áp suất <strong>giảm</strong> dọc theo $x$, tức $\frac{dp}{dx} \lt 0$ (vì vậy $-\frac{dp}{dx} \gt 0$ mới cho $u \gt 0$!).`
    }
  ];

  root.FM = root.FM || {};
  root.FM.PROBLEMS = PROBLEMS;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PROBLEMS: PROBLEMS };
  }
})(typeof window !== 'undefined' ? window : global);
