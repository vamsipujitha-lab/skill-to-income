// Our own lesson: monotonic stack, next greater element (animated).
window.LESSON = (function () {
  "use strict";
  var H = ANIM.h, S = ANIM.scene, A = [2, 1, 3, 5, 4];
  function M(i, stack, ans, note) { var c = {}; for (var j = 0; j < A.length; j++) c[j] = j < i ? "out" : j === i ? "cur in" : "";
    var a = A.map(function (_, j) { return ans[j] == null ? "?" : ans[j]; }), ac = {}; ans.forEach(function (v, j) { if (v != null) ac[j] = "hit"; });
    return S(H.row(A, { title: "Next greater element for each number", cls: c, x: 30, y: 50 }), H.row(a, { kp: "ans", title: "answer", y: 160, x: 30, idx: false, cls: ac }),
      H.col(stack.map(function (j) { return A[j]; }), { keys: stack.map(String), kp: "s", x: 360, y: 250, w: 80, title: "stack" }), H.note("n", 270, note)); }
  var scenes = [
    M(0, [0], [], "Push 2. No answer yet"),
    M(1, [0, 1], [], "1 is smaller → push. Stack stays decreasing"),
    M(2, [2], [3, 3], "3 is bigger than 1 and 2 → pop both: their answer is 3"),
    M(3, [3], [3, 3, 5], "5 pops 3 → answer for 3 is 5"),
    M(4, [3, 4], [3, 3, 5], "4 is smaller → push"),
    M(5, [], [3, 3, 5, -1, -1], "End: whatever is left has no greater element → -1"),
    M(5, [], [3, 3, 5, -1, -1], "Each item pushed once and popped once → O(n)")
  ];
  scenes[0].line = [6]; scenes[2].line = [4, 5]; scenes[5].line = [7];
  return {
    id: "monotonic-stack", course: "dsa:2:1", topics: { dsa: ["Monotonic stack"] }, scenes: scenes,
    vintro: "The monotonic stack, in one minute. Next greater element.",
    code: ["next_greater(a):", "  ans = [-1] * n; stack = []        # holds indexes", "  for i in range(n):", "    while stack and a[stack[-1]] < a[i]:", "      ans[stack.pop()] = a[i]", "    stack.append(i)", "  return ans                        # leftovers stay -1"],
    en: { title: "Monotonic stack: next greater element", crumb: "Data Structures & Algorithms › Linked lists, stacks and queues › Monotonic stack", codeh: "Pseudocode",
      desc: "A free animated lesson on the monotonic stack: find the next greater element for every number in one pass.",
      end: "Next greater, daily temperatures, stock span and largest rectangle all use this stack. Practise them now.",
      steps: [
        { v: "For each number, find the first bigger number to its right. Start by pushing two onto a stack.", h: "Waiting for a bigger number", t: "c", b: "<p>The stack holds numbers that are still <b>waiting</b> for their next greater element. Push 2.</p>", say: "2 waits." },
        { v: "One is smaller, so it also waits. The stack is always decreasing from bottom to top.", h: "Smaller numbers wait too", t: "t", b: "<p>The stack stays <b>decreasing</b> (monotonic) from bottom to top.</p>", say: "Push 1." },
        { v: "Three is bigger than the top. Pop one and two. Their answer is three.", h: "A bigger number arrives", t: "k", b: "<p>While the top is smaller than the new number, pop it: the new number is its answer. Then push the new number.</p>", say: "1 → 3, 2 → 3." },
        { v: "Five pops three. The answer for three is five.", h: "Pop again", t: "t", b: "<p>5 is bigger than 3, so 3 gets its answer.</p>", say: "3 → 5." },
        { v: "Four is smaller than five, so it waits on top.", h: "Push and wait", t: "t", b: "<p>4 is smaller than 5, so no pop. 4 waits on top of 5.</p>", say: "Push 4." },
        { v: "At the end, anything still waiting has no bigger number. Its answer is minus one.", h: "Leftovers", t: "t", b: "<p>5 and 4 never found a bigger number to their right: <code>-1</code>.</p>", say: "5 → -1, 4 → -1." },
        { v: "Each number is pushed once and popped once. So the whole thing is O of n, instead of O of n squared.", h: "Why it is O(n)", t: "k", b: "<p>Every index is pushed once and popped at most once: <b>O(n)</b>. The brute force checks every pair: O(n²).</p>", note: "Store indexes, not values, so you can fill the answer array and measure distances (daily temperatures).", say: "O(n)." }
      ] }
  };
})();
