# Data Structures & Algorithms Visual Lab

Easy-to-understand, step-by-step visual explanations and tested Python implementations covering the full **Data Structures & Algorithms Roadmap** (`roadmap.sh/datastructures-and-algorithms`) and everyday real-world applications.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/dsa-visual-lab/

## Modules

| Module | Concepts Covered | Code / Guide |
|---|---|---|
| `00_dsa_anatomy_and_complexity` | Memory layout, 10 everyday DS use-cases, `O`/`Θ`/`Ω` Big-O guide, 8 problem-solving patterns | [README.md](00_dsa_anatomy_and_complexity/README.md) |
| `01_data_structures` | Linked List (+ Floyd cycle), Stack, Queue, Hash Table, BST (4 traversals), AVL Tree, Min-Heap, Trie, Segment Tree, Fenwick Tree, Disjoint Set | [structures.py](src/dsa_lab/structures.py) |
| `02_algorithms_and_patterns` | Linear & Binary Search, all 6 Sorts (Bubble, Selection, Insertion, Heap, Merge, Quick), BFS/DFS/Dijkstra/Bellman-Ford/Prim/Kruskal MST, Two Pointers, Sliding Window, Merge Intervals, Two Heaps, Backtracking, 0/1 Knapsack DP | [algorithms.py](src/dsa_lab/algorithms.py) |
| `docs/` | Interactive browser playgrounds: 10-DS Daily Uses, Linear/Hash, BST/Min-Heap/Trie, 6-Sort Animator, Binary Search, Graphs/MST, Sliding Window & Big-O | [index.html](docs/index.html) |

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
uv run dsa-lab summary
```
