"""Compare search strategies on weighted grids generated from fixed seeds."""
import argparse
import csv
from contextlib import ExitStack
import heapq
import random
import statistics
import sys
import time
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "search" / "search"))
import search

MOVES = ((0, 1), (1, 0), (0, -1), (-1, 0))


class WeightedGrid(search.SearchProblem):
    def __init__(self, size, seed):
        rng = random.Random(seed)
        self.size = size
        self.goal = (size - 1, size - 1)
        self.expanded = 0
        self.terrain = [
            [None if rng.random() < 0.24 else rng.choice((1, 1, 2, 4, 8))
             for _ in range(size)]
            for _ in range(size)
        ]
        # Keep a path open along two edges of the grid.
        for i in range(size):
            self.terrain[0][i] = 1 + i % 4
            self.terrain[i][-1] = 1 + i % 4

    def getStartState(self):
        return 0, 0

    def isGoalState(self, state):
        return state == self.goal

    def neighbors(self, state):
        row, col = state
        for dr, dc in MOVES:
            r, c = row + dr, col + dc
            if 0 <= r < self.size and 0 <= c < self.size:
                cost = self.terrain[r][c]
                if cost is not None:
                    yield (r, c), (dr, dc), cost

    def getSuccessors(self, state):
        self.expanded += 1
        return list(self.neighbors(state))

    def getCostOfActions(self, actions):
        row, col = self.getStartState()
        total = 0
        for dr, dc in actions:
            row, col = row + dr, col + dc
            if (dr, dc) not in MOVES or not (0 <= row < self.size and 0 <= col < self.size):
                raise ValueError("Path contains an illegal move")
            cost = self.terrain[row][col]
            if cost is None:
                raise ValueError("Path enters a wall")
            total += cost
        if not self.isGoalState((row, col)):
            raise ValueError("Path did not reach the goal")
        return total


def manhattan(state, problem):
    row, col = state
    target_row, target_col = problem.goal
    return abs(row - target_row) + abs(col - target_col)


def reverse_distances(grid):
    """Run Dijkstra on reverse edges with their original forward costs."""
    frontier = [(0, grid.goal)]
    distances = {grid.goal: 0}
    peak = 1
    while frontier:
        distance, state = heapq.heappop(frontier)
        if distance != distances[state]:
            continue
        row, col = state
        # An original predecessor -> state step pays for entering state.
        candidate = distance + grid.terrain[row][col]
        for predecessor, _, _ in grid.neighbors(state):
            if candidate < distances.get(predecessor, float("inf")):
                distances[predecessor] = candidate
                heapq.heappush(frontier, (candidate, predecessor))
                peak = max(peak, len(frontier))
    return distances, peak


def tracked_frontier(base, storage, peaks):
    class Tracked(base):
        def push(self, *args):
            super().push(*args)
            peaks[0] = max(peaks[0], len(getattr(self, storage)))

    return Tracked


def measure_search(grid, solve):
    # Scope the tracking to this benchmark call. The project algorithms and
    # their normal queue implementations remain the source of the search.
    peaks = [0]
    with ExitStack() as stack:
        for name, storage in (("Stack", "list"), ("Queue", "list"),
                              ("PriorityQueue", "heap")):
            base = getattr(search.util, name)
            stack.enter_context(patch.object(search.util, name,
                                             tracked_frontier(base, storage, peaks)))
        start = time.perf_counter_ns()
        path = solve(grid)
        elapsed = (time.perf_counter_ns() - start) / 1e6
    return path, peaks[0], elapsed


def benchmark():
    algorithms = {
        "DFS": search.depthFirstSearch,
        "BFS": search.breadthFirstSearch,
        "UCS": search.uniformCostSearch,
        "A*": lambda grid: search.aStarSearch(grid, manhattan),
        "A* (reverse)": None,
    }
    for size in (31, 61, 91):
        for seed in range(188, 193):
            results = {}
            for name, solve in algorithms.items():
                search_times, timings, prep_times = [], [], []
                prep_peak = table_entries = 0
                for _ in range(5):
                    grid = WeightedGrid(size, seed)
                    prep_ms = 0
                    solver = solve
                    if solve is None:
                        start = time.perf_counter_ns()
                        distances, prep_peak = reverse_distances(grid)
                        prep_ms = (time.perf_counter_ns() - start) / 1e6
                        table_entries = len(distances)
                        solver = lambda problem: search.aStarSearch(
                            problem, lambda state, _: distances.get(state, float("inf")))
                    path, peak, search_ms = measure_search(grid, solver)
                    prep_times.append(prep_ms)
                    search_times.append(search_ms)
                    timings.append(prep_ms + search_ms)
                results[name] = grid.getCostOfActions(path)
                if solve is None:
                    assert distances[grid.getStartState()] == results[name]
                yield (size, seed, name, len(path), results[name], grid.expanded,
                       round(statistics.median(timings), 3), peak, prep_peak,
                       table_entries, round(statistics.median(prep_times), 3),
                       round(statistics.median(search_times), 3))
            assert results["A* (reverse)"] == results["A*"] == results["UCS"]
            assert results["UCS"] <= min(results["BFS"], results["DFS"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    with args.output.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream)
        writer.writerow(("size", "seed", "algorithm", "steps", "cost", "expanded", "median_ms",
                         "max_frontier", "prep_max_frontier", "heuristic_entries",
                         "median_prep_ms", "median_search_ms"))
        writer.writerows(benchmark())
