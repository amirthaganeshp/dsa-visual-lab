"""Tests for LinkedList, Stack, Queue, HashTable, BST, MinHeap, Sorting, Graph & DP."""

from __future__ import annotations

from dsa_lab.algorithms import (
    binary_search_steps,
    dijkstra_shortest_paths,
    knapsack_01,
    sort_with_steps,
)
from dsa_lab.cli import main
from dsa_lab.structures import (
    BinarySearchTree,
    HashTable,
    LinkedList,
    MinHeap,
    Queue,
    Stack,
)


def test_linear_structures_and_hashtable() -> None:
    ll = LinkedList()
    ll.append(10)
    ll.append(20)
    ll.prepend(5)
    assert ll.to_list() == [5, 10, 20]

    st = Stack()
    st.push("a")
    st.push("b")
    assert st.pop() == "b"

    q = Queue()
    q.enqueue(1)
    q.enqueue(2)
    assert q.dequeue() == 1

    ht = HashTable(capacity=5)
    ht.put("alpha", 100)
    ht.put("beta", 200)
    assert ht.get("alpha") == 100
    assert ht.get("missing", -1) == -1


def test_bst_and_min_heap() -> None:
    vals = [40, 20, 60, 10, 30, 50, 70]
    bst = BinarySearchTree()
    heap = MinHeap()
    for v in vals:
        bst.insert(v)
        heap.push(v)

    assert bst.inorder() == sorted(vals)
    assert bst.contains(30) and not bst.contains(99)

    popped = [heap.pop_min() for _ in range(len(vals))]
    assert popped == sorted(vals)


def test_sorting_search_dijkstra_and_dp() -> None:
    unsorted = [38, 27, 43, 3, 9, 82, 10]
    for algo in ("bubble", "insertion", "mergesort", "quicksort"):
        res = sort_with_steps(unsorted, algo=algo)
        assert res["sorted"] == sorted(unsorted)
        assert len(res["frames"]) > 1

    bs = binary_search_steps(sorted(unsorted), 43)
    assert bs["found"] and bs["index"] == 5

    graph = {
        "A": [("B", 4), ("C", 2)],
        "B": [("A", 4), ("C", 1), ("D", 5)],
        "C": [("A", 2), ("B", 1), ("D", 8), ("E", 10)],
        "D": [("B", 5), ("C", 8), ("E", 2)],
        "E": [("C", 10), ("D", 2)],
    }
    sp = dijkstra_shortest_paths(graph, "A")
    assert sp["distances"] == {"A": 0.0, "B": 3.0, "C": 2.0, "D": 8.0, "E": 10.0}

    assert knapsack_01([2, 3, 4, 5], [3, 4, 5, 6], 5)["max_value"] == 7
    assert main(["summary"]) == 0
