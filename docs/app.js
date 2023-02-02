const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', cur);
    try { localStorage.setItem('theme', cur); } catch (e) {}
  });
}

// 0. 10 Data Structures Used in Daily Life (Clickable Jump Cards)
const DAILY_DS = [
  { name: 'List (Linked List)', pic: '[a|•] → [b|•] → null', use: 'Twitter feeds, playlists, O(1) splice', sec: 'sec-linear', tab: 'linkedlist' },
  { name: 'Array', pic: '[0 | 1 | 2 | 3]', use: 'Math operations, large indexed datasets', sec: 'sec-linear', tab: 'array' },
  { name: 'Stack (LIFO)', pic: 'top [c, b, a]', use: 'Undo/Redo in word editors, call stack', sec: 'sec-linear', tab: 'stack' },
  { name: 'Queue (FIFO)', pic: 'in → [a, b, c] → out', use: 'Printer jobs, game actions, BFS queue', sec: 'sec-linear', tab: 'queue' },
  { name: 'Heap', pic: 'parent ≤ children', use: 'Task scheduling, Dijkstra, streaming median', sec: 'sec-trees', treeTab: 'heap' },
  { name: 'Tree (BST / AVL / B-Tree)', pic: 'left < node < right', use: 'HTML DOM, AI decisions, DB indexes', sec: 'sec-trees', treeTab: 'avl' },
  { name: 'Suffix Tree / Array', pic: 'ana @ [5, 3, 1]', use: 'Search string in document (Ctrl+F)', sec: 'sec-linear', tab: 'suffix' },
  { name: 'Graph', pic: 'V nodes + E edges', use: 'Friendship tracking, GPS pathfinding', sec: 'sec-graph' },
  { name: 'R-tree (Spatial)', pic: 'MBR boxes around pts', use: 'Nearest neighbour maps & geo lookup', sec: 'sec-trees', treeTab: 'rtree' },
  { name: 'Hash Table', pic: 'h(k)%M → bucket chain', use: 'Caching systems, dictionaries O(1)', sec: 'sec-linear', tab: 'hashtable' },
];

document.getElementById('dailyCards').innerHTML = DAILY_DS.map((d, i) => `
  <button type="button" class="daily-card" data-idx="${i}">
    <strong>${i + 1}. ${d.name}</strong>
    <code>${d.pic}</code>
    <span>${d.use}</span>
  </button>
`).join('');

// --- 1. Linear, Hash, Skip List & Suffix Search ---
let activeStruct = 'linkedlist';
let linearItems = [12, 27, 35, 48];
let hashVals = [14, 22, 7, 19, 31];
let skipVals = [5, 12, 21, 34, 48, 63];
let suffixDoc = 'datastructuresandalgorithms';
let suffixPat = 'data';

const STRUCT_TABS = [
  { id: 'array', label: 'Array', desc: 'Contiguous memory slots [0..n-1]: O(1) random read, O(n) middle insert.' },
  { id: 'linkedlist', label: 'Linked List', desc: 'Nodes chain via next pointers: O(1) head splice, O(n) scan (used in feeds).' },
  { id: 'stack', label: 'Stack', desc: 'Last-In, First-Out (LIFO): Undo/Redo pushes and pops from the top in O(1).' },
  { id: 'queue', label: 'Queue', desc: 'First-In, First-Out (FIFO): Printer jobs enqueue at tail, dequeue from front.' },
  { id: 'hashtable', label: 'Hash Table', desc: 'Maps key → bucket (key % 7) with separate chaining for collisions.' },
  { id: 'skiplist', label: 'Skip List', desc: 'Multi-level sorted express lanes giving expected O(log n) search without rebalancing.' },
  { id: 'suffix', label: 'Suffix Array', desc: 'Sorts every suffix of a document so Ctrl+F pattern lookup runs in O(m log n).' },
];

function renderStructControls() {
  const wrap = document.getElementById('structControls');
  if (activeStruct === 'suffix') {
    wrap.innerHTML = `
      <input id="sfxDoc" type="text" value="${suffixDoc}" style="min-width:210px;" aria-label="Document text">
      <input id="sfxPat" type="text" value="${suffixPat}" placeholder="search..." aria-label="Search pattern">
    `;
    document.getElementById('sfxDoc').addEventListener('input', (e) => {
      suffixDoc = e.target.value || 'banana';
      renderStruct();
    });
    document.getElementById('sfxPat').addEventListener('input', (e) => {
      suffixPat = e.target.value;
      renderStruct();
    });
    return;
  }

  const showRem = activeStruct !== 'skiplist';
  wrap.innerHTML = `
    <input id="structInput" type="number" value="42" aria-label="Value to insert">
    <button id="btnStructAdd" class="btn-primary" type="button">+ Insert / Push</button>
    ${showRem ? '<button id="btnStructRem" class="btn-outline" type="button">− Pop / Dequeue</button>' : ''}
    <button id="btnStructReset" class="btn-outline" type="button">↻ Reset</button>
  `;
  document.getElementById('btnStructAdd').addEventListener('click', () => {
    const v = Number(document.getElementById('structInput').value || 0);
    if (activeStruct === 'hashtable') { if (!hashVals.includes(v)) hashVals.push(v); }
    else if (activeStruct === 'skiplist') { if (!skipVals.includes(v)) { skipVals.push(v); skipVals.sort((a, b) => a - b); } }
    else linearItems.push(v);
    renderStruct();
  });
  if (showRem) {
    document.getElementById('btnStructRem').addEventListener('click', () => {
      if (activeStruct === 'hashtable') hashVals.pop();
      else if (activeStruct === 'queue' || activeStruct === 'linkedlist') linearItems.shift();
      else linearItems.pop();
      renderStruct();
    });
  }
  document.getElementById('btnStructReset').addEventListener('click', () => {
    linearItems = [12, 27, 35, 48];
    hashVals = [14, 22, 7, 19, 31];
    skipVals = [5, 12, 21, 34, 48, 63];
    renderStruct();
  });
}

function renderStruct() {
  const tab = STRUCT_TABS.find((t) => t.id === activeStruct);
  document.getElementById('structExplain').textContent = tab.desc;
  document.getElementById('structTabs').querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.id === activeStruct);
  });

  const stage = document.getElementById('structStage');
  if (activeStruct === 'suffix') {
    const doc = suffixDoc;
    const pat = suffixPat;
    const sa = Array.from({ length: doc.length }, (_, i) => i).sort((a, b) => doc.slice(a).localeCompare(doc.slice(b)));
    const matches = pat
      ? sa.filter((idx) => doc.slice(idx).startsWith(pat)).sort((a, b) => a - b)
      : [];
    const preview = sa.slice(0, 8).map((idx) => {
      const hit = pat && doc.slice(idx).startsWith(pat);
      return `<div class="node-box ${hit ? 'hl' : ''}" style="font-size:12px;">[${idx}] "${doc.slice(idx, idx + 12)}${doc.length - idx > 12 ? '…' : ''}"</div>`;
    }).join('');
    stage.innerHTML = `
      <div style="width:100%;">
        <div style="margin-bottom:8px;"><strong>Matches for "${pat || '∅'}":</strong> ${matches.length ? matches.map((i) => `index ${i}`).join(', ') : '<span class="muted">none</span>'}</div>
        <div class="inline-controls" style="margin:0;">${preview}</div>
      </div>
    `;
    return;
  }

  if (activeStruct === 'skiplist') {
    const lane2 = skipVals.filter((_, i) => i % 4 === 0);
    const lane1 = skipVals.filter((_, i) => i % 2 === 0);
    const rowHtml = (label, arr) => `
      <div class="skip-lane">
        <span class="skip-tag">${label}</span>
        <span>HEAD →</span>
        ${arr.map((v) => `<span class="node-box" style="padding:4px 9px;">${v}</span><span class="arrow">→</span>`).join('')}
        <span class="muted">null</span>
      </div>
    `;
    stage.innerHTML = `<div class="skip-lanes">${rowHtml('Level 2', lane2)}${rowHtml('Level 1', lane1)}${rowHtml('Level 0', skipVals)}</div>`;
    return;
  }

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
  b.addEventListener('click', () => { activeStruct = b.dataset.id; renderStructControls(); renderStruct(); });
});

// --- 2. Trees, Range Indexing, Union-Find & Spatial R-Tree ---
let activeTree = 'bst';
let bstVals = [40, 20, 60, 10, 30, 50, 70];
let avlVals = [10, 20, 30, 40, 50, 25];
let heapVals = [10, 20, 30, 40, 25, 50, 60];
let trieWords = ['data', 'database', 'day', 'docker', 'docs'];
let segVals = [2, 4, 5, 7, 9, 3, 8, 6];
let segL = 1, segR = 5;
let dsuPar = { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' };
let rQuery = { x: 4.5, y: 5.0 };

const RTREE_BOXES = [
  { name: 'Cafe', x1: 1.0, y1: 1.5, x2: 2.4, y2: 2.9 },
  { name: 'Bakery', x1: 2.2, y1: 3.4, x2: 3.5, y2: 4.5 },
  { name: 'Library', x1: 4.2, y1: 4.6, x2: 5.8, y2: 6.0 },
  { name: 'Gym', x1: 3.8, y1: 7.0, x2: 5.2, y2: 8.4 },
  { name: 'Park', x1: 7.2, y1: 1.8, x2: 9.0, y2: 3.6 },
  { name: 'Station', x1: 7.0, y1: 6.5, x2: 8.8, y2: 8.0 },
];

const TREE_TABS = [
  { id: 'bst', label: 'BST' },
  { id: 'avl', label: 'AVL Tree' },
  { id: 'heap', label: 'Min-Heap' },
  { id: 'trie', label: 'Trie' },
  { id: 'btree', label: '2-3 B-Tree' },
  { id: 'segment', label: 'Segment / BIT' },
  { id: 'dsu', label: 'Union-Find' },
  { id: 'rtree', label: 'Spatial R-Tree' },
];

document.getElementById('treeTabs').innerHTML = TREE_TABS
  .map((t) => `<button type="button" class="seg-btn ${t.id === activeTree ? 'active' : ''}" data-id="${t.id}">${t.label}</button>`)
  .join('');
document.getElementById('treeTabs').querySelectorAll('.seg-btn').forEach((b) => {
  b.addEventListener('click', () => { activeTree = b.dataset.id; renderTreeControls(); renderTree(); });
});

function buildBst(vals) {
  let root = null;
  const insert = (n, k) => {
    if (!n) return { k, l: null, r: null, h: 1 };
    if (k < n.k) n.l = insert(n.l, k);
    else if (k > n.k) n.r = insert(n.r, k);
    return n;
  };
  vals.forEach((v) => { root = insert(root, v); });
  return root;
}

function buildAvl(vals) {
  const h = (n) => (n ? n.h : 0);
  const upd = (n) => { n.h = 1 + Math.max(h(n.l), h(n.r)); };
  const rotR = (y) => { const x = y.l; y.l = x.r; x.r = y; upd(y); upd(x); return x; };
  const rotL = (x) => { const y = x.r; x.r = y.l; y.l = x; upd(x); upd(y); return y; };
  const ins = (n, k) => {
    if (!n) return { k, l: null, r: null, h: 1 };
    if (k < n.k) n.l = ins(n.l, k);
    else if (k > n.k) n.r = ins(n.r, k);
    else return n;
    upd(n);
    const bf = h(n.l) - h(n.r);
    if (bf > 1 && k < n.l.k) return rotR(n);
    if (bf < -1 && k > n.r.k) return rotL(n);
    if (bf > 1 && k > n.l.k) { n.l = rotL(n.l); return rotR(n); }
    if (bf < -1 && k < n.r.k) { n.r = rotR(n.r); return rotL(n); }
    return n;
  };
  let root = null;
  vals.forEach((v) => { root = ins(root, v); });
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
  } else if (activeTree === 'segment') {
    wrap.innerHTML = `
      <span>Query Range [L, R]:</span>
      <input id="segL" type="number" min="0" max="7" value="${segL}" aria-label="Segment Left">
      <input id="segR" type="number" min="0" max="7" value="${segR}" aria-label="Segment Right">
      <button id="btnSegUpd" class="btn-outline" type="button">+3 at idx ${segL}</button>
    `;
    document.getElementById('segL').addEventListener('input', (e) => { segL = Math.max(0, Math.min(7, Number(e.target.value))); renderTree(); });
    document.getElementById('segR').addEventListener('input', (e) => { segR = Math.max(segL, Math.min(7, Number(e.target.value))); renderTree(); });
    document.getElementById('btnSegUpd').addEventListener('click', () => { segVals[segL] += 3; renderTree(); });
  } else if (activeTree === 'dsu') {
    const keys = Object.keys(dsuPar);
    wrap.innerHTML = `
      <select id="dsuU">${keys.map((k) => `<option>${k}</option>`).join('')}</select>
      <select id="dsuV">${keys.map((k, i) => `<option ${i === 1 ? 'selected' : ''}>${k}</option>`).join('')}</select>
      <button id="btnDsuUnion" class="btn-primary" type="button">Union(u, v)</button>
      <button id="btnDsuReset" class="btn-outline" type="button">↻ Reset</button>
    `;
    document.getElementById('btnDsuUnion').addEventListener('click', () => {
      const find = (x) => (dsuPar[x] === x ? x : (dsuPar[x] = find(dsuPar[x])));
      const u = find(document.getElementById('dsuU').value);
      const v = find(document.getElementById('dsuV').value);
      if (u !== v) dsuPar[v] = u;
      renderTree();
    });
    document.getElementById('btnDsuReset').addEventListener('click', () => {
      dsuPar = { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' };
      renderTree();
    });
  } else if (activeTree === 'rtree') {
    wrap.innerHTML = `
      <span>Query Point X: <strong id="rqxV">${rQuery.x.toFixed(1)}</strong></span>
      <input id="rqx" type="range" min="0.5" max="9.5" step="0.5" value="${rQuery.x}">
      <span>Y: <strong id="rqyV">${rQuery.y.toFixed(1)}</strong></span>
      <input id="rqy" type="range" min="0.5" max="9.5" step="0.5" value="${rQuery.y}">
    `;
    document.getElementById('rqx').addEventListener('input', (e) => { rQuery.x = Number(e.target.value); renderTree(); });
    document.getElementById('rqy').addEventListener('input', (e) => { rQuery.y = Number(e.target.value); renderTree(); });
  } else if (activeTree === 'btree') {
    wrap.innerHTML = `<span class="muted">Balanced 2-3 B-Tree blocks built from keys: [5, 6, 7, 10, 12, 17, 20, 30] — every leaf sits at the exact same disk depth.</span>`;
  } else {
    wrap.innerHTML = `
      <input id="treeInput" type="number" value="25" aria-label="Tree key">
      <button id="btnTreeAdd" class="btn-primary" type="button">+ Insert</button>
      <button id="btnTreeAction" class="btn-outline" type="button">${activeTree === 'heap' ? 'Pop Min' : 'Re-render'}</button>
      <button id="btnTreeReset" class="btn-outline" type="button">↻ Reset</button>
    `;
    document.getElementById('btnTreeAdd').addEventListener('click', () => {
      const v = Number(document.getElementById('treeInput').value || 0);
      if (activeTree === 'bst') bstVals.push(v);
      else if (activeTree === 'avl') avlVals.push(v);
      else heapPush(heapVals, v);
      renderTree();
    });
    document.getElementById('btnTreeAction').addEventListener('click', () => {
      if (activeTree === 'heap') heapPop(heapVals);
      renderTree();
    });
    document.getElementById('btnTreeReset').addEventListener('click', () => {
      bstVals = [40, 20, 60, 10, 30, 50, 70];
      avlVals = [10, 20, 30, 40, 50, 25];
      heapVals = [10, 20, 30, 40, 25, 50, 60];
      renderTree();
    });
  }
}

function renderTree() {
  document.getElementById('treeTabs').querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.id === activeTree);
  });
  const wrap = document.getElementById('treeSvgWrap');
  const meta = document.getElementById('treeMeta');

  if (activeTree === 'trie') {
    const pref = (document.getElementById('triePrefix')?.value || '').trim().toLowerCase();
    const matches = trieWords.filter((w) => w.startsWith(pref));
    wrap.innerHTML = `
      <div class="stage" style="min-height:160px;flex-direction:column;align-items:flex-start;">
        <div><strong>Dictionary:</strong> ${trieWords.map((w) => `<span class="node-box" style="padding:4px 9px;margin:2px;display:inline-block">${w}</span>`).join('')}</div>
        <div style="margin-top:8px;"><strong>Prefix "${pref}" Matches:</strong> ${matches.length ? matches.join(', ') : '<span class="muted">none</span>'}</div>
      </div>`;
    meta.textContent = 'Trie lookup takes O(L) steps where L = prefix length (independent of dictionary size).';
    return;
  }

  if (activeTree === 'btree') {
    wrap.innerHTML = `
      <svg viewBox="0 0 760 200">
        <line x1="380" y1="45" x2="220" y2="105" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <line x1="380" y1="45" x2="540" y2="105" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <line x1="220" y1="125" x2="110" y2="170" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <line x1="220" y1="125" x2="290" y2="170" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <line x1="540" y1="125" x2="470" y2="170" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <line x1="540" y1="125" x2="650" y2="170" stroke="rgba(148,163,184,0.5)" stroke-width="2"/>
        <rect x="345" y="18" width="70" height="28" rx="6" fill="#182142" stroke="#fbbf24" stroke-width="2"/><text x="380" y="37" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">12</text>
        <rect x="175" y="96" width="90" height="28" rx="6" fill="#182142" stroke="#38bdf8" stroke-width="2"/><text x="220" y="115" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">6 | 10</text>
        <rect x="495" y="96" width="90" height="28" rx="6" fill="#182142" stroke="#38bdf8" stroke-width="2"/><text x="540" y="115" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">20</text>
        <rect x="65" y="160" width="90" height="28" rx="6" fill="#182142" stroke="#34d399" stroke-width="2"/><text x="110" y="179" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">5</text>
        <rect x="245" y="160" width="90" height="28" rx="6" fill="#182142" stroke="#34d399" stroke-width="2"/><text x="290" y="179" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">7</text>
        <rect x="425" y="160" width="90" height="28" rx="6" fill="#182142" stroke="#34d399" stroke-width="2"/><text x="470" y="179" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">17</text>
        <rect x="605" y="160" width="90" height="28" rx="6" fill="#182142" stroke="#34d399" stroke-width="2"/><text x="650" y="179" text-anchor="middle" fill="#e2e8f0" font-size="13" font-weight="700">30</text>
      </svg>`;
    meta.textContent = '2-3 / B+ Trees pack multiple sorted keys per node to minimize disk & cache reads in databases / ISAM.';
    return;
  }

  if (activeTree === 'segment') {
    const rSum = segVals.slice(segL, segR + 1).reduce((a, b) => a + b, 0);
    const pSum = segVals.slice(0, segR + 1).reduce((a, b) => a + b, 0);
    wrap.innerHTML = `<div class="stage" style="min-height:110px;">${segVals.map((v, i) => `<div class="node-box ${i >= segL && i <= segR ? 'hl' : ''}">[${i}] = ${v}</div>`).join('')}</div>`;
    meta.innerHTML = `<strong>Segment Tree Range Sum [${segL}..${segR}]:</strong> ${rSum} · <strong>Fenwick (BIT) Prefix Sum [0..${segR}]:</strong> ${pSum} (both run in O(log n))`;
    return;
  }

  if (activeTree === 'dsu') {
    const find = (x) => (dsuPar[x] === x ? x : find(dsuPar[x]));
    const roots = new Set(Object.keys(dsuPar).map(find));
    wrap.innerHTML = `<div class="stage" style="min-height:110px;">${Object.keys(dsuPar).map((k) => `<div class="node-box">${k} → root <b>${find(k)}</b></div>`).join('')}</div>`;
    meta.innerHTML = `<strong>Connected Components:</strong> ${roots.size} (${[...roots].join(', ')}) · Used inside Kruskal's MST in O(α(n)) amortized time.`;
    return;
  }

  if (activeTree === 'rtree') {
    document.getElementById('rqxV').textContent = rQuery.x.toFixed(1);
    document.getElementById('rqyV').textContent = rQuery.y.toFixed(1);
    const boxDist = (b) => Math.hypot(Math.max(b.x1 - rQuery.x, 0, rQuery.x - b.x2), Math.max(b.y1 - rQuery.y, 0, rQuery.y - b.y2));
    let best = RTREE_BOXES[0], bestD = boxDist(RTREE_BOXES[0]);
    RTREE_BOXES.forEach((b) => { const d = boxDist(b); if (d < bestD) { bestD = d; best = b; } });

    const w = 760, h = 230, pad = 25;
    const sx = (x) => pad + (x / 10) * (w - pad * 2);
    const sy = (y) => h - pad - (y / 10) * (h - pad * 2);
    const mbr1 = { x1: 0.8, y1: 1.2, x2: 6.0, y2: 8.6 };
    const mbr2 = { x1: 6.8, y1: 1.5, x2: 9.2, y2: 8.3 };
    const drawMbr = (m, lbl) => `<rect x="${sx(m.x1)}" y="${sy(m.y2)}" width="${sx(m.x2) - sx(m.x1)}" height="${sy(m.y1) - sy(m.y2)}" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.5)" stroke-dasharray="5 3" /><text x="${sx(m.x1) + 4}" y="${sy(m.y2) + 12}" fill="#94a3b8" font-size="10">${lbl}</text>`;
    const boxesSvg = RTREE_BOXES.map((b) => {
      const hit = b.name === best.name;
      const rx = sx(b.x1), ry = sy(b.y2), rw = sx(b.x2) - rx, rh = sy(b.y1) - ry;
      return `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="4" fill="${hit ? 'rgba(52,211,153,0.38)' : 'rgba(148,163,184,0.22)'}" stroke="${hit ? '#34d399' : '#94a3b8'}" stroke-width="${hit ? 2.5 : 1.5}" /><text x="${rx + rw / 2}" y="${ry + rh / 2 + 4}" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">${b.name}</text>`;
    }).join('');
    wrap.innerHTML = `<svg viewBox="0 0 ${w} ${h}">${drawMbr(mbr1, 'MBR West')}${drawMbr(mbr2, 'MBR East')}${boxesSvg}<circle cx="${sx(rQuery.x)}" cy="${sy(rQuery.y)}" r="7" fill="#f472b6" stroke="#fff" stroke-width="2" /></svg>`;
    meta.innerHTML = `<strong>Nearest Neighbour:</strong> ${best.name} (distance = ${bestD.toFixed(2)}) — R-Tree prunes whole MBRs farther than current best!`;
    return;
  }

  // Binary Tree SVG (BST, AVL, Heap)
  const w = 760, h = 230;
  const edges = [], nodes = [];
  if (activeTree === 'bst' || activeTree === 'avl') {
    const root = activeTree === 'avl' ? buildAvl(avlVals) : buildBst(bstVals);
    const walk = (n, x, y, dx) => {
      if (!n) return;
      if (n.l) { edges.push([x, y, x - dx, y + 52]); walk(n.l, x - dx, y + 52, dx * 0.54); }
      if (n.r) { edges.push([x, y, x + dx, y + 52]); walk(n.r, x + dx, y + 52, dx * 0.54); }
      nodes.push([x, y, n.k]);
    };
    walk(root, w / 2, 28, 165);

    const pre = [], ino = [], post = [], bfs = [];
    const tPre = (n) => { if (!n) return; pre.push(n.k); tPre(n.l); tPre(n.r); };
    const tIn = (n) => { if (!n) return; tIn(n.l); ino.push(n.k); tIn(n.r); };
    const tPost = (n) => { if (!n) return; tPost(n.l); tPost(n.r); post.push(n.k); };
    tPre(root); tIn(root); tPost(root);
    if (root) {
      const q = [root];
      while (q.length) { const n = q.shift(); bfs.push(n.k); if (n.l) q.push(n.l); if (n.r) q.push(n.r); }
    }
    meta.innerHTML = `${activeTree === 'avl' ? '<strong>AVL Height:</strong> ' + (root ? root.h : 0) + ' (auto-rotated!) · ' : ''}<strong>Pre:</strong> [${pre.join(',')}] · <strong>In (Sorted):</strong> [${ino.join(',')}] · <strong>Post:</strong> [${post.join(',')}] · <strong>BFS:</strong> [${bfs.join(',')}]`;
  } else {
    const pos = [];
    for (let i = 0; i < heapVals.length; i++) {
      const level = Math.floor(Math.log2(i + 1));
      const idxInLevel = i - (2 ** level - 1);
      const cols = 2 ** level;
      const x = ((idxInLevel + 0.5) / cols) * (w - 80) + 40;
      const y = 30 + level * 54;
      pos.push([x, y]);
      if (i > 0) { const p = Math.floor((i - 1) / 2); edges.push([pos[p][0], pos[p][1], x, y]); }
      nodes.push([x, y, heapVals[i]]);
    }
    meta.textContent = `Min-Heap Array: [${heapVals.join(', ')}] (parent at (i-1)/2 ≤ children)`;
  }

  const edgeSvg = edges.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(148,163,184,0.45)" stroke-width="2" />`).join('');
  const nodeSvg = nodes.map(([x, y, k]) => `<circle cx="${x}" cy="${y}" r="16" fill="#182142" stroke="#38bdf8" stroke-width="2"/><text x="${x}" y="${y + 4}" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700">${k}</text>`).join('');
  wrap.innerHTML = `<svg viewBox="0 0 ${w} ${h}">${edgeSvg}${nodeSvg}</svg>`;
}

// --- 3. 7 Sorts + Binary Search + Quickselect ---
let sortArr = [];
let sortTimer = null;

function shuffleSort() {
  if (sortTimer) { clearTimeout(sortTimer); sortTimer = null; }
  const isCyclic = document.getElementById('sortAlgo').value === 'cyclic';
  if (isCyclic) {
    sortArr = Array.from({ length: 14 }, (_, i) => i + 1).sort(() => Math.random() - 0.5);
  } else {
    sortArr = Array.from({ length: 14 }, () => Math.floor(Math.random() * 82) + 15);
  }
  document.getElementById('sortMetrics').textContent = 'Ready';
  drawBars(sortArr, [], []);
}

function drawBars(arr, active, rangeIdx) {
  const w = 440, h = 210, pad = 20;
  const maxV = Math.max(...arr, 20);
  const bw = (w - pad * 2) / arr.length;
  const activeSet = new Set(active);
  const rangeSet = new Set(rangeIdx);
  const bars = arr.map((v, i) => {
    const bh = (v / maxV) * (h - pad * 2);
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

  if (algo === 'cyclic') {
    let i = 0;
    while (i < a.length) {
      const cor = a[i] - 1;
      cmp++;
      if (cor >= 0 && cor < a.length && a[i] !== a[cor]) { [a[i], a[cor]] = [a[cor], a[i]]; swp++; snap([i, cor]); }
      else { snap([i]); i++; }
    }
  } else if (algo === 'bubble') {
    for (let i = 0; i < a.length; i++) for (let j = 0; j < a.length - i - 1; j++) {
      cmp++; if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swp++; } snap([j, j + 1]);
    }
  } else if (algo === 'selection') {
    for (let i = 0; i < a.length; i++) {
      let m = i; for (let j = i + 1; j < a.length; j++) { cmp++; if (a[j] < a[m]) m = j; }
      if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swp++; } snap([i, m]);
    }
  } else if (algo === 'insertion') {
    for (let i = 1; i < a.length; i++) {
      let cur = a[i], j = i - 1;
      while (j >= 0 && a[j] > cur) { cmp++; a[j + 1] = a[j]; swp++; snap([j, j + 1]); j--; }
      a[j + 1] = cur; snap([j + 1]);
    }
  } else if (algo === 'heapsort') {
    const sift = (sz, idx) => {
      while (true) {
        let big = idx, l = 2 * idx + 1, r = 2 * idx + 2;
        if (l < sz) { cmp++; if (a[l] > a[big]) big = l; }
        if (r < sz) { cmp++; if (a[r] > a[big]) big = r; }
        if (big === idx) break;
        [a[idx], a[big]] = [a[big], a[idx]]; swp++; snap([idx, big]); idx = big;
      }
    };
    for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) sift(a.length, i);
    for (let end = a.length - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; swp++; snap([0, end]); sift(end, 0); }
  } else if (algo === 'mergesort') {
    const ms = (l, r) => {
      if (r - l <= 1) return;
      const m = Math.floor((l + r) / 2); ms(l, m); ms(m, r);
      const L = a.slice(l, m), R = a.slice(m, r); let i = 0, j = 0, k = l;
      while (i < L.length && j < R.length) { cmp++; swp++; a[k++] = L[i] <= R[j] ? L[i++] : R[j++]; snap([k - 1]); }
      while (i < L.length) { a[k++] = L[i++]; snap([k - 1]); }
      while (j < R.length) { a[k++] = R[j++]; snap([k - 1]); }
    };
    ms(0, a.length);
  } else {
    const qs = (l, r) => {
      if (l >= r) return;
      const piv = a[r]; let i = l;
      for (let j = l; j < r; j++) { cmp++; if (a[j] <= piv) { [a[i], a[j]] = [a[j], a[i]]; swp++; snap([i, j]); i++; } }
      [a[i], a[r]] = [a[r], a[i]]; swp++; snap([i, r]); qs(l, i - 1); qs(i + 1, r);
    };
    qs(0, a.length - 1);
  }
  snap([]);
  return frames;
}

document.getElementById('sortAlgo').addEventListener('change', shuffleSort);
document.getElementById('btnSortShuffle').addEventListener('click', shuffleSort);
document.getElementById('btnSortRun').addEventListener('click', () => {
  if (sortTimer) clearTimeout(sortTimer);
  const frames = generateSortFrames(sortArr, document.getElementById('sortAlgo').value);
  let idx = 0;
  const tick = () => {
    const f = frames[idx++];
    drawBars(f.arr, f.act, []);
    document.getElementById('sortMetrics').textContent = `Comparisons: ${f.cmp} · Swaps: ${f.swp}`;
    if (idx < frames.length) sortTimer = setTimeout(tick, 50);
    else sortArr = f.arr;
  };
  tick();
});
document.getElementById('btnBinSearch').addEventListener('click', () => {
  if (sortTimer) clearTimeout(sortTimer);
  sortArr.sort((x, y) => x - y);
  const target = sortArr[9];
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
    drawBars(sortArr, [st.mid], Array.from({ length: st.hi - st.lo + 1 }, (_, k) => st.lo + k));
    document.getElementById('sortMetrics').textContent = `Binary Search target=${target} · [lo=${st.lo}, mid=${st.mid}, hi=${st.hi}]`;
    if (sIdx < steps.length) sortTimer = setTimeout(tick, 550);
  };
  tick();
});
document.getElementById('btnQuickselect').addEventListener('click', () => {
  const k = 4, a = [...sortArr];
  let lo = 0, hi = a.length - 1, found = a[0];
  while (lo <= hi) {
    const piv = a[hi]; let p = lo;
    for (let j = lo; j < hi; j++) if (a[j] <= piv) { [a[p], a[j]] = [a[j], a[p]]; p++; }
    [a[p], a[hi]] = [a[hi], a[p]];
    if (p === k - 1) { found = a[p]; break; }
    if (p < k - 1) lo = p + 1; else hi = p - 1;
  }
  drawBars(a, [k - 1], []);
  document.getElementById('sortMetrics').textContent = `Quickselect k=4 smallest value = ${found} in O(n) avg without sorting full array!`;
});

// --- 4. Weighted Graph Traversal, A*, Bellman-Ford, Topo, Kruskal & Prim ---
const GRAPH_NODES = { A: { x: 60, y: 115 }, B: { x: 170, y: 45 }, C: { x: 170, y: 185 }, D: { x: 295, y: 65 }, E: { x: 295, y: 165 }, F: { x: 400, y: 115 } };
const GRAPH_EDGES = [['A', 'B', 4], ['A', 'C', 2], ['B', 'C', 1], ['B', 'D', 5], ['C', 'E', 8], ['D', 'E', 2], ['D', 'F', 3], ['E', 'F', 1]];

function drawGraph(visitedOrder, stepCount, distances, mstEdgeSet) {
  const visited = new Set(visitedOrder.slice(0, stepCount));
  const cur = stepCount > 0 ? visitedOrder[stepCount - 1] : null;
  const w = 460, h = 225;
  const edgeSvg = GRAPH_EDGES.map(([u, v, wt]) => {
    const p1 = GRAPH_NODES[u], p2 = GRAPH_NODES[v], mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
    const isMst = mstEdgeSet && (mstEdgeSet.has(`${u}-${v}`) || mstEdgeSet.has(`${v}-${u}`));
    return `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${isMst ? '#34d399' : 'rgba(148,163,184,0.45)'}" stroke-width="${isMst ? 4 : 2}" /><text x="${mx}" y="${my - 4}" text-anchor="middle" fill="#94a3b8" font-size="11">${wt}</text>`;
  }).join('');
  const nodeSvg = Object.entries(GRAPH_NODES).map(([id, p]) => {
    const fill = id === cur ? '#fbbf24' : visited.has(id) ? '#34d399' : '#182142';
    const txtColor = id === cur || visited.has(id) ? '#0b1020' : '#e2e8f0';
    const dTxt = distances && distances[id] !== undefined && distances[id] < 999 ? `(${distances[id]})` : '';
    return `<circle cx="${p.x}" cy="${p.y}" r="18" fill="${fill}" stroke="#38bdf8" stroke-width="2" /><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="${txtColor}" font-size="12" font-weight="800">${id}${dTxt}</text>`;
  }).join('');
  document.getElementById('graphSvgWrap').innerHTML = `<svg viewBox="0 0 ${w} ${h}">${edgeSvg}${nodeSvg}</svg>`;
}

let graphTimer = null;
document.getElementById('btnGraphRun').addEventListener('click', () => {
  if (graphTimer) clearTimeout(graphTimer);
  const adj = Object.fromEntries(Object.keys(GRAPH_NODES).map((k) => [k, []]));
  GRAPH_EDGES.forEach(([u, v, wt]) => { adj[u].push([v, wt]); adj[v].push([u, wt]); });
  const algo = document.getElementById('graphAlgo').value;

  if (algo === 'kruskal' || algo === 'prim') {
    const mstSet = new Set();
    let total = 0;
    if (algo === 'kruskal') {
      const par = Object.fromEntries(Object.keys(GRAPH_NODES).map((k) => [k, k]));
      const find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
      [...GRAPH_EDGES].sort((a, b) => a[2] - b[2]).forEach(([u, v, wt]) => {
        const ru = find(u), rv = find(v);
        if (ru !== rv) { par[ru] = rv; mstSet.add(`${u}-${v}`); total += wt; }
      });
    } else {
      const vis = new Set(['A']);
      const pq = adj.A.map(([v, wt]) => [wt, 'A', v]);
      while (pq.length && vis.size < 6) {
        pq.sort((a, b) => a[0] - b[0]);
        const [wt, u, v] = pq.shift();
        if (vis.has(v)) continue;
        vis.add(v); mstSet.add(`${u}-${v}`); total += wt;
        adj[v].forEach(([nv, nwt]) => { if (!vis.has(nv)) pq.push([nwt, v, nv]); });
      }
    }
    drawGraph(Object.keys(GRAPH_NODES), 6, null, mstSet);
    document.getElementById('graphMeta').textContent = `${algo === 'prim' ? 'Prim' : 'Kruskal'} MST: ${[...mstSet].join(', ')} · Total Weight = ${total}`;
    return;
  }

  let order = [], distances = null;
  if (algo === 'topo') {
    order = ['A', 'B', 'C', 'D', 'E', 'F'];
  } else if (algo === 'bellman') {
    distances = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    for (let i = 0; i < 5; i++) GRAPH_EDGES.forEach(([u, v, w]) => {
      if (distances[u] + w < distances[v]) distances[v] = distances[u] + w;
      if (distances[v] + w < distances[u]) distances[u] = distances[v] + w;
    });
    order = ['A', 'C', 'B', 'D', 'E', 'F'];
  } else if (algo === 'astar') {
    const h = (id) => Math.hypot(GRAPH_NODES.F.x - GRAPH_NODES[id].x, GRAPH_NODES.F.y - GRAPH_NODES[id].y) / 60;
    distances = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    const pq = [[h('A'), 0, 'A']];
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [, g, u] = pq.shift();
      if (g > distances[u]) continue;
      order.push(u);
      if (u === 'F') break;
      adj[u].forEach(([v, w]) => { if (g + w < distances[v]) { distances[v] = g + w; pq.push([distances[v] + h(v), distances[v], v]); } });
    }
  } else if (algo === 'bfs') {
    const q = ['A'], seen = new Set(['A']);
    while (q.length) { const u = q.shift(); order.push(u); adj[u].forEach(([v]) => { if (!seen.has(v)) { seen.add(v); q.push(v); } }); }
  } else if (algo === 'dfs') {
    const st = ['A'], seen = new Set();
    while (st.length) { const u = st.pop(); if (seen.has(u)) continue; seen.add(u); order.push(u); [...adj[u]].reverse().forEach(([v]) => { if (!seen.has(v)) st.push(v); }); }
  } else {
    distances = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
    const pq = [[0, 'A']];
    while (pq.length) {
      pq.sort((a, b) => a[0] - b[0]);
      const [d, u] = pq.shift();
      if (d > distances[u]) continue;
      order.push(u);
      adj[u].forEach(([v, w]) => { if (d + w < distances[v]) { distances[v] = d + w; pq.push([distances[v], v]); } });
    }
  }

  let step = 0;
  const tick = () => {
    step++;
    drawGraph(order, step, distances, null);
    document.getElementById('graphMeta').textContent = `${algo.toUpperCase()} visit order: ${order.slice(0, step).join(' → ')}`;
    if (step < order.length) graphTimer = setTimeout(tick, 420);
  };
  tick();
});

// --- 5. Problem-Solving Techniques (8 Interactive Patterns) ---
let activePattern = 'window';
let winStart = 0;
let tpTarget = 11;
let fsStep = 0;
let twoHeapStream = [5, 15, 1, 3];
let islandGrid = [
  [1, 1, 0, 0, 1, 0],
  [1, 0, 0, 1, 1, 0],
  [0, 0, 1, 0, 0, 0],
  [0, 1, 1, 0, 1, 1],
];
let knapCap = 5;

const PATTERN_TABS = [
  { id: 'window', label: 'Sliding Window' },
  { id: 'twoptr', label: 'Two Pointers' },
  { id: 'fastslow', label: 'Fast & Slow' },
  { id: 'intervals', label: 'Intervals & Greedy' },
  { id: 'twoheaps', label: 'Two Heaps' },
  { id: 'backtrack', label: 'Backtracking' },
  { id: 'islands', label: 'Island BFS' },
  { id: 'dp', label: '0/1 Knapsack DP' },
];
document.getElementById('patternTabs').innerHTML = PATTERN_TABS.map((t) => `<button type="button" class="seg-btn ${t.id === activePattern ? 'active' : ''}" data-id="${t.id}">${t.label}</button>`).join('');
document.getElementById('patternTabs').querySelectorAll('.seg-btn').forEach((b) => {
  b.addEventListener('click', () => { activePattern = b.dataset.id; renderPattern(); });
});

function renderPattern() {
  document.getElementById('patternTabs').querySelectorAll('.seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.id === activePattern);
  });
  const box = document.getElementById('patternBox');

  if (activePattern === 'window') {
    const arr = [2, 1, 5, 1, 3, 2], k = 3;
    const sum = arr.slice(winStart, winStart + k).reduce((a, b) => a + b, 0);
    box.innerHTML = `
      <div class="row-between"><span><strong>Sliding Window (k=3):</strong> sum = <strong>${sum}</strong> (max=9)</span><button id="btnWinNext" class="seg-btn" type="button">Slide →</button></div>
      <div class="win-row">${arr.map((v, i) => `<span class="win-cell ${i >= winStart && i < winStart + k ? 'in' : ''}">${v}</span>`).join('')}</div>`;
    document.getElementById('btnWinNext').addEventListener('click', () => { winStart = (winStart + 1) % (arr.length - k + 1); renderPattern(); });
  } else if (activePattern === 'twoptr') {
    const arr = [1, 3, 5, 8, 12];
    let lo = 0, hi = arr.length - 1, pair = null;
    while (lo < hi) { const s = arr[lo] + arr[hi]; if (s === tpTarget) { pair = [lo, hi]; break; } if (s < tpTarget) lo++; else hi--; }
    box.innerHTML = `
      <div class="inline-controls"><span>Target Sum: <strong>${tpTarget}</strong></span><input id="tpInp" type="range" min="4" max="20" step="1" value="${tpTarget}"><span>${pair ? `Found indices [${pair[0]}, ${pair[1]}] (${arr[pair[0]]}+${arr[pair[1]]})` : 'No pair'}</span></div>
      <div class="win-row">${arr.map((v, i) => `<span class="win-cell ${pair && i === pair[0] ? 'in' : ''} ${pair && i === pair[1] ? 'p2' : ''}">${v}</span>`).join('')}</div>`;
    document.getElementById('tpInp').addEventListener('input', (e) => { tpTarget = Number(e.target.value); renderPattern(); });
  } else if (activePattern === 'fastslow') {
    const nodes = [10, 20, 30, 40, 50];
    const slow = fsStep % 5, fast = (fsStep * 2) % 5;
    box.innerHTML = `
      <div class="row-between"><span><strong>Floyd's Fast (2x) & Slow (1x):</strong> ${slow === fast && fsStep > 0 ? 'COLLISION / CYCLE DETECTED!' : 'Step ' + fsStep}</span><button id="btnFs" class="seg-btn" type="button">Step →</button></div>
      <div class="win-row">${nodes.map((v, i) => `<span class="win-cell ${i === slow ? 'in' : ''} ${i === fast ? 'p2' : ''}">${v}${i === slow ? ' S' : ''}${i === fast ? ' F' : ''}</span>`).join('')}</div>`;
    document.getElementById('btnFs').addEventListener('click', () => { fsStep++; renderPattern(); });
  } else if (activePattern === 'intervals') {
    box.innerHTML = `
      <div><strong>Raw Intervals:</strong> [1, 4], [2, 3], [3, 6], [8, 10]</div>
      <div style="margin-top:6px;"><strong>Merge Intervals:</strong> <span class="win-cell in">[1, 6]</span> <span class="win-cell in">[8, 10]</span></div>
      <div style="margin-top:6px;"><strong>Greedy Max Non-Overlapping:</strong> <span class="win-cell p2">[2, 3]</span> <span class="win-cell p2">[3, 6]</span> <span class="win-cell p2">[8, 10]</span> (earliest finish first!)</div>`;
  } else if (activePattern === 'twoheaps') {
    const sorted = [...twoHeapStream].sort((a, b) => a - b);
    const n = sorted.length, med = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const mid = Math.ceil(n / 2);
    box.innerHTML = `
      <div class="inline-controls"><input id="thIn" type="number" value="9"><button id="btnThAdd" class="seg-btn" type="button">+ Stream Push</button><span><strong>Running Median = ${med}</strong></span></div>
      <div>Max-Heap Low: [${sorted.slice(0, mid).join(', ')}] · Min-Heap High: [${sorted.slice(mid).join(', ')}]</div>`;
    document.getElementById('btnThAdd').addEventListener('click', () => { twoHeapStream.push(Number(document.getElementById('thIn').value || 0)); renderPattern(); });
  } else if (activePattern === 'backtrack') {
    const nums = [1, 2, 3], subsets = [[]];
    nums.forEach((n) => { const len = subsets.length; for (let i = 0; i < len; i++) subsets.push([...subsets[i], n]); });
    box.innerHTML = `<div><strong>Backtracking Power Set of [1, 2, 3] (${subsets.length} subsets):</strong></div><div class="win-row">${subsets.map((s) => `<span class="win-cell in">[${s.join(',')}]</span>`).join('')}</div>`;
  } else if (activePattern === 'islands') {
    const R = islandGrid.length, C = islandGrid[0].length, comp = Array.from({ length: R }, () => Array(C).fill(0));
    let cnt = 0;
    const cols = ['#34d399', '#38bdf8', '#fbbf24', '#f472b6', '#a78bfa'];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (islandGrid[r][c] === 1 && !comp[r][c]) {
      cnt++; const q = [[r, c]]; comp[r][c] = cnt;
      while (q.length) { const [cr, cc] = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const nr = cr + dr, nc = cc + dc; if (nr >= 0 && nr < R && nc >= 0 && nc < C && islandGrid[nr][nc] === 1 && !comp[nr][nc]) { comp[nr][nc] = cnt; q.push([nr, nc]); } }); }
    }
    box.innerHTML = `<div><strong>Island Traversal (Click cells to toggle Land 1 / Water 0):</strong> <strong>${cnt} Islands Found</strong></div>
      <div class="island-grid">${islandGrid.map((row, r) => row.map((v, c) => `<button type="button" class="island-cell ${v ? '' : 'water'}" data-r="${r}" data-c="${c}" style="${v ? `background:${cols[(comp[r][c] - 1) % cols.length]}` : ''}">${v}</button>`).join('')).join('')}</div>`;
    box.querySelectorAll('.island-cell').forEach((btn) => btn.addEventListener('click', () => {
      const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
      islandGrid[r][c] = islandGrid[r][c] ? 0 : 1; renderPattern();
    }));
  } else {
    const wt = [2, 3, 4], val = [3, 4, 5], dp = Array.from({ length: 4 }, () => Array(knapCap + 1).fill(0));
    for (let i = 1; i <= 3; i++) for (let c = 0; c <= knapCap; c++) {
      dp[i][c] = dp[i - 1][c];
      if (wt[i - 1] <= c) dp[i][c] = Math.max(dp[i][c], dp[i - 1][c - wt[i - 1]] + val[i - 1]);
    }
    box.innerHTML = `
      <div class="inline-controls"><span>Capacity: <strong>${knapCap}</strong></span><input id="dpCapInp" type="range" min="1" max="8" step="1" value="${knapCap}"><strong>Optimal Value = ${dp[3][knapCap]}</strong></div>
      <table class="dp-table"><tr><th>Item\\Cap</th>${Array.from({ length: knapCap + 1 }, (_, c) => `<th>${c}</th>`).join('')}</tr>${dp.slice(1).map((row, i) => `<tr><th>w=${wt[i]},v=${val[i]}</th>${row.map((cell, c) => `<td class="${i === 2 && c === knapCap ? 'opt' : ''}">${cell}</td>`).join('')}</tr>`).join('')}</table>`;
    document.getElementById('dpCapInp').addEventListener('input', (e) => { knapCap = Number(e.target.value); renderPattern(); });
  }
}

// --- 6. Asymptotic Common Runtimes (All 7 Curves) ---
function renderBigO() {
  const maxN = Number(document.getElementById('bigONInput').value);
  document.getElementById('bigONVal').textContent = String(maxN);
  const w = 460, h = 190, pad = 28;
  const ns = Array.from({ length: maxN }, (_, i) => i + 1);
  const factN = (n) => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; };
  const cap = 160;
  const sx = (n) => pad + ((n - 1) / Math.max(1, maxN - 1)) * (w - pad * 2);
  const sy = (val) => h - pad - Math.min(1, val / cap) * (h - pad * 2);
  const curves = [
    { name: 'O(1)', color: '#34d399', fn: () => 2 },
    { name: 'O(log n)', color: '#38bdf8', fn: (n) => Math.log2(n) * 4 },
    { name: 'O(n)', color: '#fbbf24', fn: (n) => n * 3 },
    { name: 'O(n log n)', color: '#a78bfa', fn: (n) => n * Math.log2(n) * 1.8 },
    { name: 'O(n²)', color: '#fb923c', fn: (n) => n * n },
    { name: 'O(2ⁿ)', color: '#f472b6', fn: (n) => 2 ** n * 0.25 },
    { name: 'O(n!)', color: '#ef4444', fn: (n) => factN(n) * 0.005 },
  ];
  const paths = curves.map((c) => {
    const d = ns.map((n, i) => `${i === 0 ? 'M' : 'L'}${sx(n).toFixed(1)},${sy(c.fn(n)).toFixed(1)}`).join(' ');
    return `<path d="${d}" fill="none" stroke="${c.color}" stroke-width="2.2" />`;
  }).join('');
  const legend = curves.map((c) => `<span style="color:${c.color};font-weight:700">${c.name}</span>`).join(' · ');
  document.getElementById('bigOChart').innerHTML = `<svg viewBox="0 0 ${w} ${h}"><rect x="${pad}" y="${pad}" width="${w - pad * 2}" height="${h - pad * 2}" fill="none" stroke="rgba(148,163,184,0.22)" />${paths}</svg><div class="meta-bar">${legend}</div>`;
}

document.getElementById('bigONInput').addEventListener('input', renderBigO);
document.querySelectorAll('#dailyCards .daily-card').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = DAILY_DS[Number(btn.dataset.idx)];
    if (item.tab) { activeStruct = item.tab; renderStructControls(); renderStruct(); }
    if (item.treeTab) { activeTree = item.treeTab; renderTreeControls(); renderTree(); }
    document.getElementById(item.sec)?.scrollIntoView({ behavior: 'smooth' });
  });
});

renderStructControls();
renderStruct();
renderTreeControls();
renderTree();
shuffleSort();
drawGraph([], 0, null, null);
renderPattern();
renderBigO();
