# 02.1 · BST, AVL Rotations, `2-3` B-Trees & Min-Heaps

## What They Mean & Why We Need Them
Inserting `[1, 2, 3, 4, 5]` into an unbalanced BST degrades it into a skinny `O(n)` linked list! **AVL Trees** auto-rotate whenever `|height(L) − height(R)| > 1`, keeping lookup strictly `O(log n)`. Databases widen nodes (`B-Tree`) to minimize disk page reads, while **Min-Heaps** pack complete trees inside flat arrays so the minimum item sits at `heap[0]` in `O(1)`!

---

## 1. Visual Tree Shapes

```text
Unbalanced BST (O(n)!)    AVL Right-Rotation ─▶ Balanced     MinHeap in Flat Array [10, 20, 15, 40]:
    30                               20                                  10 (idx 0)
   /                                /  \                                /          \
  20                               10  30                             20 (1)      15 (2)
 /                                                                   /
10 (skewed!)               Height stays O(log n)!                   40 (3)  Left=2i+1, Right=2i+2
```

- **BST 4 Traversals:** **`Inorder`** (`L → Root → R`, yields sorted order!), **`Preorder`** (`Root → L → R`, clones tree), **`Postorder`** (`L → R → Root`, safe delete), **`Level-Order`** (`BFS` queue).
- **`2-3 BTree`:** Splitting full keys upward preserves uniform depth across millions of rows (foundation of PostgreSQL/MySQL `B+ Tree` indexes).

```python
from dsa_lab.structures import AVLTree, BTree, BinarySearchTree, MinHeap

avl = AVLTree()
for v in (30, 20, 10, 25, 40): avl.insert(v)
assert avl.inorder() == [10, 20, 25, 30, 40]

mh = MinHeap(); mh.push(15); mh.push(4); mh.push(9); assert mh.pop() == 4
bt = BTree()
for k in (10, 20, 5, 6, 12): bt.insert(k)
assert bt.search(12)
```
