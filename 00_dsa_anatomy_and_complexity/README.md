# 00 · Anatomy of Data Structures, Memory & Big-O Complexity

```text
1. Contiguous Memory (Array / Stack / Queue / Heap)
   [ 10 | 24 | 31 | 48 | 55 ]  ──▶ O(1) random index lookup: base + i * stride

2. Pointer-Linked Nodes (Singly Linked List / BST / Graph Adj List)
   [10 | •]──▶ [24 | •]──▶ [31 | null]  ──▶ O(1) head insert, O(n) index lookup

3. Hash Bucket Table (h(key) = key % M)
   [0] -> (14) -> (7)
   [1] -> (8)
   [2] -> empty                ──▶ O(1) avg insert/lookup, O(n) worst-case collisions
```

## Time & Space Complexity Cheat Sheet

| Structure / Algorithm | Access / Search | Insert / Delete | Space | Key Idea |
|---|---|---|---|---|
| **Dynamic Array** | `O(1)` / `O(n)` | `O(1)*` end / `O(n)` mid | `O(n)` | Contiguous block, amortized doubling |
| **Linked List** | `O(n)` | `O(1)` at known node | `O(n)` | Pointer rewiring, no shifting |
| **Stack / Queue** | `O(n)` | `O(1)` push/pop/enq/deq | `O(n)` | LIFO (undo/DFS) vs FIFO (BFS/tasks) |
| **Hash Table** | `O(1)` avg | `O(1)` avg | `O(n)` | Key hash → bucket index |
| **BST (balanced)** | `O(log n)` | `O(log n)` | `O(n)` | Left `< node <` Right |
| **Min-Heap** | `O(1)` min | `O(log n)` | `O(n)` | Parent `<=` children in array `2i+1, 2i+2` |
| **Binary Search** | `O(log n)` | — | `O(1)` | Halves sorted range each step |
| **Merge / Quick Sort** | — | `O(n log n)` avg | `O(n)` / `O(log n)` | Divide & conquer |
| **BFS / DFS** | `O(V + E)` | — | `O(V)` | Queue (shortest unweighted) vs Stack |
| **Dijkstra** | `O((V+E) log V)` | — | `O(V)` | Min-Heap greedy relaxation (weights `>= 0`) |
| **0/1 Knapsack DP** | `O(n · W)` | — | `O(n · W)` | Optimal substructure table |
