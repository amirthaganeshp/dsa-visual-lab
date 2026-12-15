# 03.2 · Binary Search (`O(log n)`) & Quickselect (`O(n)` Kth Element)

## What They Mean & Why We Need Them
- **Binary Search:** Halves a sorted search interval every step—searching **1,000,000,000 items takes at most 30 comparisons** (`log₂(10⁹) ≈ 30`)!
- **Quickselect:** Finds the **`k`-th smallest element** (e.g., median or `top-10` threshold) by partitioning around a pivot and **recursing into ONLY ONE side**, avoiding sorting the whole array (`O(n)` average vs `O(n log n)`!).

---

## 1. Visual Mechanics (`Quickselect` vs Full `Quicksort`)

```text
Quicksort recurses into BOTH halves:       Quickselect (looking for k=3) drops left or right half:
         [pivot @ idx 4]                               [pivot @ idx 4]
        /               \                             /               x (discarded!)
  sort left          sort right                 search left ONLY
```

```python
from dsa_lab.algorithms import binary_search_steps, linear_search, quickselect_kth

idx, steps = binary_search_steps([3, 8, 12, 19, 25, 31], target=19)
assert idx == 3  # Found in 1..3 halving checks!

assert quickselect_kth([9, 1, 7, 3, 5, 2], k=3) == 3  # 3rd smallest in O(n) average time
```
