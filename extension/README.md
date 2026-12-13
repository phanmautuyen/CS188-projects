# Chạy lại bài tập CS188 Spring 2026

Giải nén gói vào một thư mục riêng. Mã khung, dữ liệu và autograder là của UC Berkeley. Giữ thông báo bản quyền trong các tệp nguồn và sử dụng bộ mã trong phạm vi bài tập.

## Thiết lập

Project 1, 2 và 3 dùng Python 3. Project 5 và biểu đồ dùng thêm PyTorch, NumPy và Matplotlib. Bản này đã chạy trên Python 3.12 và PyTorch CPU.

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install torch --index-url https://download.pytorch.org/whl/cpu
python -m pip install numpy matplotlib
```

## Bộ chấm và kịch bản

Chạy từ thư mục gốc đã giải nén.

```sh
(cd search/search && python autograder.py --no-graphics)
(cd multiagent/multiagent && python autograder.py --no-graphics)
(cd reinforcement/reinforcement && python autograder.py --no-graphics)
(cd machinelearning/machinelearning && OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1 python autograder.py --no-graphics)

(cd search/search && python pacman.py -l mediumMaze -p SearchAgent -a fn=astar,heuristic=manhattanHeuristic -q)
(cd reinforcement/reinforcement && python gridworld.py -a value -g BridgeGrid -i 100 -n 0 -k 5 -t -q)
OMP_NUM_THREADS=1 python extension/gpt_smoke.py
```

## Thí nghiệm mở rộng

Chạy từ thư mục gốc đã giải nén. Cài Matplotlib trước khi vẽ.

```sh
python -m pip install matplotlib
python extension/benchmark.py extension/results-moi.csv
python extension/plot.py extension/results-moi.csv --figure-dir extension/figures-moi
```

`extension/results.csv` là số liệu gốc dùng trong báo cáo. Lệnh chạy benchmark
tạo `extension/results-moi.csv` gồm 75 dòng kết quả, tương ứng 15 bản đồ và năm
cấu hình thuật toán trên mỗi bản đồ. Lệnh vẽ đọc CSV mới và tạo hai tệp
`ban-do.png` và `mo-rong.png` trong `extension/figures-moi`. Tệp đầu minh họa
đường đi trên bản đồ 91 × 91. Tệp thứ hai thể hiện số lần mở rộng trạng thái.
Thời gian đo phụ thuộc phần cứng và tải CPU.
