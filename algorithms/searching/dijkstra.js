const DEFAULT = 'var(--accent-color)';
const PARTIALLY_VISITED = 'var(--warning)';
const CURRENT = 'var(--danger)';
const FULLY_VISITED = 'var(--success)';

const STATE_COLORS = {
    unvisited: DEFAULT,
    partiallyVisited: PARTIALLY_VISITED,
    current: CURRENT,
    fullyVisited: FULLY_VISITED
};

const edgeKey = (a, b) => [a, b].sort().join('-');

function paint(id, color) {
    document.querySelector(`.graph-node[data-id="${id}"]`).style.backgroundColor = color;
    document.querySelector(`.dist-cell[data-id="${id}"]`).style.backgroundColor = color;
}

function paintEdge(a, b, color) {
    document.querySelector(`.graph-edge[data-edge="${edgeKey(a, b)}"]`).style.backgroundColor = color;
}

function setDist(id, value) {
    const text = value === Infinity ? '∞' : value;
    document.querySelector(`.graph-node[data-id="${id}"] .node-dist`).textContent = text;
    document.querySelector(`.dist-cell[data-id="${id}"] .cell-dist`).textContent = text;
}

async function step(ctx, line) {
    ctx.highlight(line);
    await ctx.delay(ctx.getSpeed());
    return ctx.getIsSorting();
}

export async function dijkstrasAlgorithm(delay, getIsSorting, getSpeed, highlight, graph) {
    const ctx = { delay, getIsSorting, getSpeed, highlight };

    const start = graph.nodes[0].id;
    const adj = {};
    graph.nodes.forEach(n => adj[n.id] = []);
    graph.edges.forEach(({ from, to, weight }) => {
        adj[from].push({ to, weight });
        adj[to].push({ to: from, weight });
    });

    const state = {};
    const parent = {};
    graph.nodes.forEach(n => { state[n.id] = 'unvisited'; parent[n.id] = null; });

    const paintState = (id) => paint(id, STATE_COLORS[state[id]]);
    const restoreEdge = (a, b) =>
        paintEdge(a, b, (parent[a] === b || parent[b] === a) ? FULLY_VISITED : 'var(--text-dim)');

    if (!await step(ctx, 0)) return;

    const dist = {};
    if (!await step(ctx, 1)) return;
    const visited = new Set();
    if (!await step(ctx, 2)) return;

    graph.nodes.forEach(n => dist[n.id] = Infinity);
    if (!await step(ctx, 3)) return;

    dist[start] = 0;
    setDist(start, 0);
    state[start] = 'partiallyVisited';
    paintState(start);
    if (!await step(ctx, 4)) return;

    while (visited.size < graph.nodes.length) {
        if (!await step(ctx, 5)) return;

        if (!await step(ctx, 6)) return;
        if (!await step(ctx, 17)) return;
        let minNode = null;
        if (!await step(ctx, 18)) return;
        let minDist = Infinity;
        if (!await step(ctx, 19)) return;

        for (const id in dist) {
            if (!await step(ctx, 20)) return;
            if (!await step(ctx, 21)) return;
            if (!visited.has(id) && dist[id] < minDist) {
                if (!await step(ctx, 22)) return;
                minDist = dist[id];
                if (!await step(ctx, 23)) return;
                minNode = id;
            }
        }
        if (!await step(ctx, 26)) return;

        const u = minNode;
        if (u === null) break;

        if (!await step(ctx, 7)) return;
        visited.add(u);
        state[u] = 'current';
        paintState(u);

        for (const { to, weight } of adj[u]) {
            if (!await step(ctx, 8)) return;
            paintEdge(u, to, CURRENT);

            if (!await step(ctx, 9)) return;
            if (dist[u] + weight < dist[to] && state[to] !== 'fullyVisited') {
                if (!await step(ctx, 10)) return;
                dist[to] = dist[u] + weight;
                setDist(to, dist[to]);

                if (parent[to] !== null) paintEdge(parent[to], to, 'var(--text-dim)');
                parent[to] = u;
                paintEdge(u, to, FULLY_VISITED);

                state[to] = 'partiallyVisited';
                paintState(to);
            } else {
                restoreEdge(u, to);
            }
        }

        state[u] = 'fullyVisited';
        paintState(u);
        if (!await step(ctx, 13)) return;
    }

    if (!await step(ctx, 14)) return;
    if (!await step(ctx, -1)) return;
    return dist;
}

export const dijkstraInfo = {
    title: "Dijkstra's Algorithm",
    description: "Dijkstra's Algorithm finds the shortest path from a source node to every other node in a weighted graph with non-negative edge weights. It repeatedly picks the unvisited node with the smallest known distance and relaxes its edges, updating any neighbor it can reach more cheaply.",
    bigO: "Worst: O((V+E) log V) | Best: O((V+E) log V)",
    codeArr: [
        "function dijkstra(graph, start) {",
        "  const dist = {};",
        "  const visited = new Set();",
        "  for (const node of graph.nodes) dist[node.id] = Infinity;",
        "  dist[start] = 0;",
        "  while (visited.size < graph.nodes.length) {",
        "      const u = minUnvisited(dist, visited);",
        "      visited.add(u);",
        "      for (const { to, weight } of graph.adj[u]) {",
        "          if (dist[u] + weight < dist[to]) {",
        "              dist[to] = dist[u] + weight;",
        "          }",
        "      }",
        "  }",
        "  return dist;",
        "}",
        "",
        "function minUnvisited(dist, visited) {",
        "  let minNode = null;",
        "  let minDist = Infinity;",
        "  for (const id in dist) {",
        "      if (!visited.has(id) && dist[id] < minDist) {",
        "          minDist = dist[id];",
        "          minNode = id;",
        "      }",
        "  }",
        "  return minNode;",
        "}"
    ]
}