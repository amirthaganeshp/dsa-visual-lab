"""Algorithms with step-by-step trace outputs: Search, Sort, Graph, and DP."""

from __future__ import annotations

import heapq
from typing import Any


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
    """Sort ``values`` using Bubble, Insertion, Merge, or Quick sort and trace snapshots."""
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
