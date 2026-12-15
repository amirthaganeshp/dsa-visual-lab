# 05.1 · Two Pointers, Sliding Window, Intervals & Two Heaps

## What They Mean & Why We Need Them
Naive subarray or pair problems nest two loops (`O(n²)`). Each pattern below collapses nested loops to **`O(n)`** or **`O(n log n)`** by maintaining simple invariants!

---

## 1. Visual Pattern Cheat Sheet ([`algorithms.py`](../src/dsa_lab/algorithms.py))

| Pattern | Signal in Problem Statement | Core Invariant | Tested Helper |
|---|---|---|---|
| **Two Pointers** | Sorted array + target pair sum / palindrome | Move `L += 1` if sum too small, `R -= 1` if too big | `two_sum_sorted(nums, target)` |
| **Sliding Window** | Contiguous window of size `k` (or longest valid span) | Add right element, evict left element in `O(1)` | `max_subarray_window(nums, k)` |
| **Merge Intervals** | Overlapping `[start, end]` schedules | Sort by `start`; extend `prev_end = max(...)` if overlapping | `merge_intervals(ivs)` |
| **Greedy Scheduling** | Max non-overlapping meetings on 1 room | **Always pick earliest `end` time first!** | `greedy_interval_scheduling(ivs)` |
| **Two Heaps** | Live median over infinite number stream | Max-heap stores lower 50%; min-heap stores upper 50% | `streaming_medians(stream)` |

```python
from dsa_lab.algorithms import (
    greedy_interval_scheduling,
    max_subarray_window,
    streaming_medians,
    two_sum_sorted,
)

assert two_sum_sorted([2, 7, 11, 15], 9) == (0, 1)
assert max_subarray_window([1, 4, 2, 10, 2, 3, 1], k=3) == 16
assert len(greedy_interval_scheduling([(1, 4), (2, 3), (3, 5), (0, 6)])) == 2
assert streaming_medians([5, 15, 1, 3]) == [5.0, 10.0, 5.0, 4.0]
```
