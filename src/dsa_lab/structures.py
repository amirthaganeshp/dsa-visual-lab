"""Core data structures: LinkedList, Stack, Queue, HashTable, BST, and MinHeap."""

from __future__ import annotations

from collections import deque
from dataclasses import dataclass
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


class BinarySearchTree:
    """Binary Search Tree supporting insert, search, and sorted in-order traversal."""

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
