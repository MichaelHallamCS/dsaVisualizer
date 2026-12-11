export function djikstrasAlgorithm(delay, getIsSorting, getSpeed, highlight, graph){
    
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