# 02.2 · Tries, Segment/Fenwick Trees, Union-Find & Spatial R-Trees

## What They Mean & Why We Need Them
- **`Trie`:** Answers *"all words starting with `pre`"* in `O(L)` word length regardless of dictionary size!
- **`SegmentTree` & `FenwickTree` (BIT):** Updating an array element OR summing `arr[l..r]` takes `O(n)` naively—range trees answer **both updates AND range sums in `O(log n)`**!
- **`DisjointSet` (Union-Find):** Path compression + union-by-rank answers *"are nodes A & B connected?"* in near-constant **`O(α(n))`**.
- **`SpatialRTree`:** Groups 2D map objects (`BBox2D`) inside nested Minimum Bounding Rectangles (MBRs) so nearest-neighbor queries skip 95% of far-away map tiles!

---

## 1. Visual Mechanics (`Segment` vs `Fenwick` vs `R-Tree`)

```text
Segment Tree (Range [0..3]):           Spatial R-Tree (Nested 2D Boxes):
         [Sum 0..3]                    ┌──────────────────────────────┐
         /        \                    │  ┌────────┐      ┌────────┐  │
   [Sum 0..1]  [Sum 2..3]              │  │ Cafe A │      │ Park B │  │
    /     \      /     \               │  └────────┘      └────────┘  │
  [0]     [1]  [2]     [3]             └──────────────────────────────┘
```

```python
from dsa_lab.structures import BBox2D, DisjointSet, FenwickTree, SegmentTree, SpatialRTree, Trie

tr = Trie(); tr.insert("data"); tr.insert("database"); assert tr.starts_with("dat") == ["data", "database"]
seg = SegmentTree([2, 4, 6, 8]); seg.update(1, 10); assert seg.query(0, 2) == 18

bit = FenwickTree([2, 4, 6, 8]); assert bit.range_sum(1, 2) == 10
dsu = DisjointSet(4); dsu.union(0, 1); assert dsu.connected(0, 1)

rt = SpatialRTree(); rt.insert("Cafe", BBox2D(1, 1, 2, 2)); assert rt.nearest(1.5, 1.5)[0] == "Cafe"
```
