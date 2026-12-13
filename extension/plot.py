"""Render the reference route and expansion counts from a benchmark CSV."""
import argparse
import csv
from pathlib import Path
from statistics import median

import matplotlib.pyplot as plt
from matplotlib.colors import ListedColormap
from matplotlib.ticker import FuncFormatter

from benchmark import WeightedGrid, manhattan, search

SERIES = {
    "DFS": ("DFS", "#8251a3", "^", ":"),
    "BFS": ("BFS", "#2963a2", "o", "-"),
    "UCS": ("UCS", "#3a7450", "s", "--"),
    "A*": ("A* Manhattan", "#b93714", "D", "-."),
    "A* (reverse)": ("A* ngược", "#765b1a", "v", "--"),
}


def draw_route(ax):
    grid = WeightedGrid(91, 188)
    codes = {None: 0, 1: 1, 2: 2, 3: 3, 4: 4, 8: 5}
    colors = ListedColormap(["#243044", "#f6f4e9", "#dde6ce", "#b1c5af", "#709785", "#4b6766"])
    terrain = [[codes[cost] for cost in row] for row in grid.terrain]
    raster = ax.imshow(terrain, cmap=colors, vmin=-0.5, vmax=5.5, interpolation="nearest")

    route = [(0, 0)]
    for dr, dc in search.aStarSearch(grid, manhattan):
        col, row = route[-1]
        route.append((col + dc, row + dr))
    xs, ys = zip(*route)
    ax.plot(xs, ys, color="#b93714", linewidth=1.7)
    ax.scatter([xs[0], xs[-1]], [ys[0], ys[-1]], s=58,
               color="#f0a629", edgecolors="#3a2300", zorder=3)
    ax.set(xlabel="Cột", ylabel="Hàng", xticks=[0, 30, 60, 90], yticks=[0, 30, 60, 90])
    bar = ax.figure.colorbar(raster, ax=ax, ticks=range(len(codes)), shrink=0.74, pad=0.04)
    bar.ax.set_yticklabels(["Vật cản", "1", "2", "3", "4", "8"])


def draw_expansions(ax, rows):
    counts = {}
    for row in rows:
        key = row["algorithm"], int(row["size"])
        counts.setdefault(key, []).append(int(row["expanded"]))
    if not counts:
        raise ValueError("The benchmark CSV contains no results.")

    sizes = sorted({size for _, size in counts})
    unknown = {name for name, _ in counts} - SERIES.keys()
    if unknown:
        raise ValueError(f"Unknown benchmark algorithms: {', '.join(sorted(unknown))}")
    for name, (label, color, marker, linestyle) in SERIES.items():
        available = [size for size in sizes if (name, size) in counts]
        if available:
            values = [median(counts[name, size]) for size in available]
            ax.plot(available, values, color=color, marker=marker, linestyle=linestyle,
                    label=label, linewidth=1.8)
    ax.set(xlabel="Chiều rộng lưới (ô)", ylabel="Số lần mở rộng trạng thái", xticks=sizes)
    ax.yaxis.set_major_formatter(FuncFormatter(
        lambda value, _: f"{value:,.0f}".replace(",", ".")
    ))
    ax.grid(axis="y", alpha=0.3)
    ax.legend(ncol=2, frameon=False, loc="upper left")


def main():
    folder = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("csv", type=Path, nargs="?", default=folder / "results.csv",
                        help="CSV produced by benchmark.py (default: extension/results.csv)")
    parser.add_argument("--figure-dir", type=Path,
                        help="write the two report figures separately to this directory")
    args = parser.parse_args()
    with args.csv.open(encoding="utf-8", newline="") as source:
        rows = list(csv.DictReader(source))

    plt.rcParams.update({"font.size": 12, "axes.labelsize": 13})
    if args.figure_dir is None:
        fig, axes = plt.subplots(1, 2, figsize=(11, 5), layout="constrained")
        draw_route(axes[0])
        draw_expansions(axes[1], rows)
        fig.savefig(folder / "benchmark.png", dpi=180)
        plt.close(fig)
        return

    args.figure_dir.mkdir(parents=True, exist_ok=True)
    fig, ax = plt.subplots(figsize=(5.8, 5.8), layout="constrained")
    draw_route(ax)
    fig.savefig(args.figure_dir / "ban-do.png", dpi=155, facecolor="white")
    plt.close(fig)
    fig, ax = plt.subplots(figsize=(6.2, 4.1), layout="constrained")
    draw_expansions(ax, rows)
    fig.savefig(args.figure_dir / "mo-rong.png", dpi=155, facecolor="white")
    plt.close(fig)


if __name__ == "__main__":
    main()
