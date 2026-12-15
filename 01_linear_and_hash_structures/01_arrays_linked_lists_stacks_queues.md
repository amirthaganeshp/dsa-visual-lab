# 01.1 · Arrays, Linked Lists (`has_cycle`), Stacks & Queues

## What They Mean & Why We Need Them
Arrays store elements side-by-side (`O(1)` index jump `base + i * size`), whereas Linked Lists chain heap nodes via `.next` pointers (`O(1)` head splice, no shifting). **Stacks (`LIFO`)** and **Queues (`FIFO`)** restrict operations to enforce exact processing order!

---

## 1. Visual Memory & Flow Comparison

```text
Contiguous Array:      [ 10 | 20 | 30 | 40 ]   ──▶ O(1) index, O(n) insert at front
Singly Linked List:    [5|•]─▶ [10|•]─▶ [20|None]
Fast/Slow Cycle Check: slow 1 step/tick, fast 2 steps/tick ──▶ meet iff loop exists!

Stack (LIFO - Undo / DFS):   push/pop Top ONLY ─▶  [C] ← Top   [B]   [A]
Queue (FIFO - BFS / Print):  enqueue Tail ──▶ [A][B][C] ──▶ dequeue Head
```

```mermaid
flowchart LR
  LL["Linked List Node: val + next"] --> FastSlow{"Floyd Cycle: slow += 1, fast += 2"}
  FastSlow -- "fast reaches None" --> NoLoop["Acyclic ✓"]
  FastSlow -- "fast == slow" --> Cycle["Cycle Detected!"]
```

---

## 2. Complexity & Usage (`src/dsa_lab/structures.py`)

| Structure | Read `[i]` | Insert Front | Insert Back | Real-World Use |
|---|---|---|---|---|
| **Dynamic Array** | **`O(1)`** | `O(n)` | `O(1)` amortized | Dense numerical tables, matrix ops |
| **Linked List** | `O(n)` | **`O(1)`** | `O(1)` w/ tail | Feeds, LRU doubly-linked eviction |
| **Stack** | — | — | `O(1)` push/pop | Undo/Redo, call stack, DFS |
| **Queue** | — | `O(1)` popleft | `O(1)` append | Task queues, level-order BFS |

```python
from dsa_lab.structures import LinkedList, Queue, Stack

ll = LinkedList()
ll.append(10); ll.append(20); ll.prepend(5)
assert ll.to_list() == [5, 10, 20] and not ll.has_cycle()

st = Stack(); st.push("edit1"); st.push("edit2"); assert st.pop() == "edit2"
q = Queue(); q.enqueue("job1"); q.enqueue("job2"); assert q.dequeue() == "job1"
```
