# 03.1 · 7 Sorting Algorithms Comparison & Cyclic Sort (`O(n)`)

## What They Mean & Why We Need Them
Understanding sorting tradeoffs matters even though `list.sort()` uses Timsort: Merge Sort guarantees `O(n log n)` stability across external disk shards; Quicksort gives fast in-place cache locality; Insertion Sort wins on tiny/nearly-sorted chunks (`n < 32`); **Cyclic Sort** places distinct `[1..n]` numbers into `nums[i] - 1` in strictly `O(n)` time and `O(1)` extra space!

---

## 1. Visual Complexity & Stability Table (`algorithms.py`)

| Algorithm | Best | Average | Worst | Extra Space | Stable? | Key Advantage |
|---|---|---|---|---|---|---|
| **Bubble Sort** | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes | Teaching loop swaps / early-exit flag |
| **Selection Sort** | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | No | Minimal write swaps (`n − 1` swaps max) |
| **Insertion Sort** | **`O(n)`** | `O(n²)` | `O(n²)` | `O(1)` | **Yes** | Blazing fast on nearly sorted / small arrays |
| **Heap Sort** | `O(n log n)` | `O(n log n)` | **`O(n log n)`** | **`O(1)`** | No | Worst-case `O(n log n)` with zero extra RAM |
| **Merge Sort** | `O(n log n)` | `O(n log n)` | **`O(n log n)`** | `O(n)` | **Yes** | Deterministic external/linked-list sort |
| **Quick Sort** | `O(n log n)` | **`O(n log n)`** | `O(n²)` | `O(log n)` | No | Fast CPU cache locality (Lomuto/Hoare) |
| **Cyclic Sort** | `O(n)` | **`O(n)`** | **`O(n)`** | **`O(1)`** | N/A | Only for `[1..n]` missing/duplicate numbers |

```python
from dsa_lab.algorithms import cyclic_sort, sort_with_steps

final_arr, frames = sort_with_steps([7, 2, 5, 1, 4], algo="mergesort")
assert final_arr == [1, 2, 4, 5, 7]
assert cyclic_sort([3, 1, 5, 4, 2]) == [1, 2, 3, 4, 5]
```
