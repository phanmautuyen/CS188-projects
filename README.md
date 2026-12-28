# ALLINTHREE | Bài tập lớn môn Cơ sở Trí tuệ nhân tạo

Thưa thầy,

Nhóm ALLINTHREE chúng em xin gửi thầy bài tập lớn dựa trên bộ bài tập CS188 của UC Berkeley. Ngoài báo cáo và mã nguồn Python, nhóm em có làm thêm một trang web để thầy có thể xem từng bước chạy của thuật toán mà không cần cài Python.

## [🚀 Mời thầy xem và chạy thử bản mô phỏng](https://phanmautuyen.github.io/CS188-projects/)

Thầy có thể thử chọn **Tìm kiếm**, nhấn **Từng bước** rồi đổi từ BFS sang A* để xem hai thuật toán duyệt mê cung khác nhau thế nào. Ở mục **Học máy**, thầy có thể tự viết một chữ số để xem mô hình dự đoán.

[Mã nguồn web](docs/) · [Báo cáo Word](Bao-cao-CS188.docx) · [Nhật ký kiểm thử](logs/) · [Dữ liệu thí nghiệm](extension/results.csv) · [Đề bài UC Berkeley](https://inst.eecs.berkeley.edu/~cs188/sp26/projects/)

Trong ba project đầu, nhóm em dùng Pacman và Gridworld để tìm hiểu cách tác tử tìm đường, xử lý khi gặp đối thủ và học từ phần thưởng. Ở Project 5, chúng em dùng PyTorch để huấn luyện các mô hình học máy. Từ bài toán tìm đường ở Project 1, nhóm em thử thay đổi chi phí di chuyển trên 15 bản đồ. **Nếu mỗi ô có chi phí di chuyển khác nhau, đường ít bước nhất có còn là đường ít tốn kém nhất không?**

## Kết quả và mã nguồn

Nhóm em sắp xếp các project theo thứ tự từng chương trong báo cáo. Thầy có thể nhấn vào tên project để xem mã nguồn hoặc nhấn vào số điểm để xem kết quả nhóm em chạy trên máy.

| Chương báo cáo | Thư mục | Nội dung | Điểm trong log |
|---|---|---|---:|
| 1 | [Project 1 · Search](search/search/) | DFS, BFS, UCS, A*, heuristic cho bài toán tìm đường | [26/25](logs/search.log) |
| 2 | [Project 2 · Multi-Agent Search](multiagent/multiagent/) | Reflex Agent, Minimax, Alpha-Beta, Expectimax | [25/25](logs/multi-complete.log) |
| 3 | [Project 3 · Reinforcement Learning](reinforcement/reinforcement/) | Value Iteration, Q-Learning, Approximate Q-Learning | [26/25](logs/reinforcement.log) |
| 4 | [Project 5 · Machine Learning](machinelearning/machinelearning/) | Perceptron, hồi quy, MLP, RNN, CNN, attention | [25/25](logs/ml-headless.log) |
| 5 | [Phần mở rộng](extension/) | 15 bản đồ × 5 cấu hình tìm kiếm | [75 kết quả](extension/results.csv) |

Hai project có điểm trên 25 vì bộ chấm tự động (autograder) tính thêm điểm thưởng ở Q7 của Project 1 (5/4) và Q4 của Project 3 (1/0). Nhóm em cũng lưu riêng [kết quả kiểm tra lại Q3 của Project 3](logs/reinforcement-q3-cap-nhat.log).

## Cách chạy mã nguồn Python trên Windows

Nếu thầy muốn chạy lại bài trên máy, thầy có thể chọn **Code → Download ZIP** rồi giải nén hoặc dùng hai lệnh sau trong PowerShell.

```powershell
git clone https://github.com/phanmautuyen/CS188-projects.git
cd CS188-projects
```

Trong VS Code, chọn **File → Open Folder** và mở thư mục chứa cả `README.md` lẫn `Bao-cao-CS188.docx`. Chọn **Terminal → New Terminal** và dùng PowerShell. Khuyến nghị Python 3.12 có Tkinter để chạy demo đồ họa.

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install torch --index-url https://download.pytorch.org/whl/cpu
.\.venv\Scripts\python.exe -m pip install numpy matplotlib
```

**Chạy khối sau mỗi lần mở Terminal mới** tại thư mục gốc. Biến `$py` lưu đường dẫn tuyệt đối tới Python của môi trường ảo nên vẫn dùng được khi chuyển thư mục. Hai biến còn lại giới hạn số luồng CPU khi huấn luyện.

```powershell
$py = (Resolve-Path .\.venv\Scripts\python.exe).Path
$env:OMP_NUM_THREADS = "1"
$env:OPENBLAS_NUM_THREADS = "1"
```

## Chạy autograder

Mỗi project có thể chạy riêng. Các nhóm lệnh dưới đây đều bắt đầu và kết thúc ở thư mục gốc. Cuối mỗi lần chạy, autograder hiển thị điểm từng câu và tổng điểm ở dòng `Total` để thầy tiện đối chiếu với bảng trên.

### Project 1 · Search

```powershell
Push-Location .\search\search
& $py autograder.py --no-graphics
Pop-Location
```

### Project 2 · Multi-Agent Search

```powershell
Push-Location .\multiagent\multiagent
& $py autograder.py --no-graphics
Pop-Location
```

### Project 3 · Reinforcement Learning

```powershell
Push-Location .\reinforcement\reinforcement
& $py autograder.py --no-graphics
Pop-Location
```

Để kiểm tra riêng Q3, thay dòng gọi autograder trong khối trên bằng `& $py autograder.py --no-graphics -q q3`.

### Project 5 · Machine Learning

```powershell
Push-Location .\machinelearning\machinelearning
& $py autograder.py --no-graphics
Pop-Location
```

Để chạy một câu, thay `q5` bằng mã câu trong bảng. Lệnh mặc định dưới đây kiểm tra CNN.

```powershell
Push-Location .\machinelearning\machinelearning
& $py autograder.py --no-graphics -q q5
Pop-Location
```

| Mã | Bài toán | Kết quả tham chiếu trong [log Project 5](logs/ml-headless.log) | Điểm |
|---|---|---|---:|
| `q1` | Perceptron | Đạt kiểm tra dự đoán và cập nhật trọng số | 5/5 |
| `q2` | Hồi quy hàm sin | MSE 0,008049 | 5/5 |
| `q3` | Phân loại chữ số bằng MLP | 97,62% | 5/5 |
| `q4` | Nhận dạng ngôn ngữ bằng RNN | 88,20% | 5/5 |
| `q5` | Phân loại chữ số bằng CNN | 49/50 ảnh đúng sau 5 epoch (98,00%) | 3/3 |
| `q6` | Causal self-attention | Đầu ra khớp phép tính tham chiếu | 2/2 |

Các lần huấn luyện có thể cho kết quả khác nhau. Trong [100 lần kiểm tra CNN với seed từ 0 đến 99](logs/q5-seeds.csv), cả 100 lần đều đạt 3/3, độ chính xác trung bình là 96,98%. Theo cách chia dữ liệu trong [backend.py](machinelearning/machinelearning/backend.py), cả 50 ảnh chấm Q5 đều thuộc 200 ảnh huấn luyện. Vì vậy, không thể dùng hai tỷ lệ ở Q3 và Q5 để kết luận mô hình nào tốt hơn trên ảnh mới.

## Chạy thử Pacman và Gridworld trên máy

Các lệnh trong mỗi khối chạy lần lượt. Để chỉ xem một demo, giữ hai dòng chuyển thư mục và dòng lệnh tương ứng. Có thể thêm `-q` vào cuối lệnh Pacman hoặc `-t -q` vào cuối lệnh Gridworld để chạy không cần cửa sổ đồ họa.

### So sánh bốn cách tìm đường

```powershell
Push-Location .\search\search
& $py pacman.py -l mediumMaze -p SearchAgent -a fn=dfs
& $py pacman.py -l mediumMaze -p SearchAgent -a fn=bfs
& $py pacman.py -l mediumMaze -p SearchAgent -a fn=ucs
& $py pacman.py -l mediumMaze -p SearchAgent -a "fn=astar,heuristic=manhattanHeuristic"
Pop-Location
```

Khi chạy trên cùng mê cung `mediumMaze`, nhóm em thấy BFS và A* đều tìm được đường có chi phí 68. Điểm khác biệt nằm ở số nút cần mở rộng. BFS mở rộng 269 nút, còn A* chỉ mở rộng 221 nút.

### So sánh tác tử trên cùng bản đồ

```powershell
Push-Location .\multiagent\multiagent
& $py pacman.py -l minimaxClassic -p MinimaxAgent -a depth=2 -f
& $py pacman.py -l minimaxClassic -p AlphaBetaAgent -a depth=2 -f
& $py pacman.py -l minimaxClassic -p ExpectimaxAgent -a depth=2 -f
Pop-Location
```

Để dễ so sánh, nhóm em đặt độ sâu bằng 2 cho cả ba tác tử và dùng `-f` để cố định seed. Khi chạy thử, thầy có thể quan sát cách Pacman chọn hướng đi lúc ma đến gần và so sánh điểm cuối ván.

### Quan sát Q-Learning trong Gridworld

```powershell
Push-Location .\reinforcement\reinforcement
& $py gridworld.py -a q -k 10
Pop-Location
```

Ví dụ trên cho thấy giá trị Q của từng hành động thay đổi qua 10 lượt học. Thầy có thể đổi `-k 10` thành `-k 100` để xem tác tử học tiếp như thế nào.

## Cách chạy lại các thí nghiệm trong báo cáo

### Chương 4 · Kiến trúc và siêu tham số MLP

```powershell
& $py machinelearning/machinelearning/project5_mnist_trials.py
```

Ở Bảng 4.1, nhóm em dùng độ chính xác trên tập validation, tương ứng với cột `dev_accuracy_pct` trong [kết quả của năm cấu hình](logs/project5_mnist_trials.csv). Bảng 4.2 ghi kết quả kiểm tra của autograder.

### Chương 4 · Character-GPT tùy chọn

```powershell
& $py extension/gpt_smoke.py
```

Lệnh trên huấn luyện nhanh với một đoạn văn ngắn và sinh thử văn bản. So sánh mức giảm loss với [log Q7](logs/gpt-smoke.log). Q7 nằm ngoài 25 điểm của Project 5.

Để huấn luyện trên [văn bản Shakespeare do Berkeley cung cấp](https://inst.eecs.berkeley.edu/~cs188/sp26/assets/projects/input.txt), chạy lệnh dưới đây. Chương trình đọc `input.txt` cùng thư mục với `chargpt.py` và mặc định chạy 10.000 vòng.

```powershell
& $py machinelearning/machinelearning/chargpt.py
```

### Chương 5 · Tìm đường trên lưới có trọng số

```powershell
& $py extension/benchmark.py extension/results-moi.csv
& $py extension/plot.py extension/results-moi.csv --figure-dir extension/figures-moi
```

Hai lệnh ghi kết quả mới vào các đường dẫn riêng để giữ nguyên [CSV dùng trong báo cáo](extension/results.csv).

- `results-moi.csv` gồm 75 dòng dữ liệu. Ghép các dòng theo `size`, `seed` và `algorithm` để so sánh số bước (`steps`), chi phí (`cost`) và số trạng thái mở rộng (`expanded`). Thời gian chạy phụ thuộc vào máy.
- `figures-moi/ban-do.png` minh họa đường đi trên bản đồ 91 × 91.
- `figures-moi/mo-rong.png` so sánh số trạng thái mở rộng giữa các cấu hình.

## Nguồn học liệu

Mã khung, dữ liệu và autograder thuộc [UC Berkeley CS188, Spring 2026](https://inst.eecs.berkeley.edu/~cs188/sp26/projects/). Các tệp nguồn giữ nguyên thông báo bản quyền và điều kiện sử dụng của [Berkeley AI](https://ai.berkeley.edu/).

Nhóm ALLINTHREE chúng em cảm ơn thầy đã dành thời gian xem bài. Chúng em mong nhận được góp ý của thầy để hoàn thiện bài làm ạ.
