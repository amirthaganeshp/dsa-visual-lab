# Data Structures & Algorithms Visual Lab

Interactive, step-by-step visual explanations and tested Python implementations of core **Data Structures** and **Algorithms**.

**Live Interactive Visual Lab:** https://amirthaganeshp.github.io/dsa-visual-lab/

## Modules

| Module | Concepts Covered | Code / Guide |
|---|---|---|
| `00_dsa_anatomy_and_complexity` | Memory layout (contiguous vs pointer vs hash bucket), Big-O complexity chart & cheat sheet | [README.md](00_dsa_anatomy_and_complexity/README.md) |
| `01_linear_and_trees` | Linked List, Stack (LIFO), Queue (FIFO), Hash Table (chaining), BST, Min-Heap | [structures.py](src/dsa_lab/structures.py) |
| `02_sorting_graphs_and_dp` | Binary Search, Bubble/Insertion/Merge/Quick Sort traces, BFS/DFS/Dijkstra, 0/1 Knapsack DP | [algorithms.py](src/dsa_lab/algorithms.py) |
| `docs/` | Interactive browser visualizers for Linked List/Stack/Queue/Hash, BST/Min-Heap, Sorting, Graphs & Big-O | [index.html](docs/index.html) |

## Quickstart

```bash
uv sync
uv run ruff check .
uv run pytest -v
uv run dsa-lab summary
```
