// "See it step by step": free visual lessons made by others, linked (never copied) from matching topics.
// Algo Lab by Dilum Sanjaya (byte-sized-algorithms.vercel.app), VisuAlgo by Steven Halim, National University of Singapore (visualgo.net).
// Our own lessons (folder learn/<name>/, written by us) come first as "Our lesson"; then up to two outside links.
const VISUAL={};
(()=>{const AL=s=>["Algo Lab","https://byte-sized-algorithms.vercel.app/#/"+s],VA=s=>["VisuAlgo","https://visualgo.net/en/"+s],OWN=s=>["Our lesson","learn/"+s+"/"];
const add=(course,map)=>Object.entries(map).forEach(([t,l])=>{VISUAL[course+"::"+t]=l});
add("dsa",{
 "Time complexity and Big-O":[OWN("big-o"),AL("big-o")],
 "Space complexity":[AL("memory")],
 "Bit manipulation basics":[AL("bits-and-masks"),VA("bitmask")],
 "Arrays and dynamic arrays":[AL("dynamic-arrays"),VA("array")],
 "Prefix sums":[AL("prefix-sums")],
 "Two pointers":[AL("two-pointers")],
 "Sliding window":[AL("sliding-window")],
 "Kadane's algorithm":[AL("maximum-subarray")],
 "Matrix problems":[AL("matrices")],
 "String basics and patterns":[AL("pattern-matching"),AL("kmp")],
 "Hashing with maps and sets":[AL("hash-tables"),VA("hashtable")],
 "Bubble, selection, insertion sort":[AL("simple-sorts"),VA("sorting")],
 "Merge sort":[AL("merge-sort"),VA("sorting")],
 "Quick sort":[AL("quick-sort"),VA("sorting")],
 "Counting and radix sort":[AL("counting-radix-sort"),VA("sorting")],
 "Binary search":[AL("binary-search")],
 "Binary search on answer":[AL("binary-search-on-answer")],
 "How recursion works":[AL("recursion"),VA("recursion")],
 "Permutations and combinations":[AL("permutations"),AL("subsets")],
 "Backtracking":[AL("n-queens"),AL("maze")],
 "Divide and conquer":[AL("divide-and-conquer")],
 "Singly and doubly linked lists":[AL("linked-lists"),VA("list")],
 "Fast and slow pointers":[AL("fast-slow")],
 "Reversing and merging lists":[AL("reversing-a-list"),AL("merge-sorted-lists")],
 "Stacks":[AL("stacks"),VA("list")],
 "Queues and deques":[AL("queues"),AL("deques")],
 "Monotonic stack":[AL("monotonic-stack")],
 "LRU cache":[AL("lru-cache")],
 "Binary trees":[AL("binary-trees")],
 "Traversals":[AL("tree-traversals")],
 "Binary search trees":[AL("binary-search-trees"),VA("bst")],
 "Lowest common ancestor":[AL("lowest-common-ancestor")],
 "Tries":[AL("tries")],
 "Segment trees and Fenwick trees":[AL("segment-trees"),VA("segmenttree")],
 "Heaps and priority queues":[AL("binary-heaps"),VA("heap")],
 "Top-K problems":[AL("top-k")],
 "Greedy algorithms":[AL("when-greedy-fails")],
 "Interval problems":[AL("interval-scheduling"),AL("merge-intervals")],
 "Huffman coding":[AL("huffman-coding")],
 "Graph basics and representation":[AL("graph-representation"),VA("graphds")],
 "Breadth-first search (BFS)":[AL("breadth-first-search"),VA("dfsbfs")],
 "Depth-first search (DFS)":[AL("depth-first-search"),VA("dfsbfs")],
 "Connected components and islands":[AL("connected-components")],
 "Cycle detection":[AL("cycle-detection")],
 "Topological sort":[AL("topological-sort"),VA("dfsbfs")],
 "Shortest paths":[AL("shortest-paths"),VA("sssp")],
 "Minimum spanning tree":[AL("minimum-spanning-trees"),VA("mst")],
 "Disjoint set union":[AL("union-find"),VA("ufds")],
 "Memoisation and tabulation":[AL("memoization"),AL("tabulation")],
 "2D and grid DP":[AL("grid-paths")],
 "Subsequences and knapsack":[AL("knapsack")],
 "DP on strings":[AL("edit-distance")],
 "Longest increasing subsequence":[AL("longest-increasing-subsequence")]});
add("c",{"Big-O notation":[OWN("big-o"),AL("big-o")],"Linked lists":[AL("linked-lists")],"Stacks and queues":[AL("stacks")],"Hash tables":[AL("hash-tables")],"Binary trees":[AL("binary-trees")],"Pointers":[AL("memory")]});
add("cpp",{"Complexity analysis":[OWN("big-o"),AL("big-o")]});
add("java",{"Big-O":[OWN("big-o"),AL("big-o")]});
add("python",{"Recursion":[AL("recursion")]});
})();
