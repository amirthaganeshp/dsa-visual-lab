# 04 · Graph Traversals, Topological Sort, Shortest Paths & Minimum Spanning Trees

Navigating networks: unweighted hops (`BFS`), backtracking paths (`DFS`), DAG scheduling (`topological_sort`), shortest weighted paths (`Dijkstra`, `Bellman–Ford`, `A*`), and minimum-cost wiring (`Prim`, `Kruskal`).

## Segmented Guides
1. **[01_traversals_topo_sort_and_mst.md](01_traversals_topo_sort_and_mst.md)** — `BFS` vs `DFS`, Kahn's Topological Sort (DAG dependencies), and `Kruskal` vs `Prim` MST.
2. **[02_shortest_paths_dijkstra_bellman_astar.md](02_shortest_paths_dijkstra_bellman_astar.md)** — `Dijkstra` (`w ≥ 0`), `Bellman–Ford` (`w < 0` + negative-cycle detection), and `A*` heuristic `f = g + h`.

## Source & Tests
- Algorithms: [`algorithms.py`](../src/dsa_lab/algorithms.py) · Tests: [`test_dsa_lab.py`](../tests/test_dsa_lab.py)
