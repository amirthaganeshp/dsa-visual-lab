# 01.2 · Hash Tables, Skip Lists & Suffix Arrays (`structures.py`)

## What They Mean & Why We Need Them
- **Hash Table:** Turns key lookups (`"user_42"`) from `O(n)` scans into `O(1)` direct bucket jumps via `hash(key) % capacity` (handling collisions via bucket chaining).
- **Skip List:** Adds randomized express highways over a sorted linked list—giving **`O(log n)` sorted range search** without strict tree rotations (used in Redis sorted sets!).
- **Suffix Array:** Sorts all suffixes of a text alphabetically so substring search (`Ctrl+F` inside books or DNA sequences) runs in **`O(m log n)`** binary search!

---

## 1. Visual Architecture

```text
Hash Table (Chaining):
  bucket[0] ─▶ None
  bucket[1] ─▶ ("api", 200) ─▶ ("cdn", 304)   ◀── collision chained in O(1) avg

Skip List (Express Highways):
  L2: head ───────────────────▶ [30] ─────────────▶ None
  L1: head ───────▶ [15] ─────▶ [30] ─────▶ [50] ─▶ None
  L0: head ─▶ [7] ─▶ [15] ─▶ [22] ─▶ [30] ─▶ [50] ─▶ None   (Search skips nodes!)

Suffix Array on "banana$" (sorted suffixes):
  sa = [6:"$", 5:"a$", 3:"ana$", 1:"anana$", 0:"banana$", 4:"na$", 2:"nana$"]
  Binary search "ana" matches indices 2 & 3 -> exact offsets [3, 1]!
```

```python
from dsa_lab.structures import HashTable, SkipList, SuffixArray

ht = HashTable(capacity=8); ht.put("cache", 42); assert ht.get("cache") == 42
sl = SkipList()
for x in (20, 5, 35, 12): sl.insert(x)
assert sl.search(12) and not sl.search(99)

sa = SuffixArray("banana")
assert sorted(sa.search("ana")) == [1, 3]
```
