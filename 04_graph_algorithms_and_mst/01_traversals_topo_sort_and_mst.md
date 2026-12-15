# 04.1 · BFS, DFS, Kahn Topological Sort & Minimum Spanning Trees

## What They Mean & Why We Need Them
- **BFS (`Queue`):** Explores concentric distance rings (`0, 1, 2...`) → guarantees **fewest hops** on unweighted graphs.
- **DFS (`Stack`/Recursion):** Dives deep down one path before backtracking → detects cycles, topological postorder, connected islands.
- **Kahn Topological Sort:** Schedules build/ETL DAG tasks `(A → B)` cleanly by repeatedly popping `indegree == 0` nodes (`O(V + E)`).
- **Minimum Spanning Tree (`Kruskal` / `Prim`):** Connects all `V` cities using the **minimum total cable length** (`V − 1` edges, zero cycles).

---

## 1. Visual Choice Table (`algorithms.py`)

```mermaid
flowchart LR
  Graph{"Graph Need?"}
  Graph -- "Fewest Hops (w=1)" --> BFS["bfs (Queue)"]
  Graph -- "Task Build Order (DAG)" --> Topo["topological_sort (Kahn Indegree)"]
  Graph -- "Connect All Nodes Cheapest" --> MST{"Sparse Edges or Dense Matrix?"}
  MST -- "Sort Edges + Union-Find" --> Kruskal["kruskal_mst O(E log E)"]
  MST -- "Grow from Start w/ MinHeap" --> Prim["prim_mst O((V+E) log V)"]
```

```python
from dsa_lab.algorithms import kruskal_mst, prim_mst, topological_sort

assert topological_sort(["A", "B", "C"], [("A", "B"), ("B", "C")]) == ["A", "B", "C"]
edges = [("A", "B", 2), ("B", "C", 3), ("A", "C", 10)]
assert sum(w for _, _, w in kruskal_mst(["A", "B", "C"], edges)) == 5
assert sum(w for _, _, w in prim_mst(["A", "B", "C"], edges)) == 5
```
