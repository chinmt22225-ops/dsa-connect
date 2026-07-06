import {
  Network,
  Trees,
  GitBranch,
  Search,
  Table2,
  Layers3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ══════════════════════════════════════════════
   TYPES FOR DOCUMENTS
══════════════════════════════════════════════ */
export type Source = "VNOI" | "CP-ALGO" | "GFG" | "CSES";
export type Difficulty = "Cơ bản" | "Trung bình" | "Nâng cao" | "Easy" | "Medium" | "Hard";

export type DocItem = {
  id: string;
  title: string;
  source: Source;
  url: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  enTerms?: string[];
};

export type DocTopic = {
  id: string;
  label: string;
  labelEn: string;
  icon: LucideIcon;
  color: string;         // Tailwind text colour class
  accentRgb: string;    // raw rgb for box-shadow
  items: DocItem[];
};

/* ══════════════════════════════════════════════
   TYPES FOR EXERCISES
══════════════════════════════════════════════ */
export type Exercise = {
  id: string;
  name: string;
  source: Source;
  url: string;
  difficulty: Difficulty;
  enTerms?: string[];
};

export type ExTopic = {
  id: string;
  title: string;
  icon: LucideIcon;
  iconColor: string;
  exercises: Exercise[];
};

/* ══════════════════════════════════════════════
   TYPES FOR HOME/KNOWLEDGE
══════════════════════════════════════════════ */
export type HomeTopic = {
  id: string;
  title: string;
  description: string;
  lessons: string[];
  icon: LucideIcon;
  href: string;
  enTerms?: string[];
};

/* ══════════════════════════════════════════════
   MOCK DATA — DOCUMENTS
══════════════════════════════════════════════ */
export const DOC_TOPICS: DocTopic[] = [
  {
    id: "graph",
    label: "Đồ thị",
    labelEn: "Graph",
    icon: Network,
    color: "text-emerald-400",
    accentRgb: "16,185,129",
    items: [
      {
        id: "g1",
        title: "[VNOI Wiki] Thuật toán tìm kiếm theo chiều rộng (BFS)",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/graph-theory/breadth-first-search",
        description: "Giải thích chi tiết BFS, cách duyệt đồ thị theo từng tầng, ứng dụng tìm đường ngắn nhất trên đồ thị không có trọng số cùng ví dụ minh họa bằng code C++.",
        difficulty: "Cơ bản",
        tags: ["BFS", "Duyệt đồ thị", "Hàng đợi"],
        enTerms: ["breadth first search", "bfs", "graph traversal", "shortest path"],
      },
      {
        id: "g2",
        title: "[VNOI Wiki] Thuật toán tìm kiếm theo chiều sâu (DFS)",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/graph-theory/depth-first-search-tree",
        description: "Nguyên lý DFS và stack đệ quy, phát hiện chu trình, tô màu đồ thị, sắp xếp topo — tất cả được giải thích bằng tiếng Việt có ví dụ code minh họa.",
        difficulty: "Cơ bản",
        tags: ["DFS", "Đệ quy", "Topo sort"],
        enTerms: ["depth first search", "dfs", "topological sort", "cycle detection", "graph traversal"],
      },
      {
        id: "g3",
        title: "[VNOI Wiki] Thuật toán Dijkstra",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/graph-theory/shortest-path",
        description: "Thuật toán Dijkstra tìm đường đi ngắn nhất từ một đỉnh đến các đỉnh còn lại trên đồ thị có trọng số không âm, phân tích độ phức tạp và hướng dẫn cài đặt với priority_queue.",
        difficulty: "Trung bình",
        tags: ["Dijkstra", "Đường đi ngắn nhất", "Priority Queue"],
        enTerms: ["dijkstra", "shortest path", "priority queue"],
      },
      {
        id: "g4",
        title: "[GeeksForGeeks] Graph Data Structure And Algorithms",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/data-structures/graph-data-structure-and-algorithm/",
        description: "Trang chuyên đề tổng hợp đầy đủ kiến thức về Đồ thị trên GeeksforGeeks, từ các khái niệm cơ bản, cách biểu diễn đồ thị đến các thuật toán nâng cao.",
        difficulty: "Trung bình",
        tags: ["Graph", "Algorithms", "Data Structure"],
        enTerms: ["graph data structure", "graph algorithms"],
      },
      {
        id: "g5",
        title: "[GeeksForGeeks] Minimum Spanning Tree",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/minimum-spanning-tree/",
        description: "Chuyên đề tổng hợp về Cây khung nhỏ nhất (MST), bao gồm giải thích chi tiết và so sánh giữa thuật toán Kruskal và Prim.",
        difficulty: "Trung bình",
        tags: ["MST", "Kruskal", "Prim"],
        enTerms: ["minimum spanning tree", "mst", "kruskal", "prim"],
      },
      {
        id: "g6",
        title: "[GeeksForGeeks] Strongly Connected Components",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/strongly-connected-components/",
        description: "Tìm các thành phần liên thông mạnh trong đồ thị có hướng, giải thích nguyên lý hoạt động của thuật toán Kosaraju và Tarjan.",
        difficulty: "Nâng cao",
        tags: ["SCC", "Tarjan", "Kosaraju"],
        enTerms: ["strongly connected components", "scc", "tarjan", "kosaraju"],
      },
    ],
  },
  {
    id: "tree",
    label: "Cây",
    labelEn: "Tree",
    icon: Trees,
    color: "text-sky-400",
    accentRgb: "56,189,248",
    items: [
      {
        id: "t1",
        title: "[VNOI Wiki] Cấu trúc dữ liệu Segment Tree",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/data-structures/segment-tree-basic",
        description: "Cấu trúc Segment Tree từ xây dựng đến truy vấn và cập nhật O(log n), ứng dụng cho bài toán Range Minimum/Maximum Query và Range Sum Query với code C++.",
        difficulty: "Trung bình",
        tags: ["Segment Tree", "RMQ", "Range query"],
        enTerms: ["segment tree", "range minimum query", "rmq", "range sum query"],
      },
      {
        id: "t2",
        title: "[VNOI Wiki] Fenwick Tree (Binary Indexed Tree)",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/data-structures/fenwick",
        description: "Nguyên lý lowbit, cập nhật điểm và truy vấn tiền tố O(log n) với BIT — cấu trúc nhẹ hơn Segment Tree, lý tưởng cho bài toán tổng tiền tố động.",
        difficulty: "Trung bình",
        tags: ["BIT", "Fenwick", "Prefix sum"],
        enTerms: ["fenwick tree", "binary indexed tree", "bit", "prefix sum"],
      },
      {
        id: "t3",
        title: "[VNOI Wiki] Cây Tìm Kiếm Nhị Phân (BST)",
        source: "VNOI",
        url: "https://vnoi.info/wiki/algo/data-structures/bst",
        description: "Lý thuyết cơ bản về Cây tìm kiếm nhị phân (BST), các thao tác chèn, xóa, tìm kiếm và các ứng dụng quan trọng trong lưu trữ tập hợp dữ liệu.",
        difficulty: "Cơ bản",
        tags: ["BST", "Cây nhị phân", "Tìm kiếm"],
        enTerms: ["binary search tree", "bst", "binary tree"],
      },
      {
        id: "t4",
        title: "[GeeksForGeeks] Tree Data Structure",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/data-structures/tree-data-structure/",
        description: "Trang chuyên đề tổng quan về Cấu trúc dữ liệu Cây, bao gồm lý thuyết cơ bản, các biến thể cây nhị phân, cây cân bằng (AVL, Red-Black) và cây đa phân.",
        difficulty: "Cơ bản",
        tags: ["Tree", "Data Structure", "Overview"],
        enTerms: ["tree data structure", "avl tree", "red-black tree"],
      },
      {
        id: "t5",
        title: "[GeeksForGeeks] Binary Search Tree",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/binary-search-tree-data-structure/",
        description: "Tổng quan về BST: thêm, xóa, tìm kiếm O(log n), duyệt Inorder/Preorder/Postorder, so sánh với mảng và linked list, minh họa bằng Python/Java/C++.",
        difficulty: "Trung bình",
        tags: ["BST", "Cây nhị phân", "Tìm kiếm"],
        enTerms: ["binary search tree", "bst traversal", "inorder", "preorder", "postorder"],
      },
      {
        id: "t6",
        title: "[GeeksForGeeks] Segment Tree",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/segment-tree-data-structure/",
        description: "Chuyên đề nâng cao về Segment Tree, bao gồm Lazy Propagation và Persistent Segment Tree với các ví dụ thực tế.",
        difficulty: "Nâng cao",
        tags: ["Segment Tree", "Lazy propagation", "Persistent"],
        enTerms: ["segment tree", "lazy propagation", "persistent segment tree"],
      },
    ],
  },
  {
    id: "sorting",
    label: "Sắp xếp",
    labelEn: "Sorting",
    icon: GitBranch,
    color: "text-violet-400",
    accentRgb: "167,139,250",
    items: [
      {
        id: "s1",
        title: "[VNOI Wiki] Tổng quan các thuật toán sắp xếp",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/basic/sorting",
        description: "So sánh toàn diện Quick, Merge, Heap, Counting, Radix sort — bảng độ phức tạp, trường hợp sử dụng và lời khuyên chọn thuật toán trong thi đấu.",
        difficulty: "Cơ bản",
        tags: ["Sorting", "Comparison", "O(n log n)"],
        enTerms: ["sorting algorithms", "time complexity"],
      },
      {
        id: "s2",
        title: "[GeeksForGeeks] Sorting Algorithms (Chuyên mục chính)",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/sorting-algorithms/",
        description: "Trang chuyên đề tổng quan mọi thuật toán sắp xếp trên GeeksforGeeks, phân tích cặn kẽ thuật toán, độ phức tạp, tính ổn định và tính tại chỗ (in-place).",
        difficulty: "Cơ bản",
        tags: ["Sorting", "Algorithms", "Overview"],
        enTerms: ["sorting algorithms overview", "stable sort", "in-place sort"],
      },
      {
        id: "s3",
        title: "[GeeksForGeeks] Quick Sort",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/quick-sort-algorithm/",
        description: "Chiến lược chọn pivot, phân hoạch Lomuto và Hoare, phân tích worst/average/best case, randomized Quick Sort và các kỹ thuật tối ưu hóa.",
        difficulty: "Trung bình",
        tags: ["Quick Sort", "Divide & Conquer", "Pivot"],
        enTerms: ["quick sort", "divide and conquer", "pivot", "lomuto", "hoare"],
      },
      {
        id: "s4",
        title: "[GeeksForGeeks] Merge Sort",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/merge-sort/",
        description: "Nguyên lý chia đôi và trộn đệ quy, tại sao Merge Sort stable và O(n log n) ổn định nhất, ứng dụng đếm nghịch thế (Inversion Count).",
        difficulty: "Trung bình",
        tags: ["Merge Sort", "Stable sort", "Inversion"],
        enTerms: ["merge sort", "stable sort", "inversion count"],
      },
      {
        id: "s5",
        title: "[GeeksForGeeks] Heap Sort",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/heap-sort/",
        description: "Xây Max-Heap bằng heapify O(n), rút phần tử lớn nhất và sắp xếp tại chỗ O(n log n) mà không cần bộ nhớ phụ, so sánh với Quick Sort.",
        difficulty: "Trung bình",
        tags: ["Heap Sort", "Max-Heap", "In-place"],
        enTerms: ["heap sort", "max heap", "heapify", "in-place sort"],
      },
      {
        id: "s6",
        title: "[GeeksForGeeks] Advanced Sorting (Counting & Radix Sort)",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/radix-sort/",
        description: "Các thuật toán sắp xếp phi so sánh có độ phức tạp thời gian tuyến tính O(n). Hướng dẫn chi tiết thuật toán Counting Sort và Radix Sort.",
        difficulty: "Nâng cao",
        tags: ["Counting Sort", "Radix Sort", "Linear time"],
        enTerms: ["counting sort", "radix sort", "linear time sort", "non-comparative sort"],
      },
    ],
  },
  {
    id: "searching",
    label: "Tìm kiếm",
    labelEn: "Searching",
    icon: Search,
    color: "text-amber-400",
    accentRgb: "251,191,36",
    items: [
      {
        id: "sr1",
        title: "[VNOI Wiki] Tìm kiếm nhị phân (Binary Search)",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/basic/Binary-Search",
        description: "Từ tìm kiếm trên mảng đã sắp xếp đến Binary Search on Answer — kỹ thuật cực kỳ phổ biến trong lập trình thi đấu giúp giải bài O(log n) thay vì O(n).",
        difficulty: "Cơ bản",
        tags: ["Binary Search", "Sorted array", "BS on answer"],
        enTerms: ["binary search", "search", "binary search on answer"],
      },
      {
        id: "sr2",
        title: "[VNOI Wiki] Tìm kiếm tam phân (Ternary Search)",
        source: "VNOI",
        url: "https://vnoi.info/wiki/algo/basic/ternary-search",
        description: "Ternary Search tìm cực trị của hàm unimodal (lồi/lõm) — giải thích trực quan sự hội tụ và ứng dụng trong hình học tính toán, tối ưu hóa.",
        difficulty: "Trung bình",
        tags: ["Ternary Search", "Unimodal", "Tối ưu"],
        enTerms: ["ternary search", "unimodal function", "optimization"],
      },
      {
        id: "sr3",
        title: "[GeeksForGeeks] Searching Algorithms (Chuyên mục chính)",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/searching-algorithms/",
        description: "Danh mục tổng hợp các thuật toán tìm kiếm tuyến tính, nhị phân, nội suy (Interpolation Search), nhảy (Jump Search) và phân tích hiệu suất.",
        difficulty: "Cơ bản",
        tags: ["Searching", "Algorithms", "Linear Search"],
        enTerms: ["searching algorithms", "linear search", "interpolation search", "jump search"],
      },
      {
        id: "sr4",
        title: "[GeeksForGeeks] Binary Search — Hướng dẫn toàn diện",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/binary-search/",
        description: "Các biến thể Binary Search: lower_bound, upper_bound, tìm phần tử đầu/cuối trong mảng có phần tử trùng, xử lý overflow khi tính mid.",
        difficulty: "Trung bình",
        tags: ["Binary Search", "lower_bound", "upper_bound"],
        enTerms: ["binary search variants", "lower bound", "upper bound"],
      },
      {
        id: "sr5",
        title: "[GeeksForGeeks] Ternary Search",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/ternary-search/",
        description: "Minh họa bước chia ba không gian tìm kiếm, so sánh với Binary Search, ứng dụng tìm điểm cực đại/cực tiểu trong hàm số liên tục.",
        difficulty: "Trung bình",
        tags: ["Ternary Search", "Cực trị", "Unimodal function"],
        enTerms: ["ternary search", "unimodal function optimization"],
      },
      {
        id: "sr6",
        title: "[VNOI Wiki] Meet in the Middle",
        source: "VNOI",
        url: "https://vnoi.info/wiki/algo/trick/meet-in-the-middle",
        description: "Kỹ thuật chia đôi bài toán thành hai nửa và tìm kiếm song song để giảm O(2^n) xuống O(2^(n/2)) — cứu cánh cho bài toán tập con và knapsack biến thể.",
        difficulty: "Nâng cao",
        tags: ["Meet in the middle", "Subset sum", "Bitmask"],
        enTerms: ["meet in the middle", "subset sum", "knapsack"],
      },
    ],
  },
  {
    id: "hashing",
    label: "Bảng băm",
    labelEn: "Hash Table",
    icon: Table2,
    color: "text-rose-400",
    accentRgb: "251,113,133",
    items: [
      {
        id: "h1",
        title: "[VNOI Wiki] Kỹ thuật Hashing chuỗi (String Hashing)",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/string/hash",
        description: "Polynomial hashing với modulo để kiểm tra chuỗi con bằng nhau O(1) sau tiền xử lý O(n) — giải pháp cho bài tìm chuỗi con, palindrome.",
        difficulty: "Trung bình",
        tags: ["String Hashing", "Rolling hash", "Rabin-Karp"],
        enTerms: ["string hashing", "rolling hash", "polynomial hashing"],
      },
      {
        id: "h2",
        title: "[GeeksForGeeks] Hashing Data Structure (Chuyên mục chính)",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/data-structures/hashing-data-structure/",
        description: "Trang danh mục tổng hợp đầy đủ kiến thức về Bảng băm (Hash Table), nguyên lý hoạt động, cách tổ chức và các bài toán áp dụng tiêu biểu.",
        difficulty: "Cơ bản",
        tags: ["Hash Table", "Data Structure", "Overview"],
        enTerms: ["hash table", "hashing data structure"],
      },
      {
        id: "h3",
        title: "[GeeksForGeeks] Hashing — Tổng quan lý thuyết",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/hashing-data-structure/",
        description: "Giới thiệu đầy đủ về hashing: hash function, collision resolution (chaining, linear probing, quadratic probing), load factor và rehashing.",
        difficulty: "Trung bình",
        tags: ["Hash function", "Collision", "Rehashing"],
        enTerms: ["hash function", "collision resolution", "chaining", "linear probing", "rehashing"],
      },
      {
        id: "h4",
        title: "[GeeksForGeeks] Hash Map / Hash Set",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/hash-map-in-cpp-stl/",
        description: "Cách sử dụng unordered_map, unordered_set trong thư viện chuẩn C++ (STL), phân tích ưu nhược điểm so với map, set truyền thống.",
        difficulty: "Trung bình",
        tags: ["Hash Map", "Unordered Map", "STL"],
        enTerms: ["hash map", "hash set", "unordered map", "unordered set"],
      },
      {
        id: "h5",
        title: "[GeeksForGeeks] Rabin-Karp Algorithm",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/",
        description: "Áp dụng rolling hash để tìm pattern trong text O(n+m) trung bình, so sánh với KMP, xử lý trường hợp giả dương (spurious hit) và ví dụ code.",
        difficulty: "Trung bình",
        tags: ["Rabin-Karp", "Pattern matching", "Rolling hash"],
        enTerms: ["rabin karp algorithm", "pattern matching", "string matching"],
      },
      {
        id: "h6",
        title: "[VNOI Wiki] Xử lý va chạm và Anti-hash",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/string/hash",
        description: "Phân tích xác suất va chạm (Birthday paradox), kỹ thuật double hashing, và cách phòng tránh các test-case cố ý gây va chạm (anti-hash) trong thi đấu.",
        difficulty: "Nâng cao",
        tags: ["Double hashing", "Anti-hash", "Collision"],
        enTerms: ["double hashing", "birthday paradox", "anti hash", "collision"],
      },
    ],
  },
  {
    id: "stack-queue",
    label: "Stack & Queue",
    labelEn: "Stack & Queue",
    icon: Layers3,
    color: "text-orange-400",
    accentRgb: "251,146,60",
    items: [
      {
        id: "sq1",
        title: "[VNOI Wiki] Cấu trúc dữ liệu Stack",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/data-structures/stack",
        description: "Nguyên lý LIFO, các thao tác push/pop O(1), ứng dụng kiểm tra ngoặc hợp lệ, tính biểu thức hậu tố (postfix), và bài toán cột nước.",
        difficulty: "Cơ bản",
        tags: ["Stack", "LIFO", "Cơ bản"],
        enTerms: ["stack", "lifo", "last in first out", "postfix"],
      },
      {
        id: "sq2",
        title: "[VNOI Wiki] Cấu trúc dữ liệu Queue",
        source: "VNOI",
        url: "https://vnoi.info/wiki/algo/data-structures/queue",
        description: "Nguyên lý FIFO, circular queue, cài đặt queue cơ bản và ứng dụng quan trọng trong các thuật toán duyệt đồ thị như BFS.",
        difficulty: "Cơ bản",
        tags: ["Queue", "FIFO", "Cơ bản"],
        enTerms: ["queue", "fifo", "first in first out", "circular queue"],
      },
      {
        id: "sq3",
        title: "[VNOI Wiki] Deque và Monotone Queue",
        source: "VNOI",
        url: "https://wiki.vnoi.info/algo/data-structures/deque-min-max",
        description: "Hàng đợi hai đầu (Deque) và kỹ thuật Hàng đợi đơn điệu (Monotonic Queue) để tìm min/max trên cửa sổ trượt kích thước k chỉ trong O(n).",
        difficulty: "Trung bình",
        tags: ["Deque", "Monotonic Queue", "Sliding window"],
        enTerms: ["deque", "double ended queue", "monotonic queue", "sliding window"],
      },
      {
        id: "sq4",
        title: "[GeeksForGeeks] Stack Data Structure",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/data-structures/stack-data-structure/",
        description: "Danh mục tổng hợp về Stack: từ cách xây dựng bằng mảng, linked list đến việc giải các bài toán kinh điển như Balanced Parentheses, Stock Span.",
        difficulty: "Cơ bản",
        tags: ["Stack", "Array", "Linked list"],
        enTerms: ["stack data structure", "balanced parentheses"],
      },
      {
        id: "sq5",
        title: "[GeeksForGeeks] Queue Data Structure",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/data-structures/queue-data-structure/",
        description: "Chuyên đề tổng quan Hàng đợi: Queue dùng mảng vòng, Queue dùng 2 Stack, Priority Queue và ứng dụng lập lịch hệ thống.",
        difficulty: "Trung bình",
        tags: ["Queue", "Circular queue", "Priority Queue"],
        enTerms: ["queue data structure", "priority queue", "heap"],
      },
      {
        id: "sq6",
        title: "[GeeksForGeeks] Monotonic Stack",
        source: "GFG",
        url: "https://www.geeksforgeeks.org/introduction-to-monotonic-stack/",
        description: "Kỹ thuật Stack đơn điệu tăng/giảm để tìm phần tử lớn/nhỏ hơn gần nhất (Next Greater Element) tối ưu thời gian, ứng dụng cho bài toán Histogram.",
        difficulty: "Nâng cao",
        tags: ["Monotonic Stack", "NGE", "Histogram"],
        enTerms: ["monotonic stack", "next greater element", "nge", "histogram"],
      },
    ],
  },
];

/* ══════════════════════════════════════════════
   MOCK DATA — EXERCISES
══════════════════════════════════════════════ */
export const EX_TOPICS: ExTopic[] = [
  {
    id: "graph",
    title: "Đồ thị (Graph)",
    icon: Network,
    iconColor: "text-emerald-400",
    exercises: [
      { id: "g1", name: "Counting Rooms", source: "CSES", url: "https://cses.fi/problemset/task/1192", difficulty: "Easy", enTerms: ["graph", "bfs", "dfs", "connected components"] },
      { id: "g2", name: "Labyrinth", source: "CSES", url: "https://cses.fi/problemset/task/1193", difficulty: "Easy", enTerms: ["graph", "bfs", "shortest path"] },
      { id: "g3", name: "Building Roads", source: "CSES", url: "https://cses.fi/problemset/task/1666", difficulty: "Medium", enTerms: ["graph", "dfs", "connected components", "mst"] },
      { id: "g4", name: "Message Route", source: "CSES", url: "https://cses.fi/problemset/task/1667", difficulty: "Medium", enTerms: ["graph", "bfs", "shortest path"] },
      { id: "g5", name: "Flight Discount", source: "CSES", url: "https://cses.fi/problemset/task/1195", difficulty: "Hard", enTerms: ["graph", "dijkstra", "shortest path"] },
      { id: "g6", name: "VCOLD - Mạng máy tính", source: "VNOI", url: "https://oj.vnoi.info/problem/vcold", difficulty: "Hard", enTerms: ["graph", "mst", "kruskal", "prim"] },
    ],
  },
  {
    id: "tree",
    title: "Cây (Tree)",
    icon: Trees,
    iconColor: "text-sky-400",
    exercises: [
      { id: "t1", name: "Subordinates", source: "CSES", url: "https://cses.fi/problemset/task/1674", difficulty: "Easy", enTerms: ["tree", "dfs", "dynamic programming on tree"] },
      { id: "t2", name: "Tree Matching", source: "CSES", url: "https://cses.fi/problemset/task/1130", difficulty: "Easy", enTerms: ["tree", "dp", "matching"] },
      { id: "t3", name: "Tree Diameter", source: "CSES", url: "https://cses.fi/problemset/task/1131", difficulty: "Medium", enTerms: ["tree", "diameter", "dfs", "bfs"] },
      { id: "t4", name: "Tree Distances I", source: "CSES", url: "https://cses.fi/problemset/task/1132", difficulty: "Medium", enTerms: ["tree", "dp", "distances"] },
      { id: "t5", name: "Path Queries", source: "CSES", url: "https://cses.fi/problemset/task/1138", difficulty: "Hard", enTerms: ["tree", "segment tree", "heavy light decomposition", "euler tour"] },
      { id: "t6", name: "NKPOLICE - Cảnh sát", source: "VNOI", url: "https://oj.vnoi.info/problem/nkpolice", difficulty: "Hard", enTerms: ["tree", "lca", "lowest common ancestor", "bridges", "articulation points"] },
    ],
  },
  {
    id: "sorting",
    title: "Sắp xếp (Sorting)",
    icon: GitBranch,
    iconColor: "text-violet-400",
    exercises: [
      { id: "s1", name: "Distinct Numbers", source: "CSES", url: "https://cses.fi/problemset/task/1621", difficulty: "Easy", enTerms: ["sorting", "set", "distinct"] },
      { id: "s2", name: "Apartments", source: "CSES", url: "https://cses.fi/problemset/task/1084", difficulty: "Easy", enTerms: ["sorting", "greedy", "two pointers"] },
      { id: "s3", name: "Ferris Wheel", source: "CSES", url: "https://cses.fi/problemset/task/1090", difficulty: "Medium", enTerms: ["sorting", "greedy", "two pointers"] },
      { id: "s4", name: "Concert Tickets", source: "CSES", url: "https://cses.fi/problemset/task/1091", difficulty: "Medium", enTerms: ["sorting", "binary search", "multiset"] },
      { id: "s5", name: "Nested Ranges Check", source: "CSES", url: "https://cses.fi/problemset/task/2168", difficulty: "Hard", enTerms: ["sorting", "intervals", "ranges"] },
      { id: "s6", name: "VOSORT - Sắp xếp", source: "VNOI", url: "https://oj.vnoi.info/problem/vosort", difficulty: "Hard", enTerms: ["sorting", "quick sort", "merge sort"] },
    ],
  },
  {
    id: "searching",
    title: "Tìm kiếm (Searching)",
    icon: Search,
    iconColor: "text-amber-400",
    exercises: [
      { id: "sr1", name: "Factory Machines", source: "CSES", url: "https://cses.fi/problemset/task/1620", difficulty: "Easy", enTerms: ["searching", "binary search", "binary search on answer"] },
      { id: "sr2", name: "Array Division", source: "CSES", url: "https://cses.fi/problemset/task/1085", difficulty: "Easy", enTerms: ["searching", "binary search", "binary search on answer"] },
      { id: "sr3", name: "Reading Books", source: "CSES", url: "https://cses.fi/problemset/task/1631", difficulty: "Medium", enTerms: ["searching", "greedy", "math"] },
      { id: "sr4", name: "Sum of Three Values", source: "CSES", url: "https://cses.fi/problemset/task/1641", difficulty: "Medium", enTerms: ["searching", "two pointers", "3sum"] },
      { id: "sr5", name: "Maximum Subarray Sum II", source: "CSES", url: "https://cses.fi/problemset/task/1644", difficulty: "Hard", enTerms: ["searching", "sliding window", "monotonic queue", "segment tree"] },
      { id: "sr6", name: "VOMAX - Cặp số lớn nhất", source: "VNOI", url: "https://oj.vnoi.info/problem/vomax", difficulty: "Hard", enTerms: ["searching", "binary search", "data structures"] },
    ],
  },
  {
    id: "hashing",
    title: "Bảng băm (Hash Table)",
    icon: Table2,
    iconColor: "text-rose-400",
    exercises: [
      { id: "h1", name: "String Matching", source: "CSES", url: "https://cses.fi/problemset/task/1753", difficulty: "Easy", enTerms: ["hashing", "string matching", "kmp", "rabin karp"] },
      { id: "h2", name: "SUBSTR - Xâu con", source: "VNOI", url: "https://oj.vnoi.info/problem/substr", difficulty: "Easy", enTerms: ["hashing", "string matching", "kmp"] },
      { id: "h3", name: "Finding Borders", source: "CSES", url: "https://cses.fi/problemset/task/1732", difficulty: "Medium", enTerms: ["hashing", "string hashing", "kmp", "z algorithm"] },
      { id: "h4", name: "Minimal Rotation", source: "CSES", url: "https://cses.fi/problemset/task/1110", difficulty: "Medium", enTerms: ["hashing", "string hashing", "lexicographically minimal string rotation"] },
      { id: "h5", name: "Palindrome Queries", source: "CSES", url: "https://cses.fi/problemset/task/2420", difficulty: "Hard", enTerms: ["hashing", "string hashing", "segment tree", "fenwick tree", "palindrome"] },
      { id: "h6", name: "DTKSUB - Đoạn con lặp lại", source: "VNOI", url: "https://oj.vnoi.info/problem/dtksub", difficulty: "Hard", enTerms: ["hashing", "string hashing", "binary search"] },
    ],
  },
  {
    id: "stack-queue",
    title: "Stack & Queue",
    icon: Layers3,
    iconColor: "text-orange-400",
    exercises: [
      { id: "sq1", name: "Nearest Smaller Values", source: "CSES", url: "https://cses.fi/problemset/task/1645", difficulty: "Easy", enTerms: ["stack", "monotonic stack", "nearest smaller element"] },
      { id: "sq2", name: "NKTICK - Mua vé", source: "VNOI", url: "https://oj.vnoi.info/problem/nktick", difficulty: "Easy", enTerms: ["queue", "dp", "dynamic programming"] },
      { id: "sq3", name: "MINK - Quản lý dãy số", source: "VNOI", url: "https://oj.vnoi.info/problem/mink", difficulty: "Medium", enTerms: ["queue", "deque", "monotonic queue", "sliding window"] },
      { id: "sq4", name: "KMIN - Tìm k số nhỏ nhất", source: "VNOI", url: "https://oj.vnoi.info/problem/kmin", difficulty: "Medium", enTerms: ["queue", "priority queue", "heap"] },
      { id: "sq5", name: "C11CAVE - Khám phá hang động", source: "VNOI", url: "https://oj.vnoi.info/problem/c11cave", difficulty: "Hard", enTerms: ["prefix sum", "difference array"] },
      { id: "sq6", name: "QBRECT - Hình chữ nhật 0 1", source: "VNOI", url: "https://oj.vnoi.info/problem/qbrect", difficulty: "Hard", enTerms: ["stack", "monotonic stack", "largest rectangle in histogram"] },
    ],
  },
];

/* ══════════════════════════════════════════════
   MOCK DATA — HOME/KNOWLEDGE
══════════════════════════════════════════════ */
export const HOME_TOPICS: HomeTopic[] = [
  {
    id: "graph",
    title: "Đồ thị (Graph)",
    description: "DFS, BFS, Dijkstra, MST...",
    lessons: ["graph_bfs", "graph_dfs"],
    icon: Network,
    href: "/start#graph",
    enTerms: ["graph", "bfs", "dfs", "dijkstra", "minimum spanning tree", "mst"]
  },
  {
    id: "tree",
    title: "Cây (Tree)",
    description: "Cây nhị phân, Segment Tree, Fenwick...",
    lessons: ["tree_bst", "tree_avl"],
    icon: Trees,
    href: "/start#tree",
    enTerms: ["tree", "binary search tree", "bst", "segment tree", "fenwick tree", "avl tree", "binary tree"]
  },
  {
    id: "sorting",
    title: "Sắp xếp (Sort)",
    description: "Quick Sort, Merge Sort...",
    lessons: ["sort_bubble"],
    icon: GitBranch,
    href: "/start#sort",
    enTerms: ["sort", "sorting", "quick sort", "merge sort", "bubble sort", "heap sort"]
  },
  {
    id: "searching",
    title: "Tìm kiếm (Search)",
    description: "Binary Search, Ternary Search...",
    lessons: ["search_binary"],
    icon: Search,
    href: "/start#search",
    enTerms: ["search", "searching", "binary search", "ternary search", "linear search"]
  },
  {
    id: "hashing",
    title: "Bảng băm (Hash Table)",
    description: "Xử lý chuỗi, Hashing...",
    lessons: ["hash_table"],
    icon: Table2,
    href: "/start#hash-table",
    enTerms: ["hash table", "hashing", "hash map", "string hashing"]
  },
  {
    id: "stack-queue",
    title: "Stack & Queue",
    description: "Cấu trúc dữ liệu tuyến tính...",
    lessons: ["stack", "queue"],
    icon: Layers3,
    href: "/start#stack-queue",
    enTerms: ["stack", "queue", "deque", "monotonic stack", "monotonic queue", "priority queue"]
  }
];

/* ══════════════════════════════════════════════
   GLOBAL SEARCH DATA
══════════════════════════════════════════════ */
export type GlobalSearchItem = {
  id: string;
  type: "Kiến thức" | "Tài liệu" | "Bài tập";
  title: string;
  description: string;
  url: string; // The URL to push via router
  enTerms: string[];
};

// Map all sources into a single flat array
export const GLOBAL_SEARCH_DATA: GlobalSearchItem[] = [
  // 1. Kiến thức
  ...HOME_TOPICS.map((t) => ({
    id: `home_${t.id}`,
    type: "Kiến thức" as const,
    title: t.title,
    description: t.description + " " + t.lessons.join(", "),
    enTerms: t.enTerms || [],
    url: t.href,
  })),
  
  // 2. Tài liệu (Documents)
  ...DOC_TOPICS.flatMap((topic) =>
    topic.items.map((item) => ({
      id: `doc_${item.id}`,
      type: "Tài liệu" as const,
      title: item.title,
      description: `${item.tags.join(", ")} - ${item.description}`,
      enTerms: item.enTerms || [],
      // Redirect to /documents and activate the specific tab
      url: `/documents?tab=${topic.id}`,
    }))
  ),
  
  // 3. Bài tập (Exercises)
  ...EX_TOPICS.flatMap((topic) =>
    topic.exercises.map((ex) => ({
      id: `ex_${ex.id}`,
      type: "Bài tập" as const,
      title: `${ex.name} [${ex.source}]`,
      description: `Độ khó: ${ex.difficulty} - Thuật toán: ${topic.title}`,
      enTerms: ex.enTerms || [],
      // Redirect to /exercises and open the specific accordion
      url: `/exercises?tab=${topic.id}`,
    }))
  ),
];
