"""Tests for all DS & Algorithms: Linear, AVL, Trie, Segment/Fenwick, DSU, Sorts, MST, Patterns."""

from __future__ import annotations

from dsa_lab.algorithms import (
    astar_shortest_path,
    bellman_ford_shortest_paths,
    binary_search_steps,
    count_islands,
    cyclic_sort,
    dijkstra_shortest_paths,
    greedy_interval_scheduling,
    knapsack_01,
    kruskal_mst,
    linear_search,
    max_subarray_window,
    merge_intervals,
    prim_mst,
    quickselect_kth,
    sort_with_steps,
    streaming_medians,
    subsets_backtracking,
    topological_sort,
    two_sum_sorted,
)
from dsa_lab.cli import main
from dsa_lab.structures import (
    AVLTree,
    BBox2D,
    BinarySearchTree,
    BTree,
    DisjointSet,
    FenwickTree,
    HashTable,
    LinkedList,
    ListNode,
    MinHeap,
    Queue,
    SegmentTree,
    SkipList,
    SpatialRTree,
    Stack,
    SuffixArray,
    Trie,
)


def test_linear_structures_cycle_and_hashtable() -> None:
    ll = LinkedList()
    ll.append(10)
    ll.append(20)
    ll.prepend(5)
    assert ll.to_list() == [5, 10, 20]
    assert not ll.has_cycle()

    n1, n2 = ListNode(1), ListNode(2)
    n1.next = n2
    n2.next = n1
    cyc = LinkedList()
    cyc.head = n1
    assert cyc.has_cycle()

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


def test_bst_traversals_avl_heap_trie_and_range_trees() -> None:
    vals = [40, 20, 60, 10, 30, 50, 70]
    bst = BinarySearchTree()
    heap = MinHeap()
    for v in vals:
        bst.insert(v)
        heap.push(v)

    assert bst.inorder() == sorted(vals)
    assert bst.preorder() == [40, 20, 10, 30, 60, 50, 70]
    assert bst.postorder() == [10, 30, 20, 50, 70, 60, 40]
    assert bst.level_order() == [40, 20, 60, 10, 30, 50, 70]
    assert bst.contains(30) and not bst.contains(99)
    assert [heap.pop_min() for _ in range(len(vals))] == sorted(vals)

    avl = AVLTree()
    for x in range(1, 16):
        avl.insert(x)
    assert avl.height() <= 4

    trie = Trie()
    for w in ["data", "database", "day", "docker"]:
        trie.insert(w)
    assert trie.search("database") and not trie.search("dat")
    assert trie.starts_with("da") == ["data", "database", "day"]

    seg = SegmentTree([2, 4, 5, 7, 9])
    assert seg.range_sum(1, 3) == 16
    seg.update(2, 10)
    assert seg.range_sum(1, 3) == 21

    bit = FenwickTree(5)
    for idx, val in enumerate([2, 4, 5, 7, 9]):
        bit.add(idx, val)
    assert bit.prefix_sum(3) == 18


def test_all_six_sorts_graphs_mst_and_patterns() -> None:
    unsorted = [38, 27, 43, 3, 9, 82, 10]
    for algo in ("bubble", "selection", "insertion", "heapsort", "mergesort", "quicksort"):
        res = sort_with_steps(unsorted, algo=algo)
        assert res["sorted"] == sorted(unsorted)

    assert linear_search(unsorted, 43) == 2
    bs = binary_search_steps(sorted(unsorted), 43)
    assert bs["found"] and bs["index"] == 5

    graph = {
        "A": [("B", 4), ("C", 2)],
        "B": [("A", 4), ("C", 1), ("D", 5)],
        "C": [("A", 2), ("B", 1), ("D", 8), ("E", 10)],
        "D": [("B", 5), ("C", 8), ("E", 2)],
        "E": [("C", 10), ("D", 2)],
    }
    assert dijkstra_shortest_paths(graph, "A")["distances"] == {
        "A": 0.0,
        "B": 3.0,
        "C": 2.0,
        "D": 8.0,
        "E": 10.0,
    }
    bf = bellman_ford_shortest_paths(
        ["A", "B", "C"], [("A", "B", 4), ("A", "C", 5), ("C", "B", -2)], "A"
    )
    assert not bf["has_negative_cycle"] and bf["distances"]["B"] == 3.0

    edges = [("A", "B", 4), ("A", "C", 2), ("B", "C", 1), ("B", "D", 5), ("D", "E", 2)]
    assert kruskal_mst(["A", "B", "C", "D", "E"], edges)["total_weight"] == 10
    assert prim_mst(graph, "A")["total_weight"] == 10

    dsu = DisjointSet(["x", "y", "z"])
    assert dsu.union("x", "y") and not dsu.union("x", "y")

    assert two_sum_sorted([1, 3, 5, 8, 12], 13) in {(0, 4), (2, 3)}
    assert max_subarray_window([2, 1, 5, 1, 3, 2], 3) == 9
    assert merge_intervals([(1, 3), (2, 6), (8, 10)]) == [(1, 6), (8, 10)]
    assert streaming_medians([5, 15, 1, 3]) == [5.0, 10.0, 5.0, 4.0]
    assert len(subsets_backtracking([1, 2, 3])) == 8
    assert knapsack_01([2, 3, 4, 5], [3, 4, 5, 6], 5)["max_value"] == 7

    sa = SuffixArray("banana")
    assert sa.search("ana") == [1, 3]

    rt = SpatialRTree(max_entries=2)
    rt.insert(BBox2D("Cafe", 1.0, 1.0, 2.0, 2.0))
    rt.insert(BBox2D("Park", 7.0, 7.0, 9.0, 9.0))
    rt.insert(BBox2D("Library", 4.0, 4.0, 5.0, 5.0))
    nearest, dist = rt.nearest_neighbor(4.2, 4.3)
    assert nearest is not None and nearest.label == "Library" and dist == 0.0

    sl = SkipList()
    for v in [15, 3, 27, 9, 42]:
        sl.insert(v)
    assert sl.search(27) == [27] and sl.search(99) == []

    bt = BTree()
    for v in [10, 20, 5, 6, 12, 30, 7, 17]:
        bt.insert(v)
    assert bt.search(12) and not bt.search(99)
    assert len(bt.level_keys()) >= 2

    coords = {
        "A": (0.0, 2.0),
        "B": (2.0, 4.0),
        "C": (2.0, 0.0),
        "D": (5.0, 3.0),
        "E": (5.0, 1.0),
    }
    weighted_adj: dict[str, list[tuple[str, float]]] = {
        k: [(nbr, float(wt)) for nbr, wt in nbrs] for k, nbrs in graph.items()
    }
    ast = astar_shortest_path(weighted_adj, coords, "A", "E")
    assert ast["distance"] == 10.0 and ast["path"][0] == "A" and ast["path"][-1] == "E"

    topo = topological_sort(["A", "B", "C", "D"], [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")])
    assert topo == ["A", "B", "C", "D"]
    assert cyclic_sort([3, 5, 2, 1, 4]) == [1, 2, 3, 4, 5]
    assert quickselect_kth([38, 27, 43, 3, 9, 82, 10], 4) == 27
    assert count_islands([[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 1]]) == 2
    assert greedy_interval_scheduling([(1, 4), (2, 3), (3, 5), (0, 6)]) == [(2, 3), (3, 5)]
    assert main(["summary"]) == 0
