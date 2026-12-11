class Node {
    constructor(data, index){
        this.data = data;
        this.index = index;
        this.left = null;
        this.right = null;
    }
}

function buildTree(arr, i = 0){
    if (i >= arr.length) return null;

    const node = new Node(arr[i], i);
    node.left = buildTree(arr, 2 * i + 1);
    node.right = buildTree(arr, 2 * i + 2);
    return node;
}


function colorNode(index, color) {
    document.querySelector(`.tree-node[data-index="${index}"]`).style.backgroundColor = color;
    document.querySelector(`.heap-cell[data-index="${index}"]`).style.backgroundColor = color;
}

async function step(ctx, line) {
    ctx.highlight(line);
    await ctx.delay(ctx.getSpeed());
    return ctx.getIsSorting();
}

const PARTIALLY_VISITED = 'var(--warning)';
const FULLY_VISITED = 'var(--success)';


export async function depthFirstSearch (bars, delay, getIsSorting, getSpeed, highlight, arr, root = buildTree(arr)){
    const ctx = {bars, delay, getIsSorting, getSpeed, highlight, arr};
    if (!await step(ctx, 7)) return;

    if (!root) return [];
    if (!await step(ctx, 8)) return;

    const stack = [root];
    if (!await step(ctx, 9)) return;
    const order = [];
    if (!await step(ctx, 10)) return;

    if (!await step(ctx, 11)) return;

    colorNode(root.index, PARTIALLY_VISITED);
    while (stack.length > 0) {
        if (!await step(ctx, 12)) return;
        const node = stack.pop();
        if (!await step(ctx, 13)) return;
        order.push(node.data);
        if (!await step(ctx, 14)) return;
        if (node.right){
            stack.push(node.right);
            colorNode(node.right.index, PARTIALLY_VISITED);
        }
        if (!await step(ctx, 15)) return;
        if (node.left){
            stack.push(node.left);
            colorNode(node.left.index, PARTIALLY_VISITED);
        } 
        colorNode(node.index, FULLY_VISITED);
    }
    if (!await step(ctx, 17)) return;
    if (!await step(ctx, -1)) return;
    return order;

}


export const dfsInfo = {
    title: "Depth First Search",
    description: "Depth First Search is a graph traversal algorithm that explores as far as possible along each branch before backtracking, starting from a source node and fully visiting one path before moving to the next.",
    bigO: "Worst: O(V+E) | Best: O(V+E)",
    codeArr: [
        "class Node {",
        "  constructor(data) {",
        "      this.data = data;",
        "      this.left = null;",
        "      this.right = null;",
        "  }",
        "}",
        "function dfsTree(root) {",
        "  if (!root) return [];",
        "  const stack = [root];",
        "  const order = [];",
        "  while (stack.length > 0) {",
        "      const node = stack.pop();",
        "      order.push(node.data);",
        "      if (node.right) stack.push(node.right);",
        "      if (node.left) stack.push(node.left);",
        "  }",
        "  return order;",
        "}"
    ]
}