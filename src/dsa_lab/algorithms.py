"""Sorting, Searching, Graph Shortest Paths, MST, and Problem-Solving Patterns."""

from __future__ import annotations

import heapq
import math
from collections import deque
from typing import Any

from dsa_lab.structures import DisjointSet


def linear_search(arr: list[int], target: int) -> int:
    """Return index of ``target`` via O(n) scan or -1 if absent."""
    for i, v in enumerate(arr):
        if v == target:
            return i
    return -1


def binary_search_steps(arr: list[int], target: int) -> dict[str, Any]:
    """Run binary search on sorted ``arr`` and record each (lo, mid, hi) step."""
    lo, hi = 0, len(arr) - 1
    steps: list[dict[str, int]] = []
    while lo <= hi:
        mid = (lo + hi) // 2
        steps.append({"lo": lo, "mid": mid, "hi": hi, "val": arr[mid]})
        if arr[mid] == target:
            return {"found": True, "index": mid, "steps": steps}
        if arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return {"found": False, "index": -1, "steps": steps}


def sort_with_steps(values: list[int], algo: str = "quicksort") -> dict[str, Any]:
    """Sort using Bubble, Insertion, Selection, Heap, Merge, or Quick sort."""
    arr = list(values)
    frames: list[dict[str, Any]] = [{"array": list(arr), "active": []}]
    stats = {"comparisons": 0, "swaps": 0}
    key = algo.lower()

    if key == "bubble":
        n = len(arr)
        for i in range(n):
            for j in range(0, n - i - 1):
                stats["comparisons"] += 1
                if arr[j] > arr[j + 1]:
                    arr[j], arr[j + 1] = arr[j + 1], arr[j]
                    stats["swaps"] += 1
                frames.append({"array": list(arr), "active": [j, j + 1]})
    elif key == "selection":
        n = len(arr)
        for i in range(n):
            min_idx = i
            for j in range(i + 1, n):
                stats["comparisons"] += 1
                if arr[j] < arr[min_idx]:
                    min_idx = j
            if min_idx != i:
                arr[i], arr[min_idx] = arr[min_idx], arr[i]
                stats["swaps"] += 1
            frames.append({"array": list(arr), "active": [i, min_idx]})
    elif key == "insertion":
        for i in range(1, len(arr)):
            cur = arr[i]
            j = i - 1
            while j >= 0 and arr[j] > cur:
                stats["comparisons"] += 1
                arr[j + 1] = arr[j]
                stats["swaps"] += 1
                frames.append({"array": list(arr), "active": [j, j + 1]})
                j -= 1
            arr[j + 1] = cur
            frames.append({"array": list(arr), "active": [j + 1]})
    elif key == "heapsort":
        n = len(arr)

        def _sift(size: int, idx: int) -> None:
            while True:
                largest = idx
                l_ch, r_ch = 2 * idx + 1, 2 * idx + 2
                if l_ch < size:
                    stats["comparisons"] += 1
                    if arr[l_ch] > arr[largest]:
                        largest = l_ch
                if r_ch < size:
                    stats["comparisons"] += 1
                    if arr[r_ch] > arr[largest]:
                        largest = r_ch
                if largest == idx:
                    break
                arr[idx], arr[largest] = arr[largest], arr[idx]
                stats["swaps"] += 1
                frames.append({"array": list(arr), "active": [idx, largest]})
                idx = largest

        for i in range(n // 2 - 1, -1, -1):
            _sift(n, i)
        for end in range(n - 1, 0, -1):
            arr[0], arr[end] = arr[end], arr[0]
            stats["swaps"] += 1
            frames.append({"array": list(arr), "active": [0, end]})
            _sift(end, 0)
    elif key == "mergesort":
        def _merge_sort(lo: int, hi: int) -> None:
            if hi - lo <= 1:
                return
            mid = (lo + hi) // 2
            _merge_sort(lo, mid)
            _merge_sort(mid, hi)
            left, right = arr[lo:mid], arr[mid:hi]
            i = j = 0
            k = lo
            while i < len(left) and j < len(right):
                stats["comparisons"] += 1
                if left[i] <= right[j]:
                    arr[k] = left[i]
                    i += 1
                else:
                    arr[k] = right[j]
                    j += 1
                stats["swaps"] += 1
                frames.append({"array": list(arr), "active": [k]})
                k += 1
            while i < len(left):
                arr[k] = left[i]
                i += 1
                k += 1
            while j < len(right):
                arr[k] = right[j]
                j += 1
                k += 1
            frames.append({"array": list(arr), "active": list(range(lo, hi))})

        _merge_sort(0, len(arr))
    elif key == "quicksort":
        def _qsort(lo: int, hi: int) -> None:
            if lo >= hi:
                return
            pivot = arr[hi]
            i = lo
            for j in range(lo, hi):
                stats["comparisons"] += 1
                if arr[j] <= pivot:
                    arr[i], arr[j] = arr[j], arr[i]
                    stats["swaps"] += 1
                    frames.append({"array": list(arr), "active": [i, j]})
                    i += 1
            arr[i], arr[hi] = arr[hi], arr[i]
            stats["swaps"] += 1
            frames.append({"array": list(arr), "active": [i, hi]})
            _qsort(lo, i - 1)
            _qsort(i + 1, hi)

        _qsort(0, len(arr) - 1)
    else:
        raise ValueError(f"Unknown sorting algorithm: {algo}")

    return {"algo": key, "sorted": arr, "frames": frames, **stats}


def dijkstra_shortest_paths(
    adj: dict[str, list[tuple[str, int]]],
    start: str,
) -> dict[str, Any]:
    """Compute shortest distances and parent tree from ``start`` via min-heap Dijkstra."""
    dist: dict[str, float] = {node: float("inf") for node in adj}
    parent: dict[str, str | None] = {node: None for node in adj}
    dist[start] = 0.0
    pq: list[tuple[float, str]] = [(0.0, start)]
    order: list[str] = []

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        order.append(u)
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u
                heapq.heappush(pq, (dist[v], v))

    return {"distances": dist, "parents": parent, "visit_order": order}


def bellman_ford_shortest_paths(
    nodes: list[str],
    edges: list[tuple[str, str, int]],
    start: str,
) -> dict[str, Any]:
    """Bellman-Ford supporting negative edge weights and negative-cycle detection."""
    dist: dict[str, float] = {n: float("inf") for n in nodes}
    dist[start] = 0.0
    for _ in range(len(nodes) - 1):
        changed = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    has_negative_cycle = any(
        dist[u] != float("inf") and dist[u] + w < dist[v] for u, v, w in edges
    )
    return {"distances": dist, "has_negative_cycle": has_negative_cycle}


def kruskal_mst(nodes: list[str], edges: list[tuple[str, str, int]]) -> dict[str, Any]:
    """Compute Minimum Spanning Tree via Kruskal's greedy edge sort + Union-Find."""
    dsu = DisjointSet(nodes)
    mst_edges: list[tuple[str, str, int]] = []
    total_weight = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if dsu.union(u, v):
            mst_edges.append((u, v, w))
            total_weight += w
    return {"mst_edges": mst_edges, "total_weight": total_weight}


def prim_mst(adj: dict[str, list[tuple[str, int]]], start: str) -> dict[str, Any]:
    """Compute Minimum Spanning Tree via Prim's min-heap expansion."""
    visited = {start}
    pq: list[tuple[int, str, str]] = [(w, start, v) for v, w in adj[start]]
    heapq.heapify(pq)
    mst_edges: list[tuple[str, str, int]] = []
    total_weight = 0

    while pq and len(visited) < len(adj):
        w, u, v = heapq.heappop(pq)
        if v in visited:
            continue
        visited.add(v)
        mst_edges.append((u, v, w))
        total_weight += w
        for nxt, wt in adj[v]:
            if nxt not in visited:
                heapq.heappush(pq, (wt, v, nxt))
    return {"mst_edges": mst_edges, "total_weight": total_weight}


# --- Classic Problem-Solving Patterns ---
def two_sum_sorted(nums: list[int], target: int) -> tuple[int, int] | None:
    """Two Pointers on a sorted array in O(n) time, O(1) space."""
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return (lo, hi)
        if s < target:
            lo += 1
        else:
            hi -= 1
    return None


def max_subarray_window(nums: list[int], k: int) -> int:
    """Fixed-size Sliding Window maximum sum in O(n) time."""
    if k <= 0 or k > len(nums):
        raise ValueError("Invalid window size k")
    win = sum(nums[:k])
    best = win
    for i in range(k, len(nums)):
        win += nums[i] - nums[i - k]
        if win > best:
            best = win
    return best


def merge_intervals(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:
    """Sort by start and merge overlapping intervals."""
    if not intervals:
        return []
    ordered = sorted(intervals)
    merged: list[tuple[int, int]] = [ordered[0]]
    for start, end in ordered[1:]:
        prev_s, prev_e = merged[-1]
        if start <= prev_e:
            merged[-1] = (prev_s, max(prev_e, end))
        else:
            merged.append((start, end))
    return merged


def streaming_medians(stream: list[int]) -> list[float]:
    """Two Heaps pattern: max-heap lower half + min-heap upper half."""
    low: list[int] = []  # negated values for max-heap
    high: list[int] = []
    medians: list[float] = []
    for num in stream:
        heapq.heappush(low, -num)
        heapq.heappush(high, -heapq.heappop(low))
        if len(high) > len(low):
            heapq.heappush(low, -heapq.heappop(high))
        if len(low) > len(high):
            medians.append(float(-low[0]))
        else:
            medians.append((-low[0] + high[0]) / 2.0)
    return medians


def subsets_backtracking(nums: list[int]) -> list[list[int]]:
    """Backtracking power-set generator."""
    res: list[list[int]] = []
    buf: list[int] = []

    def _dfs(idx: int) -> None:
        if idx == len(nums):
            res.append(list(buf))
            return
        _dfs(idx + 1)
        buf.append(nums[idx])
        _dfs(idx + 1)
        buf.pop()

    _dfs(0)
    return res


def knapsack_01(weights: list[int], values: list[int], capacity: int) -> dict[str, Any]:
    """Solve 0/1 Knapsack via bottom-up DP and return optimal value + DP table."""
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        w, val = weights[i - 1], values[i - 1]
        for cap in range(capacity + 1):
            dp[i][cap] = dp[i - 1][cap]
            if w <= cap:
                dp[i][cap] = max(dp[i][cap], dp[i - 1][cap - w] + val)
    return {"max_value": dp[n][capacity], "dp_table": dp}


def astar_shortest_path(
    adj: dict[str, list[tuple[str, float]]],
    coords: dict[str, tuple[float, float]],
    start: str,
    goal: str,
) -> dict[str, Any]:
    """A* Search combining exact path cost g(n) with Euclidean heuristic h(n)."""

    def _h(u: str) -> float:
        x1, y1 = coords[u]
        x2, y2 = coords[goal]
        return math.hypot(x2 - x1, y2 - y1)

    g_score: dict[str, float] = {n: float("inf") for n in adj}
    g_score[start] = 0.0
    parent: dict[str, str | None] = {start: None}
    pq: list[tuple[float, float, str]] = [(_h(start), 0.0, start)]
    explored: list[str] = []

    while pq:
        _, g, u = heapq.heappop(pq)
        if g > g_score[u]:
            continue
        explored.append(u)
        if u == goal:
            break
        for v, w in adj[u]:
            cand = g + w
            if cand < g_score[v]:
                g_score[v] = cand
                parent[v] = u
                heapq.heappush(pq, (cand + _h(v), cand, v))

    path: list[str] = []
    cur: str | None = goal if g_score[goal] < float("inf") else None
    while cur is not None:
        path.append(cur)
        cur = parent.get(cur)
    path.reverse()
    return {"distance": g_score[goal], "path": path, "explored": explored}


def topological_sort(nodes: list[str], edges: list[tuple[str, str]]) -> list[str]:
    """Kahn's BFS Topological Sort for directed acyclic graphs (DAGs)."""
    indegree = {n: 0 for n in nodes}
    adj: dict[str, list[str]] = {n: [] for n in nodes}
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1
    q = deque(sorted(n for n, deg in indegree.items() if deg == 0))
    order: list[str] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in sorted(adj[u]):
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)
    if len(order) != len(nodes):
        raise ValueError("Graph contains a cycle; topological ordering does not exist")
    return order


def cyclic_sort(nums: list[int]) -> list[int]:
    """In-place O(n) time, O(1) space Cyclic Sort for integers in range [1..n]."""
    arr = list(nums)
    i = 0
    while i < len(arr):
        correct = arr[i] - 1
        if 0 <= correct < len(arr) and arr[i] != arr[correct]:
            arr[i], arr[correct] = arr[correct], arr[i]
        else:
            i += 1
    return arr


def quickselect_kth(nums: list[int], k: int) -> int:
    """Return 1-indexed ``k``-th smallest element in O(n) average time."""
    if not 1 <= k <= len(nums):
        raise ValueError("k out of bounds")
    arr = list(nums)
    lo, hi = 0, len(arr) - 1
    target = k - 1
    while lo <= hi:
        pivot = arr[hi]
        p = lo
        for j in range(lo, hi):
            if arr[j] <= pivot:
                arr[p], arr[j] = arr[j], arr[p]
                p += 1
        arr[p], arr[hi] = arr[hi], arr[p]
        if p == target:
            return arr[p]
        if p < target:
            lo = p + 1
        else:
            hi = p - 1
    return arr[target]


def count_islands(grid: list[list[int]]) -> int:
    """Island Traversal using BFS to count connected components of 1s in a 2D grid."""
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    seen = [[False] * cols for _ in range(rows)]
    islands = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and not seen[r][c]:
                islands += 1
                q = deque([(r, c)])
                seen[r][c] = True
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        in_bounds = 0 <= nr < rows and 0 <= nc < cols
                        if in_bounds and grid[nr][nc] == 1 and not seen[nr][nc]:
                            seen[nr][nc] = True
                            q.append((nr, nc))
    return islands


def greedy_interval_scheduling(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:
    """Earliest-finish-time Greedy selection of maximum non-overlapping intervals."""
    chosen: list[tuple[int, int]] = []
    last_end = -math.inf
    for start, end in sorted(intervals, key=lambda iv: iv[1]):
        if start >= last_end:
            chosen.append((start, end))
            last_end = end
    return chosen
