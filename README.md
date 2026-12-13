# CS188 — Dự án cuối kỳ

Giải nén vào một thư mục riêng rồi dùng **File → Open Folder** trong VS Code
để mở thư mục chứa README.md này. Đây là thư mục gốc CS188-projects được nhắc
trong báo cáo.

- Bao-cao-CS188.docx — báo cáo cuối kỳ.
- search — Project 1, Search.
- multiagent — Project 2, Multi-Agent Search.
- reinforcement — Project 3, Reinforcement Learning.
- machinelearning — Project 5, Machine Learning.
- extension — benchmark, mã vẽ và CSV của phần mở rộng.
- logs — kết quả autograder và số liệu thí nghiệm bổ sung.

## Thiết lập

Project 1–3 dùng Python 3. Project 5 cần thêm PyTorch, NumPy và Matplotlib.
Để vẽ biểu đồ mở rộng, cài Matplotlib. Từ thư mục gốc trong PowerShell:

    python -m venv .venv
    .\.venv\Scripts\python.exe -m pip install torch --index-url https://download.pytorch.org/whl/cpu
    .\.venv\Scripts\python.exe -m pip install numpy matplotlib

Chọn .venv làm Python Interpreter trong VS Code hoặc kích hoạt môi trường
trong Terminal trước khi chạy các lệnh sau.

## Chạy kiểm thử và thí nghiệm

Chạy python autograder.py --no-graphics trong thư mục tương ứng:
search/search, multiagent/multiagent, reinforcement/reinforcement hoặc
machinelearning/machinelearning. Để chạy riêng Q3 của Project 3, dùng
python autograder.py -q q3 --no-graphics trong reinforcement/reinforcement.

Chạy từ thư mục gốc:

    python extension/benchmark.py extension/results-moi.csv
    python extension/plot.py extension/results-moi.csv --figure-dir extension/figures-moi
    python machinelearning/machinelearning/project5_mnist_trials.py
    python extension/gpt_smoke.py

CSV dùng trong báo cáo nằm ở extension/results.csv. Hai hình mới sẽ xuất
hiện trong extension/figures-moi. Thời gian đo có thể thay đổi tùy máy.

## Huấn luyện Character-GPT

Để chạy ví dụ với dữ liệu Shakespeare, dùng lệnh sau từ thư mục gốc:

    python machinelearning/machinelearning/chargpt.py

Chương trình đọc input.txt trong cùng thư mục với chargpt.py và mặc định
huấn luyện 10.000 vòng. Lệnh python extension/gpt_smoke.py dùng một mẫu văn
bản ngắn để kiểm tra nhanh. [Nguồn input.txt của UC Berkeley](https://inst.eecs.berkeley.edu/~cs188/sp26/assets/projects/input.txt)

Mã khung và autograder do UC Berkeley CS188 cung cấp.
https://inst.eecs.berkeley.edu/~cs188/sp26/projects/
