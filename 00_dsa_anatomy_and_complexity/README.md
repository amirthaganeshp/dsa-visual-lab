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
| **Graph (Adj List)** | `u -> [(v1, w1), (v2, w2)]` | Social networks, GPS routing | `O(V+E)` | `O(1)` add edge |
| **Spatial R-Tree** | Bounding boxes around 2D points | Nearest neighbor, map tiles | `O(log n)` avg | `O(log n)` avg |

---

## 2. Asymptotic Notation (`Big-O`, `Big-θ`, `Big-Ω`)

- **`O(g(n))` (Upper Bound):** Worst-case ceiling — runtime grows *no faster than* `g(n)`.
- **`Ω(g(n))` (Lower Bound):** Best-case floor — runtime takes *at least* `g(n)`.
- **`Θ(g(n))` (Tight Bound):** Both upper and lower bounds match (`O` and `Ω`).

Growth hierarchy (fastest → slowest):
`O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!)`

---

## 3. Problem-Solving Patterns (Interview & Systems Playbook)

| Pattern | When to Use | Classic Examples |
|---|---|---|
| **Two Pointers** | Sorted array pair/triplet search, palindrome | Two Sum II, Container With Most Water |
| **Sliding Window** | Contiguous subarray / substring min or max | Max Sum Subarray of size `k`, Longest Unique Substring |
| **Fast & Slow Pointers** | Cycle detection or midpoint in linked lists | Floyd's Cycle Detection, Middle Node |
| **Merge Intervals** | Overlapping time windows or meeting rooms | Merge Intervals, Calendar Availability |
| **Two Heaps** | Streaming median from min-heap + max-heap | Find Median from Data Stream |
| **Top K Elements** | Maintain `k` largest/smallest via size-`k` heap | Top K Frequent Words, K Closest Points |
| **Backtracking** | Explore + undo choices across decision trees | Subsets, Permutations, N-Queens |
| **Dynamic Programming** | Overlapping subproblems + optimal substructure | 0/1 Knapsack, Coin Change, Edit Distance |
