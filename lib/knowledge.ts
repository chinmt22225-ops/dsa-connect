import fs from "fs";
import path from "path";

export type KnowledgeDoc = {
  slug: string;
  title: string;
  filename: string;
};

export type KnowledgeCategory = {
  id: string;
  title: string;
  description: string;
  docs: KnowledgeDoc[];
};

export const knowledgeCategories: KnowledgeCategory[] = [
  {
    id: "graph",
    title: "Graph",
    description: "Graph traversal and shortest-path foundations.",
    docs: [
      { slug: "graph_bfs", title: "Graph BFS", filename: "graph_bfs.md" },
      { slug: "graph_dfs", title: "Graph DFS", filename: "graph_dfs.md" }
    ]
  },
  {
    id: "tree",
    title: "Tree",
    description: "Binary search trees and self-balancing trees.",
    docs: [
      { slug: "tree_bst", title: "Tree BST", filename: "tree_bst.md" },
      { slug: "tree_avl", title: "Tree AVL", filename: "tree_avl.md" }
    ]
  },
  {
    id: "sort",
    title: "Sort",
    description: "Sorting algorithms and complexity basics.",
    docs: [{ slug: "sort_bubble", title: "Bubble Sort", filename: "sort_bubble.md" }]
  },
  {
    id: "search",
    title: "Search",
    description: "Searching techniques on ordered data.",
    docs: [{ slug: "search_binary", title: "Binary Search", filename: "search_binary.md" }]
  },
  {
    id: "hash-table",
    title: "Hash Table",
    description: "Key-value lookup, hashing, and frequency counting.",
    docs: [{ slug: "hash_table", title: "Hash Table", filename: "hash_table.md" }]
  },
  {
    id: "stack-queue",
    title: "Stack & Queue",
    description: "Linear data structures for LIFO and FIFO workflows.",
    docs: [
      { slug: "stack", title: "Stack", filename: "stack.md" },
      { slug: "queue", title: "Queue", filename: "queue.md" }
    ]
  }
];

export const knowledgeDocs = knowledgeCategories.flatMap((category) =>
  category.docs.map((doc) => ({ ...doc, category }))
);

const knowledgeBasePath = path.resolve(process.cwd(), "..");

export function getKnowledgeDoc(slug: string) {
  const doc = knowledgeDocs.find((item) => item.slug === slug);

  if (!doc) {
    return null;
  }

  const filePath = path.join(knowledgeBasePath, doc.filename);
  const content = fs.existsSync(filePath)
    ? fs.readFileSync(filePath, "utf8")
    : `# ${doc.title}\n\nThis Markdown file was not found at ${filePath}.`;

  return {
    ...doc,
    content,
    filePath
  };
}

export function getKnowledgeSummary(slug: string) {
  const doc = getKnowledgeDoc(slug);

  if (!doc) {
    return "";
  }

  return (
    doc.content
      .split(/\r?\n/)
      .find((line) => line.trim() && !line.startsWith("#"))
      ?.trim() ?? ""
  );
}
