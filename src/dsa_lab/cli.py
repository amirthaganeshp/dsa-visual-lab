"""CLI for DSA benchmarks and visual lab summary."""

from __future__ import annotations

import argparse
import json

from dsa_lab.algorithms import (
    astar_shortest_path,
    binary_search_steps,
    count_islands,
    cyclic_sort,
    dijkstra_shortest_paths,
    knapsack_01,
    quickselect_kth,
    sort_with_steps,
)
from dsa_lab.structures import (
    BBox2D,
    BinarySearchTree,
    MinHeap,
    SpatialRTree,
    SuffixArray,
)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="dsa-lab")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("summary", help="Print sample structure & algorithm summaries.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    if args.command == "summary":
        sample = [38, 27, 43, 3, 9, 82, 10]
        bst = BinarySearchTree()
        heap = MinHeap()
        for val in sample:
            bst.insert(val)
            heap.push(val)

        graph = {
            "A": [("B", 4), ("C", 2)],
            "B": [("A", 4), ("C", 1), ("D", 5)],
            "C": [("A", 2), ("B", 1), ("D", 8), ("E", 10)],
            "D": [("B", 5), ("C", 8), ("E", 2)],
            "E": [("C", 10), ("D", 2)],
        }
        sa = SuffixArray("datastructuresandalgorithms")
        rtree = SpatialRTree()
        for lbl, x1, y1, x2, y2 in [
            ("Cafe", 1.0, 2.0, 2.0, 3.0),
            ("Park", 6.0, 1.0, 8.0, 3.0),
            ("Gym", 3.0, 7.0, 4.0, 8.0),
        ]:
            rtree.insert(BBox2D(lbl, x1, y1, x2, y2))
        nn_box, _ = rtree.nearest_neighbor(1.5, 2.5)
        coords = {
            "A": (0.0, 2.0),
            "B": (2.0, 4.0),
            "C": (2.0, 0.0),
            "D": (5.0, 3.0),
            "E": (5.0, 1.0),
        }
        astar = astar_shortest_path(graph, coords, "A", "E")
        print(
            json.dumps(
                {
                    "bst_inorder": bst.inorder(),
                    "min_heap_array": heap.data,
                    "suffix_matches_str": sa.search("str"),
                    "rtree_nearest": nn_box.label if nn_box else None,
                    "quicksort_swaps": sort_with_steps(sample, "quicksort")["swaps"],
                    "binary_search_43": binary_search_steps(bst.inorder(), 43),
                    "cyclic_sort": cyclic_sort([3, 1, 5, 4, 2]),
                    "quickselect_3rd": quickselect_kth(sample, 3),
                    "dijkstra_from_A": dijkstra_shortest_paths(graph, "A")["distances"],
                    "astar_A_to_E": astar["path"],
                    "islands_count": count_islands([[1, 1, 0], [0, 1, 0], [0, 0, 1]]),
                    "knapsack_max": knapsack_01([2, 3, 4, 5], [3, 4, 5, 6], 5)["max_value"],
                },
                indent=2,
            )
        )
        return 0
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
