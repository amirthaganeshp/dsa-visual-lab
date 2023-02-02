"""Core and advanced data structures: Linear, Hash, BST, AVL, Heap, Trie, Segment, BIT, DSU."""

from __future__ import annotations

import math
import random
from bisect import bisect_left
from collections import deque
from dataclasses import dataclass, field
from typing import Any


@dataclass
class ListNode:
    value: Any
    next: ListNode | None = None


class LinkedList:
    """Singly linked list supporting O(1) head insert and linear traversal."""

    def __init__(self) -> None:
        self.head: ListNode | None = None

    def prepend(self, value: Any) -> None:
        self.head = ListNode(value, self.head)

    def append(self, value: Any) -> None:
        node = ListNode(value)
        if not self.head:
            self.head = node
            return
        cur = self.head
        while cur.next:
            cur = cur.next
        cur.next = node

    def has_cycle(self) -> bool:
        """Floyd's Fast & Slow pointer cycle detection in O(1) space."""
        slow = fast = self.head
        while fast and fast.next:
            slow = slow.next  # type: ignore[assignment]
            fast = fast.next.next
            if slow is fast:
                return True
        return False

    def to_list(self) -> list[Any]:
        out: list[Any] = []
        cur = self.head
        while cur:
            out.append(cur.value)
            cur = cur.next
        return out


class Stack:
    """LIFO stack backed by Python list."""

    def __init__(self) -> None:
        self._items: list[Any] = []

    def push(self, item: Any) -> None:
        self._items.append(item)

    def pop(self) -> Any:
        if not self._items:
            raise IndexError("pop from empty Stack")
        return self._items.pop()

    def to_list(self) -> list[Any]:
        return list(self._items)


class Queue:
    """FIFO queue backed by collections.deque for O(1) pops."""

    def __init__(self) -> None:
        self._items: deque[Any] = deque()

    def enqueue(self, item: Any) -> None:
        self._items.append(item)

    def dequeue(self) -> Any:
        if not self._items:
            raise IndexError("dequeue from empty Queue")
        return self._items.popleft()

    def to_list(self) -> list[Any]:
        return list(self._items)


class HashTable:
    """Separate-chaining hash table demonstrating buckets & collision lists."""

    def __init__(self, capacity: int = 7) -> None:
        self.capacity = capacity
        self.buckets: list[list[tuple[Any, Any]]] = [[] for _ in range(capacity)]

    def _idx(self, key: Any) -> int:
        return hash(key) % self.capacity

    def put(self, key: Any, value: Any) -> int:
        idx = self._idx(key)
        bucket = self.buckets[idx]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return idx
        bucket.append((key, value))
        return idx

    def get(self, key: Any, default: Any = None) -> Any:
        for k, v in self.buckets[self._idx(key)]:
            if k == key:
                return v
        return default


@dataclass
class BSTNode:
    key: int
    left: BSTNode | None = None
    right: BSTNode | None = None
    height: int = 1


class BinarySearchTree:
    """Binary Search Tree supporting Pre-Order, In-Order, Post-Order & Level-Order BFS."""

    def __init__(self) -> None:
        self.root: BSTNode | None = None

    def insert(self, key: int) -> None:
        if not self.root:
            self.root = BSTNode(key)
            return
        cur = self.root
        while True:
            if key < cur.key:
                if cur.left is None:
                    cur.left = BSTNode(key)
                    return
                cur = cur.left
            elif key > cur.key:
                if cur.right is None:
                    cur.right = BSTNode(key)
                    return
                cur = cur.right
            else:
                return

    def contains(self, key: int) -> bool:
        cur = self.root
        while cur:
            if key == cur.key:
                return True
            cur = cur.left if key < cur.key else cur.right
        return False

    def preorder(self) -> list[int]:
        res: list[int] = []

        def _walk(node: BSTNode | None) -> None:
            if not node:
                return
            res.append(node.key)
            _walk(node.left)
            _walk(node.right)

        _walk(self.root)
        return res

    def inorder(self) -> list[int]:
        res: list[int] = []

        def _walk(node: BSTNode | None) -> None:
            if not node:
                return
            _walk(node.left)
            res.append(node.key)
            _walk(node.right)

        _walk(self.root)
        return res

    def postorder(self) -> list[int]:
        res: list[int] = []

        def _walk(node: BSTNode | None) -> None:
            if not node:
                return
            _walk(node.left)
            _walk(node.right)
            res.append(node.key)

        _walk(self.root)
        return res

    def level_order(self) -> list[int]:
        if not self.root:
            return []
        res: list[int] = []
        q: deque[BSTNode] = deque([self.root])
        while q:
            node = q.popleft()
            res.append(node.key)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        return res


class AVLTree:
    """Self-balancing AVL tree guaranteeing O(log n) height via LL/RR/LR/RL rotations."""

    def __init__(self) -> None:
        self.root: BSTNode | None = None

    @staticmethod
    def _h(node: BSTNode | None) -> int:
        return node.height if node else 0

    def _update(self, node: BSTNode) -> None:
        node.height = 1 + max(self._h(node.left), self._h(node.right))

    def _bf(self, node: BSTNode) -> int:
        return self._h(node.left) - self._h(node.right)

    def _rot_right(self, y: BSTNode) -> BSTNode:
        x = y.left
        assert x is not None
        y.left = x.right
        x.right = y
        self._update(y)
        self._update(x)
        return x

    def _rot_left(self, x: BSTNode) -> BSTNode:
        y = x.right
        assert y is not None
        x.right = y.left
        y.left = x
        self._update(x)
        self._update(y)
        return y

    def insert(self, key: int) -> None:
        def _ins(node: BSTNode | None, k: int) -> BSTNode:
            if not node:
                return BSTNode(k)
            if k < node.key:
                node.left = _ins(node.left, k)
            elif k > node.key:
                node.right = _ins(node.right, k)
            else:
                return node

            self._update(node)
            bf = self._bf(node)
            if bf > 1 and node.left and k < node.left.key:
                return self._rot_right(node)
            if bf < -1 and node.right and k > node.right.key:
                return self._rot_left(node)
            if bf > 1 and node.left and k > node.left.key:
                node.left = self._rot_left(node.left)
                return self._rot_right(node)
            if bf < -1 and node.right and k < node.right.key:
                node.right = self._rot_right(node.right)
                return self._rot_left(node)
            return node

        self.root = _ins(self.root, key)

    def height(self) -> int:
        return self._h(self.root)


class MinHeap:
    """Array-backed binary min-heap implementing sift-up and sift-down."""

    def __init__(self) -> None:
        self.data: list[int] = []

    def push(self, val: int) -> None:
        self.data.append(val)
        idx = len(self.data) - 1
        while idx > 0:
            parent = (idx - 1) // 2
            if self.data[idx] < self.data[parent]:
                self.data[idx], self.data[parent] = self.data[parent], self.data[idx]
                idx = parent
            else:
                break

    def pop_min(self) -> int:
        if not self.data:
            raise IndexError("pop from empty MinHeap")
        root = self.data[0]
        last = self.data.pop()
        if self.data:
            self.data[0] = last
            self._sift_down(0)
        return root

    def _sift_down(self, idx: int) -> None:
        n = len(self.data)
        while True:
            smallest = idx
            left, right = 2 * idx + 1, 2 * idx + 2
            if left < n and self.data[left] < self.data[smallest]:
                smallest = left
            if right < n and self.data[right] < self.data[smallest]:
                smallest = right
            if smallest == idx:
                break
            self.data[idx], self.data[smallest] = self.data[smallest], self.data[idx]
            idx = smallest


@dataclass
class TrieNode:
    children: dict[str, TrieNode] = field(default_factory=dict)
    is_end: bool = False


class Trie:
    """Prefix tree supporting O(L) word insert, exact search, and prefix autocomplete."""

    def __init__(self) -> None:
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        cur = self.root
        for ch in word:
            if ch not in cur.children:
                cur.children[ch] = TrieNode()
            cur = cur.children[ch]
        cur.is_end = True

    def search(self, word: str) -> bool:
        node = self._walk(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> list[str]:
        node = self._walk(prefix)
        if node is None:
            return []
        matches: list[str] = []

        def _dfs(cur: TrieNode, buf: list[str]) -> None:
            if cur.is_end:
                matches.append(prefix + "".join(buf))
            for ch in sorted(cur.children):
                buf.append(ch)
                _dfs(cur.children[ch], buf)
                buf.pop()

        _dfs(node, [])
        return matches

    def _walk(self, text: str) -> TrieNode | None:
        cur = self.root
        for ch in text:
            if ch not in cur.children:
                return None
            cur = cur.children[ch]
        return cur


class SegmentTree:
    """Range-sum Segment Tree supporting O(log n) point updates and range queries."""

    def __init__(self, values: list[int]) -> None:
        self.n = len(values)
        self.tree = [0] * (2 * self.n)
        for i, v in enumerate(values):
            self.tree[self.n + i] = v
        for i in range(self.n - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def update(self, idx: int, value: int) -> None:
        pos = idx + self.n
        self.tree[pos] = value
        while pos > 1:
            pos //= 2
            self.tree[pos] = self.tree[2 * pos] + self.tree[2 * pos + 1]

    def range_sum(self, left: int, right: int) -> int:
        """Return sum on inclusive interval [left, right]."""
        res = 0
        l_pos = left + self.n
        r_pos = right + self.n + 1
        while l_pos < r_pos:
            if l_pos & 1:
                res += self.tree[l_pos]
                l_pos += 1
            if r_pos & 1:
                r_pos -= 1
                res += self.tree[r_pos]
            l_pos //= 2
            r_pos //= 2
        return res


class FenwickTree:
    """Binary Indexed Tree (BIT) supporting O(log n) prefix sums & point increments."""

    def __init__(self, size: int) -> None:
        self.n = size
        self.bit = [0] * (size + 1)

    def add(self, idx: int, delta: int) -> None:
        i = idx + 1
        while i <= self.n:
            self.bit[i] += delta
            i += i & -i

    def prefix_sum(self, idx: int) -> int:
        res = 0
        i = idx + 1
        while i > 0:
            res += self.bit[i]
            i -= i & -i
        return res


class DisjointSet:
    """Union-Find with path compression and union by rank."""

    def __init__(self, items: list[str]) -> None:
        self.parent = {x: x for x in items}
        self.rank = {x: 0 for x in items}

    def find(self, x: str) -> str:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])
        return self.parent[x]

    def union(self, a: str, b: str) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True


class SuffixArray:
    """Suffix Array + Suffix Search enabling O(m log n) substring queries in documents."""

    def __init__(self, text: str) -> None:
        self.text = text
        self.sa = sorted(range(len(text)), key=lambda i: text[i:])

    def search(self, pattern: str) -> list[int]:
        """Return sorted starting indices where ``pattern`` occurs in ``self.text``."""
        if not pattern:
            return []
        n, m = len(self.text), len(pattern)
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            sub = self.text[self.sa[mid] : self.sa[mid] + m]
            if sub < pattern:
                lo = mid + 1
            else:
                hi = mid
        matches: list[int] = []
        idx = lo
        while idx < n and self.text[self.sa[idx] : self.sa[idx] + m] == pattern:
            matches.append(self.sa[idx])
            idx += 1
        return sorted(matches)


@dataclass
class BBox2D:
    """2D axis-aligned bounding box storing an item identifier."""

    label: str
    x1: float
    y1: float
    x2: float
    y2: float

    def distance_to_point(self, px: float, py: float) -> float:
        dx = max(self.x1 - px, 0.0, px - self.x2)
        dy = max(self.y1 - py, 0.0, py - self.y2)
        return math.hypot(dx, dy)


class SpatialRTree:
    """Lightweight 2D R-Tree spatial index grouping bounding boxes for nearest-neighbor search."""

    def __init__(self, max_entries: int = 3) -> None:
        self.max_entries = max_entries
        self.entries: list[BBox2D] = []

    def insert(self, box: BBox2D) -> None:
        self.entries.append(box)

    def groups(self) -> list[tuple[tuple[float, float, float, float], list[BBox2D]]]:
        """Group boxes sorted along X into parent MBR bounding rectangles."""
        ordered = sorted(self.entries, key=lambda b: (b.x1 + b.x2) * 0.5)
        mbrs: list[tuple[tuple[float, float, float, float], list[BBox2D]]] = []
        for i in range(0, len(ordered), self.max_entries):
            chunk = ordered[i : i + self.max_entries]
            mbr = (
                min(b.x1 for b in chunk),
                min(b.y1 for b in chunk),
                max(b.x2 for b in chunk),
                max(b.y2 for b in chunk),
            )
            mbrs.append((mbr, chunk))
        return mbrs

    def nearest_neighbor(self, px: float, py: float) -> tuple[BBox2D | None, float]:
        """Branch-and-bound nearest-neighbor search pruning parent MBRs farther than best."""
        best_box: BBox2D | None = None
        best_dist = float("inf")
        candidates = []
        for mbr, chunk in self.groups():
            mx1, my1, mx2, my2 = mbr
            mdx = max(mx1 - px, 0.0, px - mx2)
            mdy = max(my1 - py, 0.0, py - my2)
            candidates.append((math.hypot(mdx, mdy), chunk))
        for mbr_dist, chunk in sorted(candidates, key=lambda item: item[0]):
            if mbr_dist >= best_dist:
                continue
            for box in chunk:
                d = box.distance_to_point(px, py)
                if d < best_dist:
                    best_dist = d
                    best_box = box
        return best_box, best_dist


@dataclass
class _SkipNode:
    key: int
    forward: list[_SkipNode | None]


class SkipList:
    """Probabilistic multi-level linked list supporting expected O(log n) search & insert."""

    def __init__(self, max_level: int = 4, p: float = 0.5, seed: int = 7) -> None:
        self.max_level = max_level
        self.p = p
        self._rng = random.Random(seed)
        self.level = 1
        self.head = _SkipNode(-10**9, [None] * max_level)

    def _random_level(self) -> int:
        lvl = 1
        while self._rng.random() < self.p and lvl < self.max_level:
            lvl += 1
        return lvl

    def insert(self, key: int) -> None:
        update: list[_SkipNode] = [self.head] * self.max_level
        cur = self.head
        for i in range(self.level - 1, -1, -1):
            while cur.forward[i] and cur.forward[i].key < key:
                cur = cur.forward[i]  # type: ignore[assignment]
            update[i] = cur
        nxt = cur.forward[0]
        if nxt and nxt.key == key:
            return
        lvl = self._random_level()
        if lvl > self.level:
            for i in range(self.level, lvl):
                update[i] = self.head
            self.level = lvl
        node = _SkipNode(key, [None] * lvl)
        for i in range(lvl):
            node.forward[i] = update[i].forward[i]
            update[i].forward[i] = node

    def search(self, key: int) -> list[int]:
        """Return traversal path of visited keys (empty if absent) or path ending at key."""
        cur = self.head
        for i in range(self.level - 1, -1, -1):
            while cur.forward[i] and cur.forward[i].key < key:
                cur = cur.forward[i]  # type: ignore[assignment]
        cand = cur.forward[0]
        return [key] if cand and cand.key == key else []

    def levels_snapshot(self) -> list[list[int]]:
        """Return keys present at each Skip List lane from level 0 upward."""
        lanes: list[list[int]] = []
        for lvl in range(self.level):
            row: list[int] = []
            cur = self.head.forward[lvl]
            while cur:
                row.append(cur.key)
                cur = cur.forward[lvl]
            lanes.append(row)
        return lanes


class BTree:
    """2-3 Balanced Multiway Tree (minimum degree t=2) used in database indexing."""

    @dataclass
    class _Node:
        leaf: bool = True
        keys: list[int] = field(default_factory=list)
        children: list[BTree._Node] = field(default_factory=list)

    def __init__(self) -> None:
        self.t = 2  # Max 3 keys, min 1 key (except root) -> 2-3-4 / B-Tree
        self.root = BTree._Node()

    def search(self, key: int) -> bool:
        node = self.root
        while True:
            idx = bisect_left(node.keys, key)
            if idx < len(node.keys) and node.keys[idx] == key:
                return True
            if node.leaf:
                return False
            node = node.children[idx]

    def _split_child(self, parent: BTree._Node, i: int) -> None:
        full = parent.children[i]
        right = BTree._Node(leaf=full.leaf)
        mid_key = full.keys[1]
        right.keys = full.keys[2:]
        full.keys = full.keys[:1]
        if not full.leaf:
            right.children = full.children[2:]
            full.children = full.children[:2]
        parent.children.insert(i + 1, right)
        parent.keys.insert(i, mid_key)

    def insert(self, key: int) -> None:
        root = self.root
        if len(root.keys) == 3:
            new_root = BTree._Node(leaf=False, children=[root])
            self.root = new_root
            self._split_child(new_root, 0)
        cur = self.root
        while not cur.leaf:
            idx = bisect_left(cur.keys, key)
            if len(cur.children[idx].keys) == 3:
                self._split_child(cur, idx)
                if key > cur.keys[idx]:
                    idx += 1
            cur = cur.children[idx]
        idx = bisect_left(cur.keys, key)
        if idx == len(cur.keys) or cur.keys[idx] != key:
            cur.keys.insert(idx, key)

    def level_keys(self) -> list[list[list[int]]]:
        """Return node key tuples grouped by tree depth for visualization."""
        out: list[list[list[int]]] = []
        q: deque[BTree._Node] = deque([self.root])
        while q:
            lvl: list[list[int]] = []
            for _ in range(len(q)):
                node = q.popleft()
                lvl.append(list(node.keys))
                for ch in node.children:
                    q.append(ch)
            out.append(lvl)
        return out
