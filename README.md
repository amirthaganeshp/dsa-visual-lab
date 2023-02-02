# Data Structures & Algorithms Visual Lab

Easy-to-understand, step-by-step visual explanations and tested Python implementations covering the full **Data Structures & Algorithms Roadmap** (`roadmap.sh/datastructures-and-algorithms`) and everyday real-world applications.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/dsa-visual-lab/

## Modules

| Module | Concepts Covered | Code / Guide |
|---|---|---|
| `00_dsa_anatomy_and_complexity` | Memory layout, 10 everyday DS use-cases (incl. Suffix Tree & Spatial R-Tree), `O`/`Θ`/`Ω` Big-O guide, 11 problem-solving patterns | [README.md](00_dsa_anatomy_and_complexity/README.md) |
| `01_data_structures` | Linked List (+ Floyd cycle), Stack, Queue, Hash Table, Skip List, Suffix Array, Spatial R-Tree, BST (4 traversals), AVL Tree, 2-3 B-Tree, Min-Heap, Trie, Segment Tree, Fenwick Tree, Disjoint Set | [structures.py](src/dsa_lab/structures.py) |
| `02_algorithms_and_patterns` | Linear & Binary Search, Quickselect (Kth), 7 Sorts (incl. Cyclic Sort), BFS/DFS/Topo Sort/Dijkstra/Bellman-Ford/A*/Prim/Kruskal MST, Two Pointers, Sliding Window, Merge Intervals, Greedy Scheduling, Two Heaps, Island Traversal, Backtracking, 0/1 Knapsack DP | [algorithms.py](src/dsa_lab/algorithms.py) |
| `docs/` | Interactive browser playgrounds: Clickable 10 Daily DS, Linear/Skip/Suffix, Trees/AVL/B-Tree/Segment/DSU/R-Tree, 7 Sorts + Quickselect + Binary Search, 8 Graph Algos, 8 Problem Patterns, and 7 Big-O Runtimes | [index.html](docs/index.html) |

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
uv run dsa-lab summary
```
