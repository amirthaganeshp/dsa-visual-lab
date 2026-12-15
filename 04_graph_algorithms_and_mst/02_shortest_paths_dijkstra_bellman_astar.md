# 04.2 · Shortest Paths: Dijkstra, Bellman–Ford & `A*` Search

## What They Mean & Why We Need Them
- **`Dijkstra` (`O((V + E) log V)`):** Pops lowest-cost settled node from a `MinHeap`. **Fastest** when all edge weights are **non-negative (`w ≥ 0`)**, but *fails* if a negative edge later creates a shortcut!
- **`Bellman–Ford` (`O(V · E)`):** Relaxes every edge `V − 1` times—handles **negative edge weights** safely and checks a `V`-th pass to detect **negative arbitrage cycles**!
- **`A* Search`:** Upgrades Dijkstra with a goal-directed heuristic `f(n) = g(n) + h(n)` (actual cost so far + admissible straight-line distance to goal), expanding a narrow beam straight toward the target (used in GPS maps & games!).

---

## 1. Comparison Table (`algorithms.py`)

| Algorithm | Edge Weights | Output | Time Complexity |
|---|---|---|---|
| **Dijkstra** | `w ≥ 0` only | Shortest path tree from source | `O((V + E) log V)` |
| **Bellman–Ford** | **Allows `w < 0`!** | Shortest distances OR raises `ValueError` on negative cycle | `O(V · E)` |
| **`A*` Search** | `w ≥ 0` + heuristic `h(n) ≤ true_dist` | Exact shortest path to single target much faster than Dijkstra | Depends on heuristic accuracy |

```python
from dsa_lab.algorithms import astar_shortest_path, bellman_ford_shortest_paths, dijkstra_shortest_paths

d = dijkstra_shortest_paths(["A", "B", "C"], [("A", "B", 2), ("B", "C", 3), ("A", "C", 9)], "A")
assert d["C"] == 5

bf = bellman_ford_shortest_paths(["A", "B", "C"], [("A", "B", 4), ("B", "C", -2)], "A")
assert bf["C"] == 2
```
