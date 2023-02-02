# 00 · DSA Anatomy, Real-World Uses & Complexity Cheat Sheet

## 1. Memory Layout Anatomy & Real-World Uses

| Data Structure | Visual / Memory Layout | Real-World Use Case | Access | Insert/Delete |
|---|---|---|---|---|
| **Array** | `[0\|1\|2\|3]` contiguous RAM | Math vectors, large datasets | `O(1)` | `O(n)` mid / `O(1)*` end |
| **Linked List** | `[a\|•] -> [b\|•] -> null` | Feeds, playlists, LRU cache | `O(n)` | `O(1)` at node |
| **Stack (LIFO)** | Top-only push/pop | Undo/Redo, call stack, DFS | `O(n)` | `O(1)` |
| **Queue (FIFO)** | Tail enqueue, head dequeue | Printer jobs, BFS, message queues | `O(n)` | `O(1)` |
| **Hash Table** | `hash(k) % M -> bucket -> list` | Caching systems, O(1) lookup | `O(1)` avg | `O(1)` avg |
| **Min/Max Heap** | Complete tree in array `2i+1, 2i+2` | Task scheduling, Dijkstra, Top-K | `O(1)` min | `O(log n)` |
| **BST / AVL Tree** | `left < node < right` (balanced) | Sorted indexing, range queries | `O(log n)` | `O(log n)` |
| **Trie / Suffix Tree** | Character-by-character prefix tree | Autocomplete, string search | `O(L)` | `O(L)` |
| **Segment / Fenwick Tree** | Binary range-aggregate tree | Live range sums & updates | `O(log n)` | `O(log n)` |
| **Disjoint Set (Union-Find)** | Parent pointers + path compression | Kruskal MST, connected components | `O(α(n))` | `O(α(n))` |
| **Graph (Adj List)** | `u -> [(v1, w1), (v2, w2)]` | Social networks, GPS routing, DAG ordering | `O(V+E)` | `O(1)` add edge |
| **Spatial R-Tree** | Nested 2D bounding rectangles (MBRs) | Nearest neighbor, map tiles | `O(log n)` avg | `O(log n)` avg |
| **Suffix Array / Tree** | Sorted suffixes of a document | Ctrl+F substring search, genomics | `O(m log n)` | `O(n log n)` build |
| **Skip List** | Probabilistic express linked lanes | Redis sorted sets, lock-free index | `O(log n)` avg | `O(log n)` avg |
| **2-3 / B-Tree** | Multi-key balanced disk blocks | Database B+ Tree indexing, ISAM | `O(log n)` | `O(log n)` |

---

## 2. Asymptotic Notation (`Big-O`, `Big-θ`, `Big-Ω`)

- **`O(g(n))` (Upper Bound):** Worst-case ceiling — runtime grows *no faster than* `g(n)`.
- **`Ω(g(n))` (Lower Bound):** Best-case floor — runtime takes *at least* `g(n)`.
- **`Θ(g(n))` (Tight Bound):** Both upper and lower bounds match (`O` and `Ω`).

Common Runtimes (fastest → slowest):
`O(1)` Constant < `O(log n)` Logarithmic < `O(n)` Linear < `O(n log n)` Linearithmic < `O(n²)` Polynomial < `O(2ⁿ)` Exponential < `O(n!)` Factorial

---

## 3. Problem-Solving Patterns (Interview & Systems Playbook)

| Pattern | When to Use | Classic Examples |
|---|---|---|
| **Two Pointers** | Sorted array pair/triplet search, palindrome | Two Sum II, Container With Most Water |
| **Sliding Window** | Contiguous subarray / substring min or max | Max Sum Subarray of size `k`, Longest Unique Substring |
| **Fast & Slow Pointers** | Cycle detection or midpoint in linked lists | Floyd's Cycle Detection, Middle Node |
| **Merge Intervals** | Overlapping time windows or meeting rooms | Merge Intervals, Calendar Availability |
| **Cyclic Sort** | Place numbers `1..n` in-place in `O(n)` | Missing Number, Find All Duplicates |
| **Two Heaps** | Streaming median from min-heap + max-heap | Find Median from Data Stream |
| **Kth Element (Quickselect)** | `O(n)` avg selection without full sort | Kth Largest / Smallest Element |
| **Island Traversal (BFS/DFS)** | Connected regions in a 2D grid / matrix | Number of Islands, Flood Fill |
| **Greedy Scheduling** | Locally optimal step yields global optimum | Non-overlapping Intervals, Fractional Knapsack |
| **Backtracking** | Explore + undo choices across decision trees | Subsets, Permutations, N-Queens |
| **Dynamic Programming** | Overlapping subproblems + optimal substructure | 0/1 Knapsack, Coin Change, Edit Distance |
