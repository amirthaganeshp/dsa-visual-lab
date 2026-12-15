# Data Structures & Algorithms — Visual Curriculum & Python Lab

Visually explained, step-by-step **Data Structures & Algorithms** guides aligned with the interactive browser visualizer and verified Python package (`15` Data Structures + `17` Algorithms & Patterns tested via `pytest`).

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/dsa-visual-lab/

---

## Segmented Curriculum (Visual Markdown Guides + Code)

| Folder | Topic Guides (`.md`) | Code & Tests |
|---|---|---|
| [`00_dsa_anatomy_and_complexity/`](00_dsa_anatomy_and_complexity/README.md) | [RAM Layout, 15 Everyday DS, Big-O/Θ/Ω & Pattern Table](00_dsa_anatomy_and_complexity/README.md) | [cli.py](src/dsa_lab/cli.py) |
| [`01_linear_and_hash_structures/`](01_linear_and_hash_structures/README.md) | [01 Arrays, Linked Lists, Stacks & Queues](01_linear_and_hash_structures/01_arrays_linked_lists_stacks_queues.md) · [02 Hash Tables, Skip Lists & Suffix Arrays](01_linear_and_hash_structures/02_hash_tables_skip_lists_and_suffix_arrays.md) | [`structures.py`](src/dsa_lab/structures.py) |
| [`02_trees_heaps_and_range_spatial/`](02_trees_heaps_and_range_spatial/README.md) | [01 BST, AVL, `2-3` B-Tree & MinHeap](02_trees_heaps_and_range_spatial/01_bst_avl_btrees_and_heaps.md) · [02 Tries, Segment/Fenwick, DSU & Spatial R-Tree](02_trees_heaps_and_range_spatial/02_tries_segment_fenwick_dsu_and_rtrees.md) | [`structures.py`](src/dsa_lab/structures.py) |
| [`03_sorting_searching_and_selection/`](03_sorting_searching_and_selection/README.md) | [01 7 Sorts + Cyclic Sort `O(n)`](03_sorting_searching_and_selection/01_quadratic_vs_linearithmic_and_cyclic_sort.md) · [02 Binary Search & Quickselect `Kth`](03_sorting_searching_and_selection/02_binary_search_and_quickselect.md) | [`algorithms.py`](src/dsa_lab/algorithms.py) |
| [`04_graph_algorithms_and_mst/`](04_graph_algorithms_and_mst/README.md) | [01 BFS, DFS, Topo Sort, Kruskal & Prim MST](04_graph_algorithms_and_mst/01_traversals_topo_sort_and_mst.md) · [02 Dijkstra, Bellman–Ford & `A*`](04_graph_algorithms_and_mst/02_shortest_paths_dijkstra_bellman_astar.md) | [`algorithms.py`](src/dsa_lab/algorithms.py) |
| [`05_problem_patterns_and_dp/`](05_problem_patterns_and_dp/README.md) | [01 Two Pointers, Sliding Window, Intervals & Two Heaps](05_problem_patterns_and_dp/01_pointers_windows_intervals_two_heaps.md) · [02 Islands, Backtracking & `0/1` Knapsack DP](05_problem_patterns_and_dp/02_islands_backtracking_and_dynamic_programming.md) | [`algorithms.py`](src/dsa_lab/algorithms.py) · [`test_dsa_lab.py`](tests/test_dsa_lab.py) |

---

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
uv run dsa-lab summary
```
