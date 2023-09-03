const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', cur);
    try { localStorage.setItem('theme', cur); } catch (e) {}
  });
}

// 0. 10 Daily Data Structures Cards
const DAILY_DS = [
  { name: 'Array', pic: '[0 | 1 | 2 | 3]', use: 'Math vectors, matrices, fast O(1) index lookup' },
  { name: 'Linked List', pic: '[a|•] → [b|•] → null', use: 'Social feeds, playlists, O(1) splice/insert' },
  { name: 'Stack (LIFO)', pic: 'top [c, b, a]', use: 'Undo/Redo history, call stack, DFS' },
  { name: 'Queue (FIFO)', pic: 'in → [a, b, c] → out', use: 'Printer jobs, task queues, BFS traversal' },
  { name: 'Hash Table', pic: 'h(k)%M → bucket chain', use: 'Caches, dictionaries, O(1) avg lookup' },
  { name: 'Heap (Priority Q)', pic: 'parent ≤ children', use: 'Task scheduling, Dijkstra, streaming median' },
  { name: 'Tree / BST / AVL', pic: 'left < node < right', use: 'HTML DOM, DB B-Trees, sorted range search' },
  { name: 'Trie / Suffix Tree', pic: 'd → a → t → a*', use: 'Autocomplete & fast substring search' },
  { name: 'Graph', pic: 'V nodes + E edges', use: 'Social graphs, GPS shortest paths, MST' },
  { name: 'Spatial R-Tree', pic: 'nested 2D boxes', use: 'Nearest-neighbor map & geo search' },
];
document.getElementById('dailyCards').innerHTML = DAILY_DS
  .map((d) => `<div class="daily-card"><strong>${d.name}</strong><code>${d.pic}</code><span>${d.use}</span></div>`)
  .join('');

// 1. Linear Structures & Hash Table
let activeStruct = 'linkedlist';
let linearItems = [12, 27, 35, 48];
let hashVals = [14, 22, 7, 19, 31];

const STRUCT_TABS = [
  { id: 'array', label: 'Array', desc: 'Contiguous indexed slots [0..n-1]: O(1) random read, O(n) middle insert.' },
  { id: 'linkedlist', label: 'Linked List', desc: 'Nodes point forward via next references: O(1) head insert, O(n) scan.' },
  { id: 'stack', label: 'Stack (LIFO)', desc: 'Last-In, First-Out: push & pop both operate at the top in O(1).' },
  { id: 'queue', label: 'Queue (FIFO)', desc: 'First-In, First-Out: enqueue at tail, dequeue from front in O(1).' },
  { id: 'hashtable', label: 'Hash Table (mod 7)', desc: 'Maps key -> bucket (key % 7) with separate chaining on collisions.' },
];

function renderStruct() {
  const tab = STRUCT_TABS.find((t) => t.id === activeStruct);
  document.getElementById('structExplain').textContent = tab.desc;
  document.getElementById('structTabs').querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.id === activeStruct);
  });

  const stage = document.getElementById('structStage');
  if (activeStruct === 'hashtable') {
    const buckets = Array.from({ length: 7 }, () => []);
    hashVals.forEach((v) => buckets[((v % 7) + 7) % 7].push(v));
    stage.innerHTML = `<div class="hash-grid">${buckets
      .map((b, i) => `<div class="hash-bucket"><strong>Bucket [${i}]</strong>${b.length ? b.join(' → ') : '<span class="muted">empty</span>'}</div>`)
      .join('')}</div>`;
    return;
  }

  if (!linearItems.length) {
    stage.innerHTML = '<span class="muted">Empty — click Insert / Push to add items.</span>';
    return;
  }

  if (activeStruct === 'array') {
    stage.innerHTML = linearItems.map((v, i) => `<div class="node-box">[${i}] = ${v}</div>`).join('');
  } else if (activeStruct === 'linkedlist') {
    stage.innerHTML = `<span class="muted">HEAD →</span>` +
      linearItems.map((v) => `<div class="node-box">${v} | •</div><span class="arrow">→</span>`).join('') +
      `<span class="muted">null</span>`;
  } else if (activeStruct === 'stack') {
    stage.innerHTML = `<span class="muted">BOTTOM</span>` +
      linearItems.map((v, i) => `<div class="node-box">${v}${i === linearItems.length - 1 ? ' (TOP)' : ''}</div>`).join('');
  } else {
    stage.innerHTML = `<span class="muted">FRONT →</span>` +
      linearItems.map((v) => `<div class="node-box">${v}</div>`).join('') +
      `<span class="muted">← BACK</span>`;
  }
}

document.getElementById('structTabs').innerHTML = STRUCT_TABS
  .map((t) => `<button type="button" class="seg-btn" data-id="${t.id}">${t.label}</button>`)
  .join('');
document.getElementById('structTabs').querySelectorAll('.seg-btn').forEach((b) => {
  b.addEventListener('click', () => { activeStruct = b.dataset.id; renderStruct(); });
});
document.getElementById('btnStructAdd').addEventListener('click', () => {
  const v = Number(document.getElementById('structInput').value || 0);
  if (activeStruct === 'hashtable') { if (!hashVals.includes(v)) hashVals.push(v); }
  else linearItems.push(v);
  renderStruct();
});
document.getElementById('btnStructRem').addEventListener('click', () => {
  if (activeStruct === 'hashtable') hashVals.pop();
  else if (activeStruct === 'queue' || activeStruct === 'linkedlist') linearItems.shift();
  else linearItems.pop();
  renderStruct();
});
document.getElementById('btnStructReset').addEventListener('click', () => {
  linearItems = [12, 27, 35, 48];
  hashVals = [14, 22, 7, 19, 31];
  renderStruct();
});

// 2. Trees: BST (with 4 traversals), Min-Heap, Trie
let activeTree = 'bst';
let bstVals = [40, 20, 60, 10, 30, 50, 70];
let heapVals = [10, 20, 30, 40, 25, 50, 60];
let trieWords = ['data', 'database', 'day', 'docker', 'docs'];

function buildBst(vals) {
  let root = null;
  const insert = (node, k) => {
    if (!node) return { k, l: null, r: null };
    if (k < node.k) node.l = insert(node.l, k);
    else if (k > node.k) node.r = insert(node.r, k);
    return node;
  };
  vals.forEach((v) => { root = insert(root, v); });
  return root;
}

function heapPush(arr, v) {
  arr.push(v);
  let i = arr.length - 1;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (arr[i] < arr[p]) { [arr[i], arr[p]] = [arr[p], arr[i]]; i = p; }
    else break;
  }
}

function heapPop(arr) {
  if (!arr.length) return;
  const last = arr.pop();
  if (arr.length) {
    arr[0] = last;
    let i = 0;
    while (true) {
      let s = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < arr.length && arr[l] < arr[s]) s = l;
      if (r < arr.length && arr[r] < arr[s]) s = r;
      if (s === i) break;
      [arr[i], arr[s]] = [arr[s], arr[i]];
      i = s;
    }
  }
}

function renderTreeControls() {
  const wrap = document.getElementById('treeControls');
  if (activeTree === 'trie') {
    wrap.innerHTML = `
      <input id="triePrefix" type="text" value="da" placeholder="prefix..." aria-label="Trie prefix">
      <input id="trieWord" type="text" value="dag" placeholder="word..." aria-label="Word to add">
      <button id="btnTrieAdd" class="btn-primary" type="button">+ Add Word</button>
    `;
    document.getElementById('triePrefix').addEventListener('input', renderTree);
    document.getElementById('btnTrieAdd').addEventListener('click', () => {
      const w = document.getElementById('trieWord').value.trim().toLowerCase();
      if (w && !trieWords.includes(w)) trieWords.push(w);
      renderTree();
    });
  } else {
    wrap.innerHTML = `
      <input id="treeInput" type="number" value="25" aria-label="Tree key">
      <button id="btnTreeAdd" class="btn-primary" type="button">+ Insert</button>
      <button id="btnTreeAction" class="btn-outline" type="button">${activeTree === 'bst' ? 'Traversals' : 'Pop Min'}</button>
      <button id="btnTreeReset" class="btn-outline" type="button">↻ Reset</button>
    `;
    document.getElementById('btnTreeAdd').addEventListener('click', () => {
      const v = Number(document.getElementById('treeInput').value || 0);
      if (activeTree === 'bst') bstVals.push(v);
      else heapPush(heapVals, v);
      renderTree();
    });
    document.getElementById('btnTreeAction').addEventListener('click', () => {
      if (activeTree === 'heap') heapPop(heapVals);
      renderTree();
    });
    document.getElementById('btnTreeReset').addEventListener('click', () => {
      bstVals = [40, 20, 60, 10, 30, 50, 70];
      heapVals = [10, 20, 30, 40, 25, 50, 60];
      renderTree();
    });
  }
}

function renderTree() {
  document.getElementById('treeTabs').querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.id === activeTree);
  });

  if (activeTree === 'trie') {
    const pref = (document.getElementById('triePrefix')?.value || '').trim().toLowerCase();
    const matches = trieWords.filter((w) => w.startsWith(pref));
    document.getElementById('treeSvgWrap').innerHTML = `
      <div class="stage" style="min-height:170px;flex-direction:column;align-items:flex-start;">
        <div><strong>Stored Dictionary:</strong> ${trieWords.map((w) => `<span class="node-box" style="padding:4px 9px;margin:2px;display:inline-block">${w}</span>`).join('')}</div>
        <div style="margin-top:8px;"><strong>Prefix "${pref}" Matches:</strong> ${matches.length ? matches.join(', ') : '<span class="muted">none</span>'}</div>
      </div>
    `;
    document.getElementById('treeMeta').textContent = 'Trie searches prefixes in O(L) time where L = prefix length.';
    return;
  }

  const w = 460, h = 225;
  const edges = [], nodes = [];
  if (activeTree === 'bst') {
    const root = buildBst(bstVals);
    const walk = (n, x, y, dx) => {
      if (!n) return;
      if (n.l) { edges.push([x, y, x - dx, y + 54]); walk(n.l, x - dx, y + 54, dx * 0.54); }
      if (n.r) { edges.push([x, y, x + dx, y + 54]); walk(n.r, x + dx, y + 54, dx * 0.54); }
      nodes.push([x, y, n.k]);
    };
    walk(root, w / 2, 28, 105);

    const pre = [], ino = [], post = [], bfs = [];
    const tPre = (n) => { if (!n) return; pre.push(n.k); tPre(n.l); tPre(n.r); };
    const tIn = (n) => { if (!n) return; tIn(n.l); ino.push(n.k); tIn(n.r); };
    const tPost = (n) => { if (!n) return; tPost(n.l); tPost(n.r); post.push(n.k); };
    tPre(root); tIn(root); tPost(root);
    if (root) {
      const q = [root];
      while (q.length) { const n = q.shift(); bfs.push(n.k); if (n.l) q.push(n.l); if (n.r) q.push(n.r); }
    }
    document.getElementById('treeMeta').innerHTML =
      `<strong>Pre:</strong> [${pre.join(',')}] · <strong>In (Sorted):</strong> [${ino.join(',')}] · <strong>Post:</strong> [${post.join(',')}] · <strong>BFS:</strong> [${bfs.join(',')}]`;
  } else {
    const pos = [];
    for (let i = 0; i < heapVals.length; i++) {
      const level = Math.floor(Math.log2(i + 1));
      const idxInLevel = i - (2 ** level - 1);
      const cols = 2 ** level;
      const x = ((idxInLevel + 0.5) / cols) * (w - 40) + 20;
      const y = 28 + level * 54;
      pos.push([x, y]);
      if (i > 0) {
        const p = Math.floor((i - 1) / 2);
        edges.push([pos[p][0], pos[p][1], x, y]);
      }
      nodes.push([x, y, heapVals[i]]);
    }
    document.getElementById('treeMeta').textContent = `Heap Backing Array: [${heapVals.join(', ')}]`;
  }

  const edgeSvg = edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(148,163,184,0.45)" stroke-width="2" />`).join('');
  const nodeSvg = nodes.map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="16" fill="#182142" stroke="#38bdf8" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">${k}</text>`).join('');
  document.getElementById('treeSvgWrap').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${edgeSvg}${nodeSvg}</svg>`;
}

document.getElementById('treeTabs').innerHTML = `
  <button type="button" class="seg-btn active" data-id="bst">BST</button>
  <button type="button" class="seg-btn" data-id="heap">Min-Heap</button>
  <button type="button" class="seg-btn" data-id="trie">Trie</button>
`;
document.getElementById('treeTabs').querySelectorAll('.seg-btn').forEach((b) => {
  b.addEventListener('click', () => { activeTree = b.dataset.id; renderTreeControls(); renderTree(); });
});

// 3. All 6 Sorting Algorithms + Binary Search
let sortArr = [];
let sortTimer = null;

function shuffleSort() {
  if (sortTimer) { clearTimeout(sortTimer); sortTimer = null; }
  sortArr = Array.from({ length: 16 }, () => Math.floor(Math.random() * 85) + 15);
  document.getElementById('sortMetrics').textContent = 'Ready';
  drawBars(sortArr, [], []);
}

function drawBars(arr, active, rangeIdx) {
  const w = 440, h = 210, pad = 20;
  const bw = (w - pad * 2) / arr.length;
  const activeSet = new Set(active);
  const rangeSet = new Set(rangeIdx);
  const bars = arr.map((v, i) => {
    const bh = (v / 100) * (h - pad * 2);
    const fill = activeSet.has(i) ? '#f472b6' : rangeSet.has(i) ? '#34d399' : '#38bdf8';
    return `<rect x="${(pad + i * bw + 2).toFixed(1)}" y="${(h - pad - bh).toFixed(1)}" width="${Math.max(4, bw - 4).toFixed(1)}" height="${bh.toFixed(1)}" fill="${fill}" rx="3" />`;
  }).join('');
  document.getElementById('sortChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${bars}</svg>`;
}

function generateSortFrames(input, algo) {
  const a = [...input];
  const frames = [];
  let cmp = 0, swp = 0;
  const snap = (act) => frames.push({ arr: [...a], act, cmp, swp });

  if (algo === 'bubble') {
    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        cmp++;
        if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swp++; }
        snap([j, j + 1]);
      }
    }
  } else if (algo === 'selection') {
    for (let i = 0; i < a.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < a.length; j++) {
        cmp++;
        if (a[j] < a[minIdx]) minIdx = j;
      }
      if (minIdx !== i) { [a[i], a[minIdx]] = [a[minIdx], a[i]]; swp++; }
      snap([i, minIdx]);
    }
  } else if (algo === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let cur = a[i], j = i - 1;
      while (j >= 0 && a[j] > cur) {
        cmp++; a[j + 1] = a[j]; swp++; snap([j, j + 1]); j--;
      }
      a[j + 1] = cur; snap([j + 1]);
    }
  } else if (algo === 'heapsort') {
    const sift = (size, idx) => {
      while (true) {
        let big = idx, l = 2 * idx + 1, r = 2 * idx + 2;
        if (l < size) { cmp++; if (a[l] > a[big]) big = l; }
        if (r < size) { cmp++; if (a[r] > a[big]) big = r; }
        if (big === idx) break;
        [a[idx], a[big]] = [a[big], a[idx]]; swp++; snap([idx, big]); idx = big;
      }
    };
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) sift(a.length, i);
    for (let end = a.length - 1; end > 0; end--) {
      [a[0], a[end]] = [a[end], a[0]]; swp++; snap([0, end]); sift(end, 0);
    }
  } else if (algo === 'mergesort') {
    const ms = (l, r) => {
      if (r - l <= 1) return;
      const m = Math.floor((l + r) / 2);
      ms(l, m); ms(m, r);
      const L = a.slice(l, m), R = a.slice(m, r);
      let i = 0, j = 0, k = l;
      while (i < L.length && j < R.length) {
        cmp++; swp++;
        a[k++] = L[i] <= R[j] ? L[i++] : R[j++];
        snap([k - 1]);
      }
      while (i < L.length) { a[k++] = L[i++]; snap([k - 1]); }
      while (j < R.length) { a[k++] = R[j++]; snap([k - 1]); }
    };
    ms(0, a.length);
  } else {
    const qs = (l, r) => {
      if (l >= r) return;
      const piv = a[r];
      let i = l;
      for (let j = l; j < r; j++) {
        cmp++;
        if (a[j] <= piv) { [a[i], a[j]] = [a[j], a[i]]; swp++; snap([i, j]); i++; }
      }
      [a[i], a[r]] = [a[r], a[i]]; swp++; snap([i, r]);
      qs(l, i - 1); qs(i + 1, r);
    };
    qs(0, a.length - 1);
  }
  snap([]);
  return frames;
}

document.getElementById('btnSortShuffle').addEventListener('click', shuffleSort);
document.getElementById('btnSortRun').addEventListener('click', () => {
  if (sortTimer) clearTimeout(sortTimer);
  const frames = generateSortFrames(sortArr, document.getElementById('sortAlgo').value);
  let idx = 0;
  const tick = () => {
    const f = frames[idx++];
    drawBars(f.arr, f.act, []);
    document.getElementById('sortMetrics').textContent = `Comparisons: ${f.cmp} · Writes/Swaps: ${f.swp}`;
    if (idx < frames.length) sortTimer = setTimeout(tick, 45);
    else sortArr = f.arr;
  };
  tick();
});
document.getElementById('btnBinSearch').addEventListener('click', () => {
  if (sortTimer) clearTimeout(sortTimer);
  sortArr.sort((x, y) => x - y);
  const target = sortArr[11];
  const steps = [];
  let lo = 0, hi = sortArr.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    steps.push({ lo, mid, hi });
    if (sortArr[mid] === target) break;
    if (sortArr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  let sIdx = 0;
  const tick = () => {
    const st = steps[sIdx++];
    const range = Array.from({ length: st.hi - st.lo + 1 }, (_, k) => st.lo + k);
    drawBars(sortArr, [st.mid], range);
    document.getElementById('sortMetrics').textContent = `Binary Search target=${target} · step ${sIdx}/${steps.length} [lo=${st.lo}, mid=${st.mid}, hi=${st.hi}]`;
    if (sIdx < steps.length) sortTimer = setTimeout(tick, 550);
  };
  tick();
});

// 4. Weighted Graph Traversal + Kruskal MST
const GRAPH_NODES = {
  A: { x: 60, y: 115 },
  B: { x: 170, y: 45 },
  C: { x: 170, y: 185 },
  D: { x: 295, y: 65 },
  E: { x: 295, y: 165 },
  F: { x: 400, y: 115 },
};
const GRAPH_EDGES = [
  ['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5],
  ['C', 'E', 8], ['D', 'E', 2], ['D', 'F', 3], ['E', 'F', 1],
];

function drawGraph(visitedOrder, stepCount, distances, mstEdgeSet) {
  const visited = new Set(visitedOrder.slice(0, stepCount));
  const cur = stepCount > 0 ? visitedOrder[stepCount - 1] : null;
  const w = 460, h = 230;
  const edgeSvg = GRAPH_EDGES.map(([u, v, wt]) => {
    const p1 = GRAPH_NODES[u], p2 = GRAPH_NODES[v];
    const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    const isMst = mstEdgeSet && (mstEdgeSet.has(`${u}-${v}`) || mstEdgeSet.has(`${v}-${u}`));
    return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${isMst ? '#34d399' : 'rgba(148,163,184,0.45)'}" stroke-width="${isMst ? 4 : 2}" />
            <text x="${mx}" y="${my - 4}" text-anchor="middle" fill="#94a3b8" font-size="11">${wt}</text>`;
  }).join('');

  const nodeSvg = Object.entries(GRAPH_NODES).map(([id, p]) => {
    const fill = id === cur ? '#fbbf24' : visited.has(id) ? '#34d399' : '#182142';
    const txtColor = id === cur || visited.has(id) ? '#0b1020' : '#e2e8f0';
    const dTxt = distances && distances[id] !== undefined ? `(${distances[id]})` : '';
    return `<circle cx="${p.x}" cy="${p.y}" r="18" fill="${fill}" stroke="#38bdf8" stroke-width="2" />
            <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="${txtColor}" font-size="12" font-weight="800">${id}${dTxt}</text>`;
  }).join('');

  document.getElementById('graphSvgWrap').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${edgeSvg}${nodeSvg}</svg>`;
}

let graphTimer = null;
document.getElementById('btnGraphRun').addEventListener('click', () => {
  if (graphTimer) clearTimeout(graphTimer);
  const adj = Object.fromEntries(Object.keys(GRAPH_NODES).map((k) => [k, []]));
  GRAPH_EDGES.forEach(([u, v, wt]) => { adj[u].push([v, wt]); adj[v].push([u, wt]); });

  const algo = document.getElementById('graphAlgo').value;
  if (algo === 'kruskal') {
    const par = Object.fromEntries(Object.keys(GRAPH_NODES).map((k) => [k, k]));
    const find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
    const mstSet = new Set();
    let total = 0;
    [...GRAPH_EDGES].sort((a, b) => a[2] - b[2]).forEach(([u, v, wt]) => {
      const ru = find(u), rv = find(v);
      if (ru !== rv) { par[ru] = rv; mstSet.add(`${u}-${v}`); total += wt; }
    });
    drawGraph(Object.keys(GRAPH_NODES), 6, null, mstSet);
    document.getElementById('graphMeta').textContent = `Kruskal MST edges: ${[...mstSet].join(', ')} · Total Weight = ${total}`;
    return;
  }

  let order = [];
  let distances = null;
  if (algo === 'bfs') {
    const q = ['A'], seen = new Set(['A']);
    while (q.length) {
      const u = q.shift(); order.push(u);
      adj[u].forEach(([v]) => { if (!seen.has(v)) { seen.add(v); q.push(v); } });
    }
  } else if (algo === 'dfs') {
    const st = ['A'], seen = new Set();
    while (st.length) {
      const u = st.pop();
      if (seen.has(u)) continue;
      seen.add(u); order.push(u);
      [...adj[u]].reverse().forEach(([v]) => { if (!seen.has(v)) st.push(v); });
    }
  } else {
    distances = Object.fromEntries(Object.keys(GRAPH_NODES).map((k) => [k, Infinity]));
    distances.A = 0;
    const pq = [[0, 'A']];
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [d, u] = pq.shift();
      if (d > distances[u]) continue;
      order.push(u);
      adj[u].forEach(([v, wt]) => {
        if (d + wt < distances[v]) { distances[v] = d + wt; pq.push([distances[v], v]); }
      });
    }
  }

  let step = 0;
  const tick = () => {
    step++;
    drawGraph(order, step, distances, null);
    document.getElementById('graphMeta').textContent = `Visit order: ${order.slice(0, step).join(' → ')}`;
    if (step < order.length) graphTimer = setTimeout(tick, 450);
  };
  tick();
});

// 5. Problem-Solving Patterns (Sliding Window) + Big-O Curve
const WIN_ARR = [2, 1, 5, 1, 3, 2];
let winStart = 0;
function renderPattern() {
  const k = 3;
  const sum = WIN_ARR.slice(winStart, winStart + k).reduce((a, b) => a + b, 0);
  document.getElementById('patternBox').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      <span><strong>Sliding Window (k = 3):</strong> current sum = <strong>${sum}</strong> (max = 9)</span>
      <button id="btnWinNext" type="button" class="seg-btn">Slide →</button>
    </div>
    <div class="win-row">${WIN_ARR.map((v, i) => `<span class="win-cell ${i >= winStart && i < winStart + k ? 'in' : ''}">${v}</span>`).join('')}</div>
  `;
  document.getElementById('btnWinNext').addEventListener('click', () => {
    winStart = (winStart + 1) % (WIN_ARR.length - k + 1);
    renderPattern();
  });
}

function renderBigO() {
  const w = 440, h = 165, pad = 28;
  const ns = Array.from({ length: 20 }, (_, i) => i + 1);
  const maxY = 120;
  const sx = (n) => pad + ((n - 1) / 19) * (w - pad * 2);
  const sy = (val) => h - pad - Math.min(1, val / maxY) * (h - pad * 2);
  const curves = [
    { name: 'O(1)', color: '#34d399', fn: () => 4 },
    { name: 'O(log n)', color: '#38bdf8', fn: (n) => Math.log2(n) * 6 },
    { name: 'O(n)', color: '#fbbf24', fn: (n) => n * 3 },
    { name: 'O(n log n)', color: '#a78bfa', fn: (n) => n * Math.log2(n) * 1.4 },
    { name: 'O(n²)', color: '#f472b6', fn: (n) => n * n * 0.6 },
  ];
  const paths = curves.map((c) => {
    const d = ns.map((n, i) => `${i === 0 ? 'M' : 'L'}${sx(n).toFixed(1)},${sy(c.fn(n)).toFixed(1)}`).join(' ');
    return `<path d="${d}" fill="none" stroke="${c.color}" stroke-width="2.4" />`;
  }).join('');
  const legend = curves.map((c) => `<span style="color:${c.color};font-weight:700">${c.name}</span>`).join(' · ');
  document.getElementById('bigOChart').innerHTML = `
    <svg viewBox="0 0 ${w} ${h}">
      <rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="rgba(148,163,184,0.22)" />
      ${paths}
    </svg>
    <div class="meta-bar">${legend}</div>
  `;
}

renderStruct();
renderTreeControls();
renderTree();
shuffleSort();
drawGraph([], 0, null, null);
renderPattern();
renderBigO();
