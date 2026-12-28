# ALLINTHREE | MÔ PHỎNG

## [🚀 NHẤN VÀO ĐÂY ĐỂ CHẠY DEMO TRỰC TUYẾN](https://phanmautuyen.github.io/CS188-projects/)

*Trải nghiệm các thuật toán ngay trên trình duyệt, không cần tải mã nguồn hay cài đặt Python.*

Chọn một trong năm mục để thử tìm đường, quan sát các tác tử, học với Gridworld, vẽ chữ số hoặc so sánh thuật toán trên 15 bản đồ có trọng số.

### CS188 · Bài tập lớn môn Cơ sở Trí tuệ nhân tạo

[Mã nguồn web](docs/) · [Báo cáo Word](Bao-cao-CS188.docx) · [Nhật ký kiểm thử](logs/) · [Dữ liệu thí nghiệm](extension/results.csv) · [Đề bài UC Berkeley](https://inst.eecs.berkeley.edu/~cs188/sp26/projects/)

Dự án dùng Pacman và Gridworld để khảo sát các thuật toán tìm kiếm, ra quyết định và học tăng cường. Phần học máy triển khai các mô hình bằng PyTorch. Phần mở rộng so sánh chi phí đường đi và số trạng thái mà mỗi thuật toán mở rộng trên lưới có trọng số.

## Kết quả và mã nguồn

Mỗi dòng liên kết đến thư mục chạy và log của lần chấm cục bộ. Có thể xem kết quả trực tiếp trong log hoặc chạy lại theo hướng dẫn bên dưới.

| Chương báo cáo | Thư mục | Nội dung | Điểm trong log |
|---|---|---|---:|
| 1 | [Project 1 · Search](search/search/) | DFS, BFS, UCS, A*, heuristic cho bài toán tìm đường | [26/25](logs/search.log) |
| 2 | [Project 2 · Multi-Agent Search](multiagent/multiagent/) | Reflex Agent, Minimax, Alpha-Beta, Expectimax | [25/25](logs/multi-complete.log) |
| 3 | [Project 3 · Reinforcement Learning](reinforcement/reinforcement/) | Value Iteration, Q-Learning, Approximate Q-Learning | [26/25](logs/reinforcement.log) |
| 4 | [Project 5 · Machine Learning](machinelearning/machinelearning/) | Perceptron, hồi quy, MLP, RNN, CNN, attention | [25/25](logs/ml-headless.log) |
| 5 | [Phần mở rộng](extension/) | 15 bản đồ × 5 cấu hình tìm kiếm | [75 kết quả](extension/results.csv) |

**Điểm thưởng** nằm ở Q7 của Project 1 (5/4) và Q4 của Project 3 (1/0). Đây là điểm do autograder cục bộ ghi nhận. Xem thêm [lần kiểm tra riêng Q3 của Project 3](logs/reinforcement-q3-cap-nhat.log).

## Tải và thiết lập trên Windows

Chọn **Code → Download ZIP** trên GitHub rồi giải nén, hoặc dùng Git trong PowerShell.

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

Mỗi khối lệnh bắt đầu và kết thúc tại thư mục gốc. Có thể chạy từng project độc lập. Đọc điểm từng câu và dòng `Total` cuối mỗi lần chạy, rồi đối chiếu với log trong bảng trên.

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

## Demo trực quan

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

Quan sát chi phí đường đi và số nút mở rộng trong Terminal. Trên `mediumMaze`, BFS và A* đều tìm được đường có chi phí 68. Trong lần kiểm tra, A* mở rộng 221 nút, còn BFS mở rộng 269 nút.

### So sánh tác tử trên cùng bản đồ

```powershell
Push-Location .\multiagent\multiagent
& $py pacman.py -l minimaxClassic -p MinimaxAgent -a depth=2 -f
& $py pacman.py -l minimaxClassic -p AlphaBetaAgent -a depth=2 -f
& $py pacman.py -l minimaxClassic -p ExpectimaxAgent -a depth=2 -f
Pop-Location
```

Cả ba tác tử dùng độ sâu 2. Tùy chọn `-f` cố định seed để dễ chạy lại. So sánh quyết định của Pacman khi ma đến gần và điểm cuối ván.

### Quan sát Q-Learning trong Gridworld

```powershell
Push-Location .\reinforcement\reinforcement
& $py gridworld.py -a q -k 10
Pop-Location
```

Theo dõi giá trị Q của từng hành động qua 10 lượt học. Đổi `-k 10` thành `-k 100` để quan sát quá trình học lâu hơn.

## Tái lập thí nghiệm trong báo cáo

### Chương 4 · Kiến trúc và siêu tham số MLP

```powershell
& $py machinelearning/machinelearning/project5_mnist_trials.py
```

Đối chiếu cột `dev_accuracy_pct` với [kết quả năm cấu hình](logs/project5_mnist_trials.csv) và Bảng 4.1. Đây là độ chính xác trên tập validation. Bảng 4.2 dùng kết quả kiểm tra của autograder.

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
