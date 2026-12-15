# 05.2 · Matrix Islands (BFS/DFS), Backtracking & `0/1` Knapsack DP

## What They Mean & Why We Need Them
- **Island Traversal (`count_islands`):** Treats every `1` in a 2D grid as a graph node with 4 orthogonal neighbors; when BFS/DFS visits a land cell, mark it visited (`0`) so each island is counted once (`O(R · C)`).
- **Backtracking (`subsets_backtracking`):** Builds a decision tree using **Choose → Recurse → Undo (`pop`)**—exploring all subsets, permutations, or constraint boards cleanly.
- **Dynamic Programming (`knapsack_01`):** Backtracking explores `2ⁿ` branches when subproblems don't overlap; when states `(index, remaining_capacity)` repeat, caching a 1D/2D DP table collapses exponential work into polynomial **`O(n · W)`**!

---

## 1. Choose-Explore-Undo vs DP State Transitions

```mermaid
flowchart LR
  State["State i with remaining cap w"] --> Skip["Skip item i: dp[w] unchanged"]
  State --> Take["Take item i: val[i] + dp[w - wt[i]]"]
  Skip --> Max["dp[w] = max(Skip, Take)"]
  Take --> Max
```

```python
from dsa_lab.algorithms import count_islands, knapsack_01, subsets_backtracking

grid = [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]
assert count_islands(grid) == 2

assert len(subsets_backtracking([1, 2, 3])) == 8  # 2^3 subsets!
assert knapsack_01(weights=[1, 3, 4], values=[15, 20, 30], capacity=4) == 35
```
