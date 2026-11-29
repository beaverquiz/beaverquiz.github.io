// BCC Comprehensive Study Guide — 10 Chapters, Beginner → Advanced
window.BEAVER_STUDY_GUIDE = [

  // ═══════════════════════════════════════════════════════
  // CHAPTER 1: BINARY & NUMBER SYSTEMS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 1,
    level: "beginner",
    title: "Binary Numbers — The Language of Computers",
    body: `
      <p>Computers only understand two states: <strong>ON (1)</strong> and <strong>OFF (0)</strong>. Everything — numbers, letters, images, programs — is stored using these two digits. This is called <strong>binary</strong> (base-2).</p>

      <h4>Place Values in Binary</h4>
      <p>Just like decimal (base-10) has place values <code>1, 10, 100, 1000, …</code> (powers of 10), binary has place values that are powers of 2:</p>
      <table class="guide-table">
        <tr><th>Position</th><th>7th</th><th>6th</th><th>5th</th><th>4th</th><th>3rd</th><th>2nd</th><th>1st</th></tr>
        <tr><td><strong>Value</strong></td><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td style="display:none"></td></tr>
        <tr><td><strong>Power</strong></td><td>2⁷</td><td>2⁶</td><td>2⁵</td><td>2⁴</td><td>2³</td><td>2²</td><td>2¹</td><td style="display:none"></td></tr>
      </table>
      <p><em>Note:</em> The rightmost bit is always the 2⁰ = 1 place (not shown above).</p>

      <h4>Converting Binary → Decimal</h4>
      <p>Write out the place values, multiply each bit by its value, then add:</p>
      <div class="worked-example">
        <strong>Example:</strong> Convert <code>10110₂</code> to decimal.<br>
        <code>1×16 + 0×8 + 1×4 + 1×2 + 0×1 = 16 + 4 + 2 = <strong>22</strong></code>
      </div>

      <h4>Converting Decimal → Binary</h4>
      <p>Repeatedly divide by 2, record the remainders from <em>bottom to top</em>:</p>
      <div class="worked-example">
        <strong>Example:</strong> Convert 22 to binary.<br>
        22 ÷ 2 = 11 remainder <strong>0</strong><br>
        11 ÷ 2 = 5 remainder <strong>1</strong><br>
        5 ÷ 2 = 2 remainder <strong>1</strong><br>
        2 ÷ 2 = 1 remainder <strong>0</strong><br>
        1 ÷ 2 = 0 remainder <strong>1</strong><br>
        Read remainders bottom-to-top: <strong>10110₂</strong>
      </div>
    `,
    tip: "Quick check: The sum of all n-bit values is 2ⁿ − 1. So 4 bits can hold numbers 0–15 (15 = 2⁴ − 1). If your answer exceeds this, you've made an error!",
    selfCheck: [
      { q: "What is 1101₂ in decimal?", a: "13 (8 + 4 + 1 = 13)" },
      { q: "What is 19 in binary?", a: "10011₂ (16 + 2 + 1 = 19)" },
      { q: "How many different values can 5 bits represent?", a: "32 values (2⁵ = 32), from 0 to 31" }
    ]
  },

  {
    chapter: 1,
    level: "intermediate",
    title: "Hexadecimal, Octal & Base Conversions",
    body: `
      <p>Hexadecimal (base-16) is used everywhere in computing because it compactly represents binary. Each hex digit = exactly 4 binary bits (a "nibble").</p>

      <h4>Hex Digits: 0–9 and A–F</h4>
      <table class="guide-table">
        <tr><th>Decimal</th><th>Binary</th><th>Hex</th></tr>
        <tr><td>0–9</td><td>0000–1001</td><td>0–9</td></tr>
        <tr><td>10</td><td>1010</td><td>A</td></tr>
        <tr><td>11</td><td>1011</td><td>B</td></tr>
        <tr><td>12</td><td>1100</td><td>C</td></tr>
        <tr><td>13</td><td>1101</td><td>D</td></tr>
        <tr><td>14</td><td>1110</td><td>E</td></tr>
        <tr><td>15</td><td>1111</td><td>F</td></tr>
      </table>

      <h4>Binary ↔ Hex (Group by 4)</h4>
      <div class="worked-example">
        <strong>Example:</strong> Convert <code>10110111₂</code> to hex.<br>
        Group from right: <code>1011 | 0111</code><br>
        1011 = B, 0111 = 7<br>
        Answer: <strong>B7₁₆</strong>
      </div>

      <h4>Octal (Base 8) — Group by 3</h4>
      <div class="worked-example">
        <strong>Example:</strong> Convert <code>10110111₂</code> to octal.<br>
        Group from right: <code>010 | 110 | 111</code><br>
        010 = 2, 110 = 6, 111 = 7<br>
        Answer: <strong>267₈</strong>
      </div>

      <h4>Any Base to Decimal</h4>
      <p>Multiply each digit by (base)^(position) and sum. Position counts from right starting at 0.</p>
      <div class="worked-example">
        <strong>Example:</strong> Convert <code>2A3₁₆</code> to decimal.<br>
        2×256 + 10×16 + 3×1 = 512 + 160 + 3 = <strong>675</strong>
      </div>
    `,
    tip: "In BCC problems, colour codes like #FF8800 are hex. Each pair of digits is one colour channel (R=FF=255, G=88=136, B=00=0).",
    selfCheck: [
      { q: "What is 0xFF in decimal?", a: "255 (15×16 + 15 = 255)" },
      { q: "Convert 10101010₂ to hex.", a: "AA₁₆ (1010=A, 1010=A)" },
      { q: "What is 37₈ in decimal?", a: "31 (3×8 + 7 = 31)" }
    ]
  },

  {
    chapter: 1,
    level: "advanced",
    title: "Balanced Ternary, Parity & Error Detection",
    body: `
      <h4>Balanced Ternary (Base-3 with −1, 0, +1)</h4>
      <p>Standard ternary uses digits 0, 1, 2. <em>Balanced</em> ternary uses −1 (written T), 0, and +1. It's the basis of the classic <strong>balance scale puzzle</strong>.</p>
      <p>Weights available: 1, 3, 9, 27, 81, … (powers of 3). With these on a 2-pan balance:</p>
      <ul>
        <li>Put a weight on the <strong>same side</strong> as the object = effectively <strong>subtracts</strong> that weight</li>
        <li>Put a weight on the <strong>opposite side</strong> = adds that weight</li>
        <li>Leave a weight <strong>off</strong> = contributes 0</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> Can you weigh 11 kg using weights 1, 3, 9, 27?<br>
        Yes: 9 + 3 − 1 = 11. Place the 9 and 3 on the right (opposite), 1 on the left (same side as object).
      </div>

      <h4>Parity Bits</h4>
      <p>A <strong>parity bit</strong> is added to a binary message so the total number of 1s is always even (even parity) or always odd (odd parity). Used to detect single-bit transmission errors.</p>
      <div class="worked-example">
        <strong>Example:</strong> Message = 1011. Count of 1s = 3 (odd).<br>
        Even parity bit = 1 → Transmitted: 10111<br>
        If receiver gets 10101 (flipped bit), count = 3 (odd) ≠ even → <strong>Error detected!</strong>
      </div>

      <h4>Checksum & Grid Parity</h4>
      <p>In a 2D grid of bits, each row and column has its own parity bit. This lets you detect <em>and locate</em> a single flipped bit (the error is at the row + column whose parity is wrong).</p>
      <div class="worked-example">
        <strong>Example:</strong> Row 3 parity fails, Column 2 parity fails → flipped bit is at row 3, column 2.
      </div>
    `,
    tip: "In BCC puzzles, the balance scale is almost always about balanced ternary. With k weights (1, 3, 9, …, 3^(k−1)), you can weigh any integer from 1 to (3^k − 1)/2.",
    selfCheck: [
      { q: "With weights 1, 3, 9, can you weigh all integers 1–13?", a: "Yes! 1, 2=3−1, 3, 4=3+1, 5=9−3−1, 6=9−3, 7=9−3+1, 8=9−1, 9, 10=9+1, 11=9+3−1, 12=9+3, 13=9+3+1" },
      { q: "Message 1100 with even parity — what is the parity bit?", a: "0 (count of 1s = 2, already even)" },
      { q: "If you have 4 weights that are powers of 3, what is the heaviest object you can weigh?", a: "40 kg — (3⁴ − 1)/2 = (81−1)/2 = 40" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 2: DATA STRUCTURES
  // ═══════════════════════════════════════════════════════
  {
    chapter: 2,
    level: "beginner",
    title: "Arrays, Lists & How Data Is Stored",
    body: `
      <p>An <strong>array</strong> is the most fundamental data structure: a fixed-length, ordered list of items stored in consecutive memory slots.</p>

      <h4>Key Properties</h4>
      <ul>
        <li><strong>Indexing:</strong> Items are accessed by position. Most languages use 0-based indexing: first item is index 0, last is index n−1.</li>
        <li><strong>Random access:</strong> You can jump directly to any position in constant time.</li>
        <li><strong>Fixed size:</strong> Traditional arrays don't grow or shrink.</li>
      </ul>

      <h4>2D Arrays (Grids)</h4>
      <p>A grid is a 2D array: an array of arrays. Access with [row][col]. Rows go top-to-bottom, columns go left-to-right.</p>
      <div class="worked-example">
        <strong>Example:</strong> In a 4×4 grid, what is at position [1][2]?<br>
        Row 1 = second row (0-indexed), Column 2 = third column.<br>
        Always note whether the problem uses 0-based or 1-based indexing!
      </div>

      <h4>Strings as Arrays of Characters</h4>
      <p>A string like "HELLO" is really an array: ['H','E','L','L','O']. Reversing, slicing, and comparing strings all work like array operations.</p>

      <div class="worked-example">
        <strong>Example:</strong> Reverse "BEAVER".<br>
        Original: B-E-A-V-E-R (indices 0–5)<br>
        Reversed: R-E-V-A-E-B
      </div>
    `,
    tip: "Watch for off-by-one errors! If a problem says 'the 3rd item' it usually means index 2 (0-based). Always clarify the indexing convention from the problem statement.",
    selfCheck: [
      { q: "An array has 10 items (0-indexed). What is the index of the last item?", a: "9 (indices 0 through 9)" },
      { q: "In a 5×5 grid (1-indexed), what cell is at row 3, col 4?", a: "Third row down, fourth column across" },
      { q: "What is the 4th character (1-indexed) of 'COMPUTING'?", a: "P (C=1, O=2, M=3, P=4)" }
    ]
  },

  {
    chapter: 2,
    level: "intermediate",
    title: "Stacks (LIFO), Queues (FIFO) & Deques",
    body: `
      <h4>Stack — Last In, First Out (LIFO)</h4>
      <p>Think of a stack of plates. You can only add or remove from the <strong>top</strong>.</p>
      <ul>
        <li><strong>Push:</strong> Add an item to the top</li>
        <li><strong>Pop:</strong> Remove the top item</li>
        <li><strong>Peek/Top:</strong> Look at the top without removing</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> Push A, B, C. Pop twice. What remains?<br>
        Stack after pushes: [A, B, C] (C on top)<br>
        Pop C → [A, B]<br>
        Pop B → [A]<br>
        Remaining: <strong>A</strong>
      </div>
      <p><strong>Real uses:</strong> Browser Back button, Undo/Redo, function call stack, bracket matching.</p>

      <h4>Queue — First In, First Out (FIFO)</h4>
      <p>Think of a lineup at a store. First person in line is first served.</p>
      <ul>
        <li><strong>Enqueue:</strong> Add to the back</li>
        <li><strong>Dequeue:</strong> Remove from the front</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> Enqueue 1, 2, 3. Dequeue twice. What remains?<br>
        Queue: [1, 2, 3] (1 at front)<br>
        Dequeue 1 → [2, 3]<br>
        Dequeue 2 → [3]<br>
        Remaining: <strong>3</strong>
      </div>

      <h4>Deque (Double-Ended Queue)</h4>
      <p>Supports adding/removing from <em>both</em> ends. Combines features of stack and queue.</p>

      <h4>BCC Contest Patterns</h4>
      <ul>
        <li><strong>Parking lot (single lane):</strong> Cars parked nose-in = stack. First car in is last car out.</li>
        <li><strong>Layered images:</strong> Last drawn layer is on top (stack). To reveal a layer underneath, you must remove all layers above it first.</li>
        <li><strong>Undo button:</strong> Undoes the most recent action first = stack.</li>
        <li><strong>Conveyor belt:</strong> First item placed is first to arrive = queue.</li>
      </ul>
    `,
    tip: "In BCC layering puzzles, work backwards! The topmost visible item was the LAST one placed. Cross off items from the top as you identify them.",
    selfCheck: [
      { q: "You push: 5, 3, 7, 1. Then pop twice. What is the new top?", a: "3 (pushed 5→3→7→1, popped 1 then 7, now 3 is on top)" },
      { q: "5 people join a queue in order: Alice, Bob, Carol, Dave, Eve. After 2 leave, who is next?", a: "Carol (Alice and Bob left first)" },
      { q: "A single-lane parking lot has cars A, B, C (A drove in first). Which car must leave first?", a: "C (last in, first out — stack behaviour)" }
    ]
  },

  {
    chapter: 2,
    level: "advanced",
    title: "Trees & Binary Trees",
    body: `
      <h4>What Is a Tree?</h4>
      <p>A <strong>tree</strong> is a connected graph with no cycles. It has one special node called the <strong>root</strong>, and every other node has exactly one parent. Nodes with no children are called <strong>leaves</strong>.</p>

      <h4>Key Tree Vocabulary</h4>
      <ul>
        <li><strong>Root:</strong> Top node (no parent)</li>
        <li><strong>Leaf:</strong> Node with no children</li>
        <li><strong>Depth / Level:</strong> Distance from root (root is depth 0)</li>
        <li><strong>Height:</strong> Maximum depth of any leaf</li>
        <li><strong>Subtree:</strong> A node and all its descendants</li>
        <li><strong>Parent / Child / Sibling:</strong> Relative positions in the tree</li>
      </ul>

      <h4>Binary Trees</h4>
      <p>Each node has <strong>at most 2 children</strong> (left and right).</p>
      <div class="worked-example">
        <strong>Counting nodes at each level of a perfect binary tree:</strong><br>
        Level 0: 1 node (root)<br>
        Level 1: 2 nodes<br>
        Level 2: 4 nodes<br>
        Level k: 2ᵏ nodes<br>
        Total nodes in a perfect binary tree of height h: <strong>2^(h+1) − 1</strong>
      </div>

      <h4>Tree Traversals</h4>
      <ul>
        <li><strong>Pre-order:</strong> Root → Left → Right (useful for copying a tree)</li>
        <li><strong>In-order:</strong> Left → Root → Right (gives sorted order for a Binary Search Tree)</li>
        <li><strong>Post-order:</strong> Left → Right → Root (useful for deleting a tree)</li>
        <li><strong>Level-order (BFS):</strong> Visit level by level, left to right</li>
      </ul>
      <div class="worked-example">
        <strong>Example tree:</strong> Root=A, A's children: B(left), C(right), B's children: D, E<br>
        Pre-order: A, B, D, E, C<br>
        In-order: D, B, E, A, C<br>
        Post-order: D, E, B, C, A
      </div>
    `,
    tip: "In BCC problems with 'decision trees' or 'question trees', a perfect binary tree of height h can classify 2^h different outcomes. If you need to distinguish 100 outcomes, you need height ≥ 7 (since 2⁷ = 128 ≥ 100).",
    selfCheck: [
      { q: "A perfect binary tree has height 4. How many leaves does it have?", a: "16 (2⁴ = 16 leaves at the bottom level)" },
      { q: "In-order traversal of a BST gives what property?", a: "The values come out in sorted (ascending) order" },
      { q: "A tree has 7 nodes total. How many edges does it have?", a: "6 (a tree with n nodes always has n−1 edges)" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 3: ALGORITHMS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 3,
    level: "beginner",
    title: "Sorting Algorithms — Bubble, Selection & Insertion",
    body: `
      <p>Sorting is one of the most fundamental tasks in computing. BCC tests your ability to trace through sorting algorithms step by step.</p>

      <h4>Bubble Sort</h4>
      <p>Repeatedly compare adjacent pairs; swap if out of order. After each full pass, the largest unsorted element "bubbles" to its correct position.</p>
      <div class="worked-example">
        <strong>Example:</strong> Sort [5, 3, 8, 1] with bubble sort.<br>
        Pass 1: [3,5,8,1] → [3,5,8,1] → [3,5,1,8] → <strong>8 in place</strong><br>
        Pass 2: [3,5,1,8] → [3,1,5,8] → <strong>5 in place</strong><br>
        Pass 3: [1,3,5,8] → <strong>done</strong>
      </div>
      <p>Worst case: O(n²) comparisons. Best case (already sorted): O(n).</p>

      <h4>Selection Sort</h4>
      <p>Find the minimum element in the unsorted portion, swap it to the front.</p>
      <div class="worked-example">
        <strong>Example:</strong> Sort [5, 3, 8, 1].<br>
        Find min (1), swap with position 0: [<strong>1</strong>, 3, 8, 5]<br>
        Find min of [3,8,5] (3), already in place: [1, <strong>3</strong>, 8, 5]<br>
        Find min of [8,5] (5), swap: [1, 3, <strong>5</strong>, 8]<br>
        Done: [1, 3, 5, 8]
      </div>
      <p>Always O(n²) comparisons — doesn't benefit from partially sorted data.</p>

      <h4>Insertion Sort</h4>
      <p>Build the sorted list one item at a time by inserting each new item into its correct position.</p>
      <div class="worked-example">
        <strong>Example:</strong> Sort [5, 3, 8, 1].<br>
        [5] | insert 3 → [3, 5]<br>
        [3, 5] | insert 8 → [3, 5, 8]<br>
        [3, 5, 8] | insert 1 → [1, 3, 5, 8]
      </div>
      <p>Best case (already sorted): O(n). Great for small or nearly-sorted lists.</p>
    `,
    tip: "BCC questions often ask HOW MANY swaps or comparisons are needed. Count carefully by tracing step-by-step, not by estimating.",
    selfCheck: [
      { q: "How many swaps does bubble sort need for [4, 3, 2, 1]?", a: "6 swaps (each pair must be swapped: (4,3), (4,2), (4,1), (3,2), (3,1), (2,1))" },
      { q: "In selection sort on [7, 2, 5, 1, 4], what is in position 0 after 2 passes?", a: "After pass 1: 1 is in position 0. After pass 2: 2 is in position 1. Position 0 stays as 1." },
      { q: "Which sort is best for a nearly-sorted list?", a: "Insertion sort — almost no swaps needed when data is nearly sorted" }
    ]
  },

  {
    chapter: 3,
    level: "intermediate",
    title: "Binary Search & Divide and Conquer",
    body: `
      <h4>Binary Search</h4>
      <p>Efficiently finds a target in a <em>sorted</em> array by halving the search space each step.</p>
      <ol>
        <li>Look at the <strong>middle</strong> element</li>
        <li>If it equals the target → found!</li>
        <li>If target is smaller → search the left half</li>
        <li>If target is larger → search the right half</li>
        <li>Repeat until found or no items remain</li>
      </ol>
      <div class="worked-example">
        <strong>Example:</strong> Find 7 in [1, 3, 5, 7, 9, 11, 13].<br>
        Step 1: Middle = index 3 = 7. <strong>Found!</strong> (lucky — 1 step)<br><br>
        <strong>Worst case example:</strong> Find 1 in [1, 3, 5, 7, 9, 11, 13].<br>
        Step 1: Middle = 7. 1 &lt; 7 → search [1, 3, 5]<br>
        Step 2: Middle = 3. 1 &lt; 3 → search [1]<br>
        Step 3: Middle = 1. <strong>Found!</strong> (3 steps for 7 items)
      </div>
      <p>Maximum steps for n items = ⌈log₂(n)⌉. For 7 items: ⌈log₂(7)⌉ = 3.</p>

      <h4>How Many Steps? (Quick Formula)</h4>
      <table class="guide-table">
        <tr><th>Items (n)</th><th>Max steps</th></tr>
        <tr><td>2–2</td><td>1</td></tr>
        <tr><td>3–4</td><td>2</td></tr>
        <tr><td>5–8</td><td>3</td></tr>
        <tr><td>9–16</td><td>4</td></tr>
        <tr><td>17–32</td><td>5</td></tr>
        <tr><td>33–64</td><td>6</td></tr>
        <tr><td>65–128</td><td>7</td></tr>
      </table>

      <h4>Divide and Conquer</h4>
      <p>Many algorithms (merge sort, quicksort, binary search) use divide and conquer: split the problem in half, solve each half recursively, combine results.</p>
    `,
    tip: "BCC puzzles often disguise binary search as 'weighing with a balance scale' or 'guessing a number with yes/no questions'. Each question that cuts the possibilities in half is a binary search step!",
    selfCheck: [
      { q: "What is the maximum number of steps to find a value in a sorted list of 100 items?", a: "7 steps (2⁶ = 64 < 100 ≤ 128 = 2⁷)" },
      { q: "If you can ask yes/no questions to find a secret number 1–64, how many questions do you need?", a: "6 questions (binary search on 64 items needs log₂(64) = 6 steps)" },
      { q: "Binary search requires the array to be what?", a: "Sorted — binary search only works on sorted data!" }
    ]
  },

  {
    chapter: 3,
    level: "advanced",
    title: "Recursion — Functions That Call Themselves",
    body: `
      <p><strong>Recursion</strong> is when a function solves a problem by calling a smaller version of itself. Every recursive function needs:</p>
      <ol>
        <li><strong>Base case:</strong> The simplest case that returns a direct answer (no more recursion)</li>
        <li><strong>Recursive case:</strong> Breaks the problem into smaller subproblems</li>
      </ol>

      <h4>Classic Example: Factorial</h4>
      <div class="worked-example">
        <strong>factorial(n) = n × factorial(n−1)</strong><br>
        Base case: factorial(0) = 1<br><br>
        Trace factorial(4):<br>
        factorial(4) = 4 × factorial(3)<br>
        factorial(3) = 3 × factorial(2)<br>
        factorial(2) = 2 × factorial(1)<br>
        factorial(1) = 1 × factorial(0)<br>
        factorial(0) = <strong>1</strong> (base case)<br>
        Unwinding: 1×1=1, 2×1=2, 3×2=6, 4×6=<strong>24</strong>
      </div>

      <h4>Fibonacci Sequence</h4>
      <p>F(0)=0, F(1)=1, F(n) = F(n−1) + F(n−2)</p>
      <p>Sequence: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, ...</p>
      <div class="worked-example">
        <strong>Example:</strong> F(7) = ?<br>
        F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8, F(7) = F(6)+F(5) = 8+5 = <strong>13</strong>
      </div>

      <h4>Quadtree Recursion (BCC Favourite)</h4>
      <p>A quadtree splits a 2D image into 4 quadrants recursively:</p>
      <ul>
        <li>If a quadrant is all one colour → record the colour (W or B), stop</li>
        <li>Otherwise → split into 4 smaller quadrants, recurse on each</li>
        <li>Standard order: top-left, top-right, bottom-left, bottom-right</li>
      </ul>
      <div class="worked-example">
        <strong>Tip:</strong> When reading a quadtree code like "X W B X W W B B W", parse it as a tree: X means "has 4 children". Read left-to-right, filling children before moving to next X's children.
      </div>
    `,
    tip: "To trace recursion, draw a call stack on paper. Each recursive call 'pauses' the current computation. Results come back in reverse order — last call returns first (LIFO = stack!).",
    selfCheck: [
      { q: "What is F(10) in the Fibonacci sequence?", a: "55 (the sequence: 0,1,1,2,3,5,8,13,21,34,55)" },
      { q: "What is factorial(5)?", a: "120 (5×4×3×2×1 = 120)" },
      { q: "If a 4×4 image has the top-left 2×2 quadrant all black and the rest all white, what is its quadtree code?", a: "X B W W W (X = mixed, B = top-left all black, W = top-right all white, W = bottom-left all white, W = bottom-right all white)" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 4: GRAPHS & NETWORKS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 4,
    level: "beginner",
    title: "Graphs — Nodes, Edges & Paths",
    body: `
      <p>A <strong>graph</strong> is a collection of <strong>nodes (vertices)</strong> connected by <strong>edges (links)</strong>. Graphs model almost everything: maps, social networks, the internet, electrical circuits, and more.</p>

      <h4>Types of Graphs</h4>
      <ul>
        <li><strong>Undirected graph:</strong> Edges have no direction — you can go either way (like a two-way road)</li>
        <li><strong>Directed graph (digraph):</strong> Edges have direction — arrows (like a one-way street)</li>
        <li><strong>Weighted graph:</strong> Each edge has a number (cost, distance, time)</li>
        <li><strong>Tree:</strong> A connected graph with no cycles and exactly n−1 edges for n nodes</li>
      </ul>

      <h4>Key Graph Terms</h4>
      <ul>
        <li><strong>Degree:</strong> Number of edges connected to a node</li>
        <li><strong>Path:</strong> A sequence of nodes connected by edges (no repeated nodes)</li>
        <li><strong>Cycle:</strong> A path that starts and ends at the same node</li>
        <li><strong>Connected graph:</strong> Every node can reach every other node</li>
        <li><strong>Adjacent:</strong> Two nodes connected by an edge</li>
      </ul>

      <div class="worked-example">
        <strong>Example:</strong> In a graph with 5 nodes and 4 edges forming a path (A-B-C-D-E):<br>
        Degree of A = 1 (only connected to B)<br>
        Degree of C = 2 (connected to B and D)<br>
        Path from A to E: A→B→C→D→E (length 4)
      </div>
    `,
    tip: "The sum of all degrees in any graph always equals 2 × (number of edges). This is called the Handshaking Lemma — very useful for checking your work!",
    selfCheck: [
      { q: "A graph has 6 edges. What is the sum of all node degrees?", a: "12 (sum of degrees = 2 × edges = 2 × 6 = 12)" },
      { q: "What makes a graph a tree?", a: "Connected, no cycles, and exactly n−1 edges for n nodes" },
      { q: "Can a directed graph have a path from A to B but NOT from B to A?", a: "Yes! In a directed graph, edges are one-way arrows" }
    ]
  },

  {
    chapter: 4,
    level: "intermediate",
    title: "BFS, DFS & Shortest Paths",
    body: `
      <h4>Breadth-First Search (BFS)</h4>
      <p>Explores nodes level by level, like ripples spreading from a stone in water. Uses a <strong>queue</strong>.</p>
      <ol>
        <li>Start: add source node to queue, mark distance = 0</li>
        <li>Dequeue a node, add all its unvisited neighbours to the queue with distance + 1</li>
        <li>Repeat until queue is empty</li>
      </ol>
      <div class="worked-example">
        <strong>Example:</strong> Find minimum days for news to spread from A.<br>
        Graph: A→B, A→C, B→D, C→D, D→E<br>
        Day 0: A<br>
        Day 1: B, C (neighbours of A)<br>
        Day 2: D (neighbour of B and C, first time reached)<br>
        Day 3: E (neighbour of D)<br>
        Answer: E is reached after <strong>3 days</strong>
      </div>

      <h4>Depth-First Search (DFS)</h4>
      <p>Explores as deep as possible before backtracking. Uses a <strong>stack</strong> (or recursion).</p>
      <div class="worked-example">
        <strong>DFS vs BFS:</strong> BFS finds the SHORTEST path in unweighted graphs. DFS finds A path (not necessarily shortest) but uses less memory.
      </div>

      <h4>Dijkstra's Algorithm (Weighted Shortest Path)</h4>
      <p>For graphs with weighted edges, finds the minimum-cost path from source to all nodes.</p>
      <ol>
        <li>Assign distance 0 to source, ∞ to all others</li>
        <li>Always pick the unvisited node with the smallest known distance</li>
        <li>Update distances to its neighbours if a shorter path is found</li>
        <li>Repeat until all nodes are visited</li>
      </ol>
    `,
    tip: "BFS is your go-to for 'minimum number of steps/days/hops' in unweighted graphs. If edges have different weights (times, costs), use Dijkstra's algorithm instead.",
    selfCheck: [
      { q: "What data structure does BFS use?", a: "A queue (FIFO)" },
      { q: "What data structure does DFS use?", a: "A stack (LIFO) or recursion" },
      { q: "BFS from node A in graph A-B-C-D (linear path). What is the BFS order?", a: "A, B, C, D (level by level = same as the path order here)" }
    ]
  },

  {
    chapter: 4,
    level: "advanced",
    title: "Flow Networks, DAGs & Euler Paths",
    body: `
      <h4>Flow Conservation</h4>
      <p>In a flow network (like water through pipes), the total flow <strong>in</strong> to any middle node equals the total flow <strong>out</strong>. Only the source has net outflow; only the sink has net inflow.</p>
      <div class="worked-example">
        <strong>Example:</strong> Node X receives 5 units from A and 3 from B. It sends 4 to C. How much to D?<br>
        In = 5 + 3 = 8. Out = 4 + ? = 8. So D receives <strong>4 units</strong>.
      </div>

      <h4>DAGs (Directed Acyclic Graphs)</h4>
      <p>A directed graph with no cycles. Great for modeling dependencies and counting paths.</p>
      <div class="worked-example">
        <strong>Counting paths in a DAG:</strong><br>
        Process nodes in topological order. For each node, paths to it = sum of paths to all its predecessors.<br>
        Start node has 1 path (itself).<br>
        <strong>Example:</strong> A→B, A→C, B→D, C→D<br>
        paths(A)=1, paths(B)=1, paths(C)=1, paths(D)=paths(B)+paths(C)=<strong>2</strong>
      </div>

      <h4>Euler Path & Circuit</h4>
      <ul>
        <li><strong>Euler Path:</strong> A path that uses every edge exactly once (like the Königsberg Bridge problem)</li>
        <li>An Euler path exists when exactly <strong>0 or 2</strong> nodes have odd degree</li>
        <li>An <strong>Euler Circuit</strong> (starts and ends at same node) exists when <strong>all</strong> nodes have even degree</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> Can you trace a figure-8 shape without lifting your pen?<br>
        The crossing point has degree 4 (even). All other points have degree 2 (even). → <strong>Yes, Euler circuit exists!</strong>
      </div>
    `,
    tip: "In BCC problems about robots tracing paths or drawing shapes without retracing, check the degree of each node. Odd-degree nodes are where you must start or end.",
    selfCheck: [
      { q: "A flow node receives 7 and 4 units, and sends out 3 and 5 units to others. How much is on the third outgoing edge?", a: "3 (total in = 11, outgoing so far = 3+5=8, so third edge carries 11−8 = 3)" },
      { q: "How many Euler paths can a graph have if it has exactly 2 odd-degree nodes?", a: "At least one — it must start at one odd-degree node and end at the other" },
      { q: "What is topological ordering of a DAG used for?", a: "Processing nodes in dependency order — a node only appears after all its prerequisites" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 5: LOGIC & BOOLEAN ALGEBRA
  // ═══════════════════════════════════════════════════════
  {
    chapter: 5,
    level: "beginner",
    title: "Logic Gates & Truth Tables",
    body: `
      <p>Logic gates are the building blocks of all digital circuits. They take binary inputs (0 or 1 = False or True) and produce a binary output.</p>

      <h4>The Basic Gates</h4>
      <table class="guide-table">
        <tr><th>Gate</th><th>Symbol</th><th>Rule</th><th>Output is 1 when...</th></tr>
        <tr><td><strong>AND</strong></td><td>∧</td><td>A AND B</td><td>Both A and B are 1</td></tr>
        <tr><td><strong>OR</strong></td><td>∨</td><td>A OR B</td><td>At least one of A, B is 1</td></tr>
        <tr><td><strong>NOT</strong></td><td>¬</td><td>NOT A</td><td>A is 0 (flips the input)</td></tr>
        <tr><td><strong>NAND</strong></td><td></td><td>NOT(A AND B)</td><td>Not both inputs are 1</td></tr>
        <tr><td><strong>NOR</strong></td><td></td><td>NOT(A OR B)</td><td>Both inputs are 0</td></tr>
        <tr><td><strong>XOR</strong></td><td>⊕</td><td>A XOR B</td><td>Exactly one of A, B is 1</td></tr>
        <tr><td><strong>XNOR</strong></td><td></td><td>NOT(A XOR B)</td><td>Both inputs are same (both 0 or both 1)</td></tr>
      </table>

      <h4>Full Truth Table for AND, OR, XOR</h4>
      <table class="guide-table">
        <tr><th>A</th><th>B</th><th>AND</th><th>OR</th><th>XOR</th></tr>
        <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td></tr>
        <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr>
        <tr><td>1</td><td>1</td><td>1</td><td>1</td><td>0</td></tr>
      </table>
      <div class="worked-example">
        <strong>Example:</strong> Evaluate (A AND B) OR (NOT C) for A=1, B=0, C=0.<br>
        A AND B = 1 AND 0 = 0<br>
        NOT C = NOT 0 = 1<br>
        0 OR 1 = <strong>1</strong>
      </div>
    `,
    tip: "Memory trick: AND is like multiplication (1×1=1, anything×0=0). OR is like addition capped at 1 (0+0=0, anything else ≥ 1). XOR is addition without carrying (1+1=0 in XOR).",
    selfCheck: [
      { q: "What is (1 AND 0) OR (1 XOR 1)?", a: "0 (AND gives 0; XOR gives 0; 0 OR 0 = 0)" },
      { q: "What is NOT(1 AND 1)?", a: "0 (1 AND 1 = 1, NOT 1 = 0)" },
      { q: "XOR gate: input A=1, B=1. Output?", a: "0 (XOR is 1 only when inputs DIFFER)" }
    ]
  },

  {
    chapter: 5,
    level: "intermediate",
    title: "Boolean Algebra & Logical Implications",
    body: `
      <h4>Boolean Laws (Simplification Rules)</h4>
      <table class="guide-table">
        <tr><th>Law</th><th>AND form</th><th>OR form</th></tr>
        <tr><td>Identity</td><td>A AND 1 = A</td><td>A OR 0 = A</td></tr>
        <tr><td>Annihilation</td><td>A AND 0 = 0</td><td>A OR 1 = 1</td></tr>
        <tr><td>Idempotent</td><td>A AND A = A</td><td>A OR A = A</td></tr>
        <tr><td>Complement</td><td>A AND (NOT A) = 0</td><td>A OR (NOT A) = 1</td></tr>
        <tr><td>Double Neg.</td><td>NOT(NOT A) = A</td><td>—</td></tr>
        <tr><td>Commutative</td><td>A AND B = B AND A</td><td>A OR B = B OR A</td></tr>
        <tr><td>De Morgan's</td><td>NOT(A AND B) = (NOT A) OR (NOT B)</td><td>NOT(A OR B) = (NOT A) AND (NOT B)</td></tr>
      </table>

      <h4>De Morgan's Laws (Extremely Important)</h4>
      <p>"Break the bar, change the operator":</p>
      <ul>
        <li>NOT(A AND B) = (NOT A) OR (NOT B)</li>
        <li>NOT(A OR B) = (NOT A) AND (NOT B)</li>
      </ul>

      <h4>Logical Implication (If → Then)</h4>
      <p>"If P, then Q" (written P → Q) is false ONLY when P is true and Q is false.</p>
      <table class="guide-table">
        <tr><th>P</th><th>Q</th><th>P → Q</th></tr>
        <tr><td>0</td><td>0</td><td>1 (vacuously true)</td></tr>
        <tr><td>0</td><td>1</td><td>1 (vacuously true)</td></tr>
        <tr><td>1</td><td>0</td><td><strong>0 (FALSE!)</strong></td></tr>
        <tr><td>1</td><td>1</td><td>1</td></tr>
      </table>
      <div class="worked-example">
        <strong>Example:</strong> "If it rains, I carry an umbrella." If it doesn't rain (P=0), the statement is always TRUE regardless of umbrella.
      </div>
    `,
    tip: "In BCC rule-deduction puzzles: a rule is VIOLATED only when the condition is true but the conclusion is false. If the condition is false, the rule is automatically satisfied — don't be tricked!",
    selfCheck: [
      { q: "Simplify: NOT(A OR B) using De Morgan's.", a: "(NOT A) AND (NOT B)" },
      { q: "Is 'If P then Q' true when P is false and Q is false?", a: "YES — when P is false, the implication is vacuously true regardless of Q" },
      { q: "Simplify: A AND (A OR B)", a: "A (by absorption law: A AND (A OR B) = A)" }
    ]
  },

  {
    chapter: 5,
    level: "advanced",
    title: "Invariants, Proof by Contradiction & Pigeonhole",
    body: `
      <h4>Invariants</h4>
      <p>An <strong>invariant</strong> is a property that never changes throughout a process. Finding invariants is a powerful problem-solving technique.</p>
      <div class="worked-example">
        <strong>Example:</strong> You have a chessboard with some squares removed. Can you tile it with dominoes (each covering 2 adjacent squares)?<br>
        Invariant: Each domino covers exactly 1 black and 1 white square. So for a valid tiling, you need equal numbers of black and white squares.
      </div>

      <h4>Parity Invariant</h4>
      <p>Parity (odd/even) is a common invariant. If each step changes parity in a predictable way, you can determine whether a goal state is reachable.</p>
      <div class="worked-example">
        <strong>Example:</strong> Start with 15 coins, all tails up. Each move flips exactly 3 coins. Can all coins end up heads up?<br>
        Each move changes the number of tails by an odd amount (−3, −1, +1, or +3). Start: 15 tails (odd). Each step changes by odd → odd stays odd. End goal: 0 tails (even). <strong>Impossible!</strong>
      </div>

      <h4>Pigeonhole Principle</h4>
      <p>If n+1 items are placed into n boxes, at least one box must contain 2 or more items.</p>
      <div class="worked-example">
        <strong>Example:</strong> In a class of 13 students, prove at least 2 share the same birth month.<br>
        12 months (boxes), 13 students (items). By pigeonhole, at least one month has ≥ 2 students.
      </div>
      <div class="worked-example">
        <strong>Generalized Pigeonhole:</strong> If n items go into k boxes, at least one box has ⌈n/k⌉ items.<br>
        50 socks in 7 colours → at least ⌈50/7⌉ = ⌈7.14⌉ = <strong>8 socks</strong> of the same colour.
      </div>
    `,
    tip: "In BCC problems, ask yourself: 'Is there an invariant here?' Common invariants are parity (odd/even), colour (black/white), sum, and direction. If a goal state violates the invariant, it's IMPOSSIBLE.",
    selfCheck: [
      { q: "In a drawer with 10 red and 10 blue socks, how many socks must you pull out to guarantee a matching pair?", a: "3 socks (pigeonhole: 2 colours, so after 3 picks, at least 2 must match)" },
      { q: "Start with number 1. Each step, multiply by 3 or add 2. Can you ever reach an even number starting from 1?", a: "Yes — 1 is odd; +2 makes 3 (odd); ×3 makes 9 (odd); +2 makes 11 (odd)... Actually 1+2=3, 3+2=5, 5+2=7... multiply odd by 3 = odd. Add 2 to odd = odd. So all reachable numbers are ODD. Never even!" },
      { q: "23 students pick a favourite number from 1 to 11. What is guaranteed?", a: "At least ⌈23/11⌉ = 3 students share the same favourite number" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 6: CRYPTOGRAPHY & ENCODING
  // ═══════════════════════════════════════════════════════
  {
    chapter: 6,
    level: "beginner",
    title: "Caesar Cipher & Substitution Ciphers",
    body: `
      <p>Cryptography is the science of encoding messages so only intended recipients can read them. The <strong>Caesar cipher</strong> is one of the oldest — Julius Caesar used it!</p>

      <h4>Caesar Cipher</h4>
      <p>Shift every letter by a fixed amount (the key). With key=3: A→D, B→E, ..., X→A, Y→B, Z→C.</p>
      <div class="worked-example">
        <strong>Encrypt "HELLO" with key=3:</strong><br>
        H(7) + 3 = 10 = K<br>
        E(4) + 3 = 7 = H<br>
        L(11) + 3 = 14 = O<br>
        L(11) + 3 = 14 = O<br>
        O(14) + 3 = 17 = R<br>
        Encrypted: <strong>KHOOR</strong>
      </div>
      <div class="worked-example">
        <strong>Decrypt "KHOOR" with key=3:</strong><br>
        Subtract 3 from each letter. K→H, H→E, O→L, O→L, R→O = <strong>HELLO</strong>
      </div>

      <h4>Wrapping Around (Modulo)</h4>
      <p>Letters wrap around: Z with key=3 → C. Use modulo 26 arithmetic.</p>
      <p>Formula: encrypted = (original_position + key) mod 26 (where A=0, B=1, ..., Z=25)</p>

      <h4>ROT13 — Special Caesar Cipher</h4>
      <p>Key=13. Applying ROT13 twice returns the original message (since 13+13=26). Used online for spoiler text.</p>
    `,
    tip: "To crack an unknown Caesar cipher, look for the most common letter in the ciphertext — it's probably E (most common in English). The difference gives you the key.",
    selfCheck: [
      { q: "Encrypt 'CAT' with key = 5.", a: "HFY (C→H, A→F, T→Y)" },
      { q: "Decrypt 'KHOOR' with key = 3.", a: "HELLO" },
      { q: "What is ROT13 of 'HELLO'?", a: "URYYB (H+13=U, E+13=R, L+13=Y, L+13=Y, O+13=B)" }
    ]
  },

  {
    chapter: 6,
    level: "intermediate",
    title: "ASCII, Unicode & Binary Encoding of Text",
    body: `
      <h4>ASCII (American Standard Code for Information Interchange)</h4>
      <p>ASCII assigns a number to every character. Standard ASCII uses 7 bits (0–127).</p>
      <table class="guide-table">
        <tr><th>Character</th><th>ASCII (decimal)</th><th>Binary</th></tr>
        <tr><td>A</td><td>65</td><td>1000001</td></tr>
        <tr><td>B</td><td>66</td><td>1000010</td></tr>
        <tr><td>Z</td><td>90</td><td>1011010</td></tr>
        <tr><td>a</td><td>97</td><td>1100001</td></tr>
        <tr><td>z</td><td>122</td><td>1111010</td></tr>
        <tr><td>0</td><td>48</td><td>0110000</td></tr>
        <tr><td>Space</td><td>32</td><td>0100000</td></tr>
      </table>
      <p><strong>Key pattern:</strong> 'a' = 'A' + 32. Lowercase letters are uppercase + 32 (flip bit 5).</p>

      <h4>Unicode</h4>
      <p>Extends ASCII to support all world languages, symbols, emoji. UTF-8 is the most common encoding — it uses 1–4 bytes per character, staying compatible with ASCII for the first 128 characters.</p>

      <h4>Huffman Encoding — Variable-Length Codes</h4>
      <p>Assigns shorter codes to more frequent characters, longer codes to rare characters.</p>
      <div class="worked-example">
        <strong>Example:</strong> In text "AABAAAC", A appears 5 times, B once, C once.<br>
        A could get code 0 (1 bit), B gets 10 (2 bits), C gets 11 (2 bits).<br>
        Total bits = 5×1 + 1×2 + 1×2 = 9 bits<br>
        Fixed 2-bit encoding would need 7×2 = 14 bits. Huffman saves 5 bits!
      </div>
    `,
    tip: "In BCC problems with 'secret messages in binary', first check if the binary values fall in the range 65–90 (uppercase letters) or 97–122 (lowercase). Convert and read the hidden word!",
    selfCheck: [
      { q: "What is the ASCII code for 'C'?", a: "67 (A=65, B=66, C=67)" },
      { q: "If 'a' = 97, what is 'm' (the 13th lowercase letter)?", a: "109 (97 + 12 = 109)" },
      { q: "Why is Huffman encoding more efficient than fixed-length encoding?", a: "Common characters get shorter codes, so the total message length is shorter" }
    ]
  },

  {
    chapter: 6,
    level: "advanced",
    title: "Checksums, Hashing & Public Key Concepts",
    body: `
      <h4>Checksums</h4>
      <p>A checksum is a small value computed from a message, used to detect errors. If a received message's checksum doesn't match, it was corrupted in transit.</p>
      <div class="worked-example">
        <strong>Simple checksum:</strong> Sum all bytes mod 256.<br>
        Message: [100, 200, 50, 30]. Sum = 380. 380 mod 256 = <strong>124</strong>.<br>
        If receiver computes 125, they know an error occurred.
      </div>

      <h4>Luhn Algorithm (Credit Card Validation)</h4>
      <ol>
        <li>Starting from the right, double every second digit</li>
        <li>If doubling gives a number ≥ 10, subtract 9</li>
        <li>Sum all digits — must be divisible by 10</li>
      </ol>
      <div class="worked-example">
        <strong>Verify:</strong> 4532 → Digits right-to-left: 2(keep), 3(×2=6), 5(keep), 4(×2=8)<br>
        Sum = 2+6+5+8 = 21. 21 mod 10 ≠ 0. <strong>Invalid card number.</strong>
      </div>

      <h4>Hashing</h4>
      <p>A hash function maps data of any size to a fixed-size output. Properties:</p>
      <ul>
        <li><strong>Deterministic:</strong> Same input always gives same hash</li>
        <li><strong>One-way:</strong> Hard to reverse (can't get input from hash)</li>
        <li><strong>Avalanche effect:</strong> Small change in input → completely different hash</li>
        <li><strong>Collision resistance:</strong> Hard to find two inputs with same hash</li>
      </ul>

      <h4>Public Key Cryptography (RSA concept)</h4>
      <p>Two keys: a <strong>public key</strong> (share openly) and a <strong>private key</strong> (keep secret). Anyone can encrypt with the public key; only you can decrypt with the private key. Based on the difficulty of factoring large numbers.</p>
    `,
    tip: "In BCC problems with 'check digits' (like ISBN, barcode), look for the pattern: multiply alternating digits by different values, sum up, and check divisibility. The last digit is the check digit that makes the sum work out.",
    selfCheck: [
      { q: "What is the purpose of a checksum?", a: "To detect errors in transmitted data — if the computed checksum doesn't match, data was corrupted" },
      { q: "Why is public-key cryptography useful?", a: "You can share the public key openly; anyone can send you encrypted messages that only your private key can decrypt" },
      { q: "If a hash function maps any input to a 256-bit output, how many possible hash values are there?", a: "2²⁵⁶ — an astronomically large number, making collisions extremely rare" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 7: COMPUTER SCIENCE FUNDAMENTALS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 7,
    level: "beginner",
    title: "How Computers Work — CPU, Memory & Storage",
    body: `
      <p>Understanding computer hardware helps you reason about what programs can and can't do efficiently.</p>

      <h4>Main Components</h4>
      <ul>
        <li><strong>CPU (Central Processing Unit):</strong> The "brain" — executes instructions one at a time (fetch, decode, execute)</li>
        <li><strong>RAM (Random Access Memory):</strong> Fast, temporary storage. Loses all data when power is off. Measured in GB (gigabytes). Access time: ~nanoseconds.</li>
        <li><strong>Storage (HDD/SSD):</strong> Slow, permanent storage. Keeps data when power is off. Measured in TB (terabytes). Access time: ~milliseconds (1 million× slower than RAM).</li>
        <li><strong>Cache:</strong> Ultra-fast memory inside the CPU. Very small. Access time: ~nanoseconds.</li>
        <li><strong>GPU:</strong> Graphics Processing Unit — massively parallel processor for graphics and AI.</li>
      </ul>

      <h4>Memory Hierarchy (Fastest to Slowest)</h4>
      <table class="guide-table">
        <tr><th>Level</th><th>Type</th><th>Speed</th><th>Size</th></tr>
        <tr><td>1st</td><td>CPU Registers</td><td>1 cycle</td><td>Bytes</td></tr>
        <tr><td>2nd</td><td>L1 Cache</td><td>~4 cycles</td><td>KB</td></tr>
        <tr><td>3rd</td><td>L2/L3 Cache</td><td>~10–50 cycles</td><td>MB</td></tr>
        <tr><td>4th</td><td>RAM</td><td>~100–300 cycles</td><td>GB</td></tr>
        <tr><td>5th</td><td>SSD/HDD</td><td>Millions of cycles</td><td>TB</td></tr>
      </table>

      <h4>Bits, Bytes & Units</h4>
      <ul>
        <li>1 bit = smallest unit (0 or 1)</li>
        <li>1 byte = 8 bits</li>
        <li>1 KB = 1,024 bytes ≈ 10³ bytes</li>
        <li>1 MB = 1,024 KB ≈ 10⁶ bytes</li>
        <li>1 GB = 1,024 MB ≈ 10⁹ bytes</li>
        <li>1 TB = 1,024 GB ≈ 10¹² bytes</li>
      </ul>
    `,
    tip: "A common BCC question type: 'How many bits to represent N different values?' Answer: ⌈log₂(N)⌉ bits. For 256 values: log₂(256) = 8 bits exactly (which is why a byte holds 0–255).",
    selfCheck: [
      { q: "How many bits are needed to represent all possible days of the year (365 days)?", a: "9 bits (2⁸ = 256 < 365 ≤ 512 = 2⁹)" },
      { q: "Which is faster: reading from RAM or reading from an SSD?", a: "RAM — it's roughly 1 million times faster than SSD" },
      { q: "How many bytes is 2 KB?", a: "2,048 bytes (2 × 1,024)" }
    ]
  },

  {
    chapter: 7,
    level: "intermediate",
    title: "Programming Concepts — Loops, Conditions & Functions",
    body: `
      <p>Even without knowing a specific language, BCC tests your ability to trace code and understand programming constructs.</p>

      <h4>Variables & Assignment</h4>
      <div class="worked-example">
        <code>x = 5</code> → x now holds 5<br>
        <code>x = x + 3</code> → x now holds 8 (old value + 3)<br>
        <code>y = x</code> → y now holds 8 (copy of x's value)
      </div>

      <h4>Conditionals (If/Else)</h4>
      <div class="worked-example">
        <strong>Trace:</strong> x = 7<br>
        <code>if x > 5: print("big")</code><br>
        <code>elif x > 3: print("medium")</code><br>
        <code>else: print("small")</code><br>
        → 7 > 5 is TRUE → prints <strong>"big"</strong>
      </div>

      <h4>Loops</h4>
      <div class="worked-example">
        <strong>For loop:</strong> <code>for i in range(1, 5): sum += i</code><br>
        i takes values 1, 2, 3, 4 (range excludes end)<br>
        sum = 1+2+3+4 = <strong>10</strong>
      </div>
      <div class="worked-example">
        <strong>While loop:</strong> Count how many times we double before exceeding 100.<br>
        <code>x=1, count=0</code><br>
        1×2=2, 2×2=4, 4×2=8, 8×2=16, 16×2=32, 32×2=64, 64×2=128 > 100<br>
        count = <strong>7</strong>
      </div>

      <h4>Functions</h4>
      <p>A function packages reusable code. It takes inputs (parameters) and returns an output.</p>
      <div class="worked-example">
        <code>def square(n): return n * n</code><br>
        <code>square(5)</code> → returns <strong>25</strong>
      </div>
    `,
    tip: "When tracing code, write down the value of EVERY variable after EVERY line. Don't try to track it in your head — one missed update causes a cascade of errors.",
    selfCheck: [
      { q: "What does range(3, 8) produce in Python?", a: "3, 4, 5, 6, 7 (starts at 3, ends before 8, doesn't include 8)" },
      { q: "After: x=10, y=3, x=x-y, y=x+y — what are x and y?", a: "x = 7, y = 10 (x becomes 10-3=7; y becomes 7+3=10)" },
      { q: "How many times does 'while x < 100: x = x * 2' loop if x starts at 1?", a: "7 times (1→2→4→8→16→32→64→128; loop exits when x=128 ≥ 100)" }
    ]
  },

  {
    chapter: 7,
    level: "advanced",
    title: "Algorithm Complexity — Big O Notation",
    body: `
      <p><strong>Big O notation</strong> describes how the runtime (or memory usage) of an algorithm grows as input size n increases. It focuses on the dominant term and ignores constants.</p>

      <h4>Common Complexity Classes</h4>
      <table class="guide-table">
        <tr><th>Notation</th><th>Name</th><th>Example</th><th>n=1000 (approx)</th></tr>
        <tr><td>O(1)</td><td>Constant</td><td>Array access</td><td>1 step</td></tr>
        <tr><td>O(log n)</td><td>Logarithmic</td><td>Binary search</td><td>10 steps</td></tr>
        <tr><td>O(n)</td><td>Linear</td><td>Linear search</td><td>1,000 steps</td></tr>
        <tr><td>O(n log n)</td><td>Log-linear</td><td>Merge sort</td><td>10,000 steps</td></tr>
        <tr><td>O(n²)</td><td>Quadratic</td><td>Bubble sort</td><td>1,000,000 steps</td></tr>
        <tr><td>O(2ⁿ)</td><td>Exponential</td><td>Brute-force subset</td><td>Astronomical!</td></tr>
      </table>

      <h4>How to Determine Big O</h4>
      <ul>
        <li>Simple loop over n items: O(n)</li>
        <li>Nested loop (loop inside loop), both over n: O(n²)</li>
        <li>Halving input each step (binary search, divide & conquer): O(log n)</li>
        <li>Constant-time operations (no loops): O(1)</li>
      </ul>

      <div class="worked-example">
        <strong>Example:</strong> Count operations:<br>
        <code>for i in range(n):     # n iterations</code><br>
        <code>  for j in range(n):   # n iterations each</code><br>
        <code>    total += 1         # 1 operation</code><br>
        Total: n × n × 1 = <strong>O(n²)</strong>
      </div>
    `,
    tip: "In BCC problems asking 'what is the minimum number of steps to solve this for n items?', think about which complexity class applies. If answer options are log n, n, n², 2ⁿ — think about whether the algorithm halves (log), scans once (linear), or uses nested loops (quadratic).",
    selfCheck: [
      { q: "What is the Big O complexity of binary search?", a: "O(log n)" },
      { q: "An algorithm's runtime doubles every time n increases by 1. What is its complexity?", a: "O(2ⁿ) — exponential" },
      { q: "Which is faster for n=1,000,000: O(n log n) or O(n²)?", a: "O(n log n) — roughly 20,000,000 steps vs 1,000,000,000,000 steps for O(n²)" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 8: COMBINATORICS & COUNTING
  // ═══════════════════════════════════════════════════════
  {
    chapter: 8,
    level: "beginner",
    title: "Counting Principles — Multiplication & Addition Rules",
    body: `
      <p>Combinatorics is the mathematics of counting — how many ways can something happen? Two fundamental rules govern most counting problems.</p>

      <h4>Multiplication Rule (AND)</h4>
      <p>If event A can happen in m ways AND event B can happen in n ways, together they can happen in <strong>m × n</strong> ways.</p>
      <div class="worked-example">
        <strong>Example:</strong> A pizza shop has 3 sizes and 5 toppings. How many different pizzas?<br>
        3 × 5 = <strong>15 pizzas</strong>
      </div>

      <h4>Addition Rule (OR)</h4>
      <p>If event A can happen in m ways OR event B can happen in n ways (but not both at the same time), total ways = <strong>m + n</strong>.</p>
      <div class="worked-example">
        <strong>Example:</strong> You can travel by car (3 routes) OR by bus (2 routes) but not both. Total ways?<br>
        3 + 2 = <strong>5 ways</strong>
      </div>

      <h4>Counting with Restrictions</h4>
      <div class="worked-example">
        <strong>Example:</strong> 4-digit numbers where the first digit is non-zero (no leading zero).<br>
        First digit: 9 choices (1–9)<br>
        Second digit: 10 choices (0–9)<br>
        Third digit: 10 choices<br>
        Fourth digit: 10 choices<br>
        Total: 9 × 10 × 10 × 10 = <strong>9,000</strong>
      </div>
    `,
    tip: "When counting with restrictions, it's often easier to count total ways WITHOUT restriction, then subtract the forbidden cases. 'At least one' problems = Total − None.",
    selfCheck: [
      { q: "How many 3-character passwords using only uppercase letters?", a: "26 × 26 × 26 = 17,576" },
      { q: "How many even 2-digit numbers are there?", a: "45 (from 10 to 98 that are even: 10,12,...,98 = (98-10)/2 + 1 = 45)" },
      { q: "If you flip a coin 3 times, how many total outcomes are possible?", a: "8 (2 × 2 × 2 = 2³ = 8)" }
    ]
  },

  {
    chapter: 8,
    level: "intermediate",
    title: "Permutations & Combinations",
    body: `
      <h4>Permutations (Order Matters)</h4>
      <p>Number of ways to arrange r items chosen from n distinct items:</p>
      <p><strong>P(n, r) = n! / (n−r)!</strong></p>
      <ul>
        <li>n! = n × (n−1) × (n−2) × ... × 2 × 1 (read "n factorial")</li>
        <li>0! = 1 (by definition)</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> 10 runners in a race. How many ways can gold, silver, and bronze be awarded?<br>
        P(10, 3) = 10 × 9 × 8 = <strong>720 ways</strong>
      </div>

      <h4>Combinations (Order Doesn't Matter)</h4>
      <p>Number of ways to choose r items from n, where order doesn't matter:</p>
      <p><strong>C(n, r) = n! / (r! × (n−r)!)</strong></p>
      <div class="worked-example">
        <strong>Example:</strong> Choose 3 students from a class of 10 for a committee (order doesn't matter).<br>
        C(10, 3) = (10 × 9 × 8) / (3 × 2 × 1) = 720 / 6 = <strong>120 ways</strong>
      </div>

      <h4>Key Decision: Permutation or Combination?</h4>
      <ul>
        <li>"In how many ways can you ARRANGE / ORDER / RANK / ASSIGN positions" → <strong>Permutation</strong></li>
        <li>"In how many ways can you SELECT / CHOOSE / PICK a GROUP" → <strong>Combination</strong></li>
      </ul>

      <h4>Pascal's Triangle & Combinations</h4>
      <p>Row n of Pascal's triangle gives all C(n, 0), C(n, 1), ..., C(n, n):</p>
      <p>Row 0: 1 | Row 1: 1 1 | Row 2: 1 2 1 | Row 3: 1 3 3 1 | Row 4: 1 4 6 4 1</p>
    `,
    tip: "Quick mental check: Combinations ≤ Permutations (always). C(n,r) = P(n,r) / r!. Dividing by r! 'removes' the ordering that permutations counted.",
    selfCheck: [
      { q: "In how many ways can 5 books be arranged on a shelf?", a: "120 (5! = 5×4×3×2×1 = 120)" },
      { q: "Choose 2 cards from a deck of 52. How many combinations?", a: "C(52,2) = 52×51/2 = 1,326" },
      { q: "What is C(5, 2)?", a: "10 (from Pascal's triangle row 5: 1 5 10 10 5 1)" }
    ]
  },

  {
    chapter: 8,
    level: "advanced",
    title: "Probability & Expected Value",
    body: `
      <h4>Basic Probability</h4>
      <p>P(event) = (number of favourable outcomes) / (total possible outcomes)</p>
      <p>Probability ranges from 0 (impossible) to 1 (certain).</p>
      <div class="worked-example">
        <strong>Example:</strong> Roll a die. P(rolling a 4) = 1/6. P(rolling even) = 3/6 = 1/2.
      </div>

      <h4>Compound Events</h4>
      <ul>
        <li><strong>P(A AND B)</strong> for independent events = P(A) × P(B)</li>
        <li><strong>P(A OR B)</strong> = P(A) + P(B) − P(A AND B)</li>
        <li><strong>P(NOT A)</strong> = 1 − P(A)</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> Roll two dice. P(both show 6)?<br>
        P(first = 6) × P(second = 6) = 1/6 × 1/6 = <strong>1/36</strong>
      </div>

      <h4>Expected Value</h4>
      <p>The average outcome if an experiment is repeated many times:</p>
      <p><strong>E = Σ (value × probability)</strong></p>
      <div class="worked-example">
        <strong>Example:</strong> Roll a fair die. Expected value?<br>
        E = 1×(1/6) + 2×(1/6) + 3×(1/6) + 4×(1/6) + 5×(1/6) + 6×(1/6)<br>
        E = (1+2+3+4+5+6)/6 = 21/6 = <strong>3.5</strong>
      </div>

      <h4>Conditional Probability</h4>
      <p>P(A | B) = P(A and B) / P(B) — probability of A given B has already occurred.</p>
      <div class="worked-example">
        <strong>Example:</strong> Roll a die. Given it shows an even number, P(it shows 4)?<br>
        Even numbers: {2, 4, 6}. P(4 | even) = 1/3.
      </div>
    `,
    tip: "In BCC probability problems, draw a tree diagram or list all outcomes systematically. Never guess — there are always a finite number of outcomes to count.",
    selfCheck: [
      { q: "Flip 3 fair coins. P(all heads)?", a: "1/8 (1/2 × 1/2 × 1/2 = 1/8)" },
      { q: "Draw 1 card from a standard deck. P(it's a face card: J, Q, or K)?", a: "12/52 = 3/13 (12 face cards in 52)" },
      { q: "What is the expected value of rolling a 4-sided die (faces 1,2,3,4)?", a: "2.5 ((1+2+3+4)/4 = 10/4 = 2.5)" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 9: SEQUENCES & PATTERNS
  // ═══════════════════════════════════════════════════════
  {
    chapter: 9,
    level: "beginner",
    title: "Arithmetic & Geometric Sequences",
    body: `
      <h4>Arithmetic Sequences</h4>
      <p>Each term is obtained by adding a constant difference d.</p>
      <p>General formula: <strong>aₙ = a₁ + (n−1) × d</strong></p>
      <p>Sum of first n terms: <strong>Sₙ = n × (a₁ + aₙ) / 2</strong></p>
      <div class="worked-example">
        <strong>Example:</strong> Sequence 3, 7, 11, 15, 19, ...  (d = 4)<br>
        10th term: a₁₀ = 3 + (10−1)×4 = 3 + 36 = <strong>39</strong><br>
        Sum of first 10: S₁₀ = 10 × (3 + 39) / 2 = 10 × 21 = <strong>210</strong>
      </div>

      <h4>Geometric Sequences</h4>
      <p>Each term is obtained by multiplying by a constant ratio r.</p>
      <p>General formula: <strong>aₙ = a₁ × rⁿ⁻¹</strong></p>
      <div class="worked-example">
        <strong>Example:</strong> Sequence 2, 6, 18, 54, 162, ... (r = 3)<br>
        6th term: a₆ = 2 × 3⁵ = 2 × 243 = <strong>486</strong>
      </div>

      <h4>Recognizing the Type</h4>
      <ul>
        <li>Find differences: same difference → arithmetic</li>
        <li>Find ratios: same ratio → geometric</li>
        <li>Differences of differences: second-order arithmetic (quadratic)</li>
      </ul>
      <div class="worked-example">
        <strong>Example:</strong> 1, 4, 9, 16, 25, ... (perfect squares)<br>
        Differences: 3, 5, 7, 9 (arithmetic, d=2 → original sequence is quadratic: n²)
      </div>
    `,
    tip: "In BCC sequence problems, always compute at least 3 consecutive differences or ratios before concluding the type. Some sequences look geometric for 2 terms but are actually something else.",
    selfCheck: [
      { q: "What is the 8th term of the sequence 5, 8, 11, 14, ...?", a: "26 (a₈ = 5 + 7×3 = 5 + 21 = 26)" },
      { q: "What is the sum of 1 + 2 + 3 + ... + 100?", a: "5050 (Gauss formula: 100×101/2 = 5050)" },
      { q: "A sequence starts at 1 and each term is doubled. What is the 7th term?", a: "64 (1, 2, 4, 8, 16, 32, 64 = 2⁶ = 64)" }
    ]
  },

  {
    chapter: 9,
    level: "intermediate",
    title: "Modular Arithmetic & Repeating Patterns",
    body: `
      <p><strong>Modular arithmetic</strong> (clock arithmetic) wraps numbers around after reaching a modulus. It's essential for understanding cycles, repeating sequences, and encodings.</p>

      <h4>The Modulo Operation</h4>
      <p>a mod m = remainder when a is divided by m</p>
      <ul>
        <li>17 mod 5 = 2 (17 = 3×5 + 2)</li>
        <li>24 mod 7 = 3 (24 = 3×7 + 3)</li>
        <li>−1 mod 7 = 6 (go to 7-1=6)</li>
      </ul>

      <h4>Clock Arithmetic</h4>
      <div class="worked-example">
        <strong>Example:</strong> It's 11:00. What time will it be in 50 hours?<br>
        (11 + 50) mod 24 = 61 mod 24 = 13 → <strong>1:00 PM</strong>
      </div>

      <h4>Cyclic Sequences in BCC</h4>
      <p>Many BCC problems involve sequences that repeat with a certain period. Find the period, then use modulo to find any term.</p>
      <div class="worked-example">
        <strong>Example:</strong> Sequence of last digits of powers of 2:<br>
        2¹=2, 2²=4, 2³=8, 2⁴=16(6), 2⁵=32(2), ... Pattern: 2,4,8,6 repeats with period 4.<br>
        Last digit of 2¹⁰⁰? 100 mod 4 = 0 → same as 2⁴ → last digit is <strong>6</strong>.
      </div>

      <h4>Modular Arithmetic Rules</h4>
      <ul>
        <li>(a + b) mod m = ((a mod m) + (b mod m)) mod m</li>
        <li>(a × b) mod m = ((a mod m) × (b mod m)) mod m</li>
      </ul>
    `,
    tip: "To find the nth term of a repeating pattern of period p: compute n mod p. If the result is 0, use the last item (position p) instead of the first.",
    selfCheck: [
      { q: "What is 1000 mod 7?", a: "6 (1000 = 142×7 + 6)" },
      { q: "It's Wednesday. What day of the week is it in 100 days?", a: "Friday (Wednesday is day 3 (Mon=1). (3 + 100 − 1) mod 7 + 1 → 102 mod 7 = 4 → Thursday... Let's recount: Wed + 100 days. 100 mod 7 = 2 (100 = 14×7 + 2). Wednesday + 2 = Friday)" },
      { q: "Last digit of 3^(2026)?", a: "9 — Last digits of powers of 3 cycle: 3,9,7,1 (period 4). 2026 mod 4 = 2 → same as 3² → last digit 9" }
    ]
  },

  {
    chapter: 9,
    level: "advanced",
    title: "Fibonacci, Recurrences & Dynamic Programming",
    body: `
      <h4>Recurrence Relations</h4>
      <p>A recurrence relation defines each term of a sequence using previous terms.</p>
      <div class="worked-example">
        <strong>Fibonacci:</strong> F(n) = F(n−1) + F(n−2), F(0)=0, F(1)=1<br>
        0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987, ...
      </div>
      <div class="worked-example">
        <strong>Tribonacci:</strong> T(n) = T(n−1) + T(n−2) + T(n−3), T(0)=0, T(1)=0, T(2)=1<br>
        0, 0, 1, 1, 2, 4, 7, 13, 24, 44, ...
      </div>

      <h4>Dynamic Programming (DP)</h4>
      <p>Solve complex problems by breaking them into overlapping subproblems, solving each once, and storing results (memoization).</p>
      <div class="worked-example">
        <strong>Coin Change:</strong> Fewest coins to make 11¢ with coins {1, 4, 6}.<br>
        Build up from 0: dp[0]=0<br>
        dp[1]=1 (1¢), dp[2]=2, dp[3]=3, dp[4]=1 (one 4¢)<br>
        dp[5]=2 (4+1), dp[6]=1 (one 6¢), dp[7]=2 (6+1)<br>
        dp[8]=2 (4+4), dp[9]=3 (6+1+1 or 4+4+1), dp[10]=2 (4+6)<br>
        dp[11]=3 (4+6+1 = 3 coins)<br>
        Answer: <strong>3 coins</strong>
      </div>

      <h4>Staircase Problem (Classic BCC Type)</h4>
      <p>How many ways to climb n stairs if you can climb 1 or 2 stairs at a time?</p>
      <p>Answer: F(n+1) — it's a Fibonacci-type recurrence! ways(1)=1, ways(2)=2, ways(n)=ways(n−1)+ways(n−2)</p>
    `,
    tip: "In BCC path-counting problems on a grid where you can only move right or down, the number of paths from top-left to bottom-right of an m×n grid is C(m+n−2, m−1). This is Pascal's triangle in 2D!",
    selfCheck: [
      { q: "How many ways to climb 6 stairs (1 or 2 at a time)?", a: "13 (ways: 1,2,3,5,8,13 — Fibonacci-like sequence, ways(6)=13)" },
      { q: "How many paths exist from top-left to bottom-right of a 3×3 grid (only right/down moves)?", a: "C(4,2) = 6 paths" },
      { q: "What is F(12) in Fibonacci?", a: "144 (the sequence: 0,1,1,2,3,5,8,13,21,34,55,89,144)" }
    ]
  },

  // ═══════════════════════════════════════════════════════
  // CHAPTER 10: PROGRAMMING CONCEPTS (ADVANCED)
  // ═══════════════════════════════════════════════════════
  {
    chapter: 10,
    level: "beginner",
    title: "State Machines & Automata",
    body: `
      <p>A <strong>finite state machine (FSM)</strong> models systems that move between a fixed set of <strong>states</strong> based on inputs. Used in traffic lights, vending machines, game logic, and language recognition.</p>

      <h4>Key Components</h4>
      <ul>
        <li><strong>States:</strong> The possible configurations of the system</li>
        <li><strong>Transitions:</strong> Arrows showing how states change given an input</li>
        <li><strong>Start state:</strong> Where the machine begins</li>
        <li><strong>Accept states:</strong> States that represent a successful or valid end condition</li>
      </ul>

      <h4>Tracing a State Machine</h4>
      <div class="worked-example">
        <strong>Example:</strong> Traffic light states: RED → GREEN → YELLOW → RED (repeating).<br>
        Start: RED. After 3 transitions: GREEN → YELLOW → RED.<br>
        After 7 transitions: 7 mod 3 = 1 → first state after RED = <strong>GREEN</strong>.
      </div>

      <h4>BCC Contest Patterns</h4>
      <ul>
        <li><strong>Robot following instructions:</strong> Track state (position, direction) step by step</li>
        <li><strong>Password validation:</strong> FSM checks if a string follows a pattern (e.g., must start with letter, contain digit)</li>
        <li><strong>Vending machine logic:</strong> States track how much money has been inserted</li>
      </ul>
    `,
    tip: "Draw the state diagram! Label each state as a circle, each transition as an arrow with the input that triggers it. Then trace the input string one character at a time.",
    selfCheck: [
      { q: "A machine cycles through states A→B→C→A. Starting at A, what state is it in after 10 transitions?", a: "B (10 mod 3 = 1 transition after A → state B)" },
      { q: "Can a finite state machine 'remember' an arbitrary amount of past input?", a: "No — it has only finitely many states, so it can only 'remember' a fixed amount of history" },
      { q: "What determines which state an FSM transitions to?", a: "The current state AND the current input together determine the next state" }
    ]
  },

  {
    chapter: 10,
    level: "intermediate",
    title: "Greedy Algorithms & Optimization",
    body: `
      <p>A <strong>greedy algorithm</strong> always makes the locally best choice at each step, hoping this leads to a globally optimal solution. Sometimes it works perfectly; sometimes it doesn't!</p>

      <h4>When Greedy Works</h4>
      <ul>
        <li><strong>Coin change with standard coins:</strong> Always pick the largest coin that fits (25¢, 10¢, 5¢, 1¢). Works for Canadian/US coins but NOT arbitrary coin sets.</li>
        <li><strong>Activity selection:</strong> Always pick the activity that ends earliest (and doesn't conflict). Gives maximum number of activities.</li>
        <li><strong>Huffman encoding:</strong> Always merge the two least-frequent items first.</li>
      </ul>

      <h4>When Greedy Fails</h4>
      <div class="worked-example">
        <strong>Counterexample:</strong> Coin change with coins {1, 3, 4}. Make 6¢.<br>
        Greedy picks 4, then 1+1 = 3 coins.<br>
        Optimal: 3+3 = <strong>2 coins</strong>. Greedy failed!
      </div>

      <h4>Activity Selection Problem</h4>
      <div class="worked-example">
        <strong>Example:</strong> Activities (start, end): (1,4), (2,6), (5,8), (7,9), (3,5)<br>
        Sort by end time: (1,4), (3,5), (2,6), (5,8), (7,9)<br>
        Select (1,4) → next non-overlapping is (3,5)? No, 3 < 4, overlaps. Skip.<br>
        Next: (5,8) → 5 ≥ 4, select! → next: (7,9)? 7 < 8, overlaps. Skip.<br>
        Result: (1,4), (5,8) = <strong>2 activities</strong>. Optimal!
      </div>
    `,
    tip: "In BCC optimization problems, greedy works when each choice is 'safe' (doesn't prevent future optimal choices). When choices interact with each other, you usually need dynamic programming instead.",
    selfCheck: [
      { q: "What is the minimum coins to make 11¢ with coins {1¢, 5¢, 6¢, 9¢} using greedy?", a: "Greedy picks 9, then 1+1 = 3 coins. But optimal is 5+6 = 2 coins. Greedy fails!" },
      { q: "What is the greedy strategy for activity selection?", a: "Always pick the unselected activity with the earliest end time that doesn't conflict with already selected activities" },
      { q: "Does greedy always find the optimal solution?", a: "No — greedy finds the optimal solution only for specific problem types (e.g., standard coin change, minimum spanning tree, activity selection)" }
    ]
  },

  {
    chapter: 10,
    level: "advanced",
    title: "Minimum Spanning Trees & Network Design",
    body: `
      <h4>Spanning Tree</h4>
      <p>A <strong>spanning tree</strong> of a connected graph with n nodes is a subgraph that connects all n nodes using exactly n−1 edges (no cycles).</p>
      <p>A <strong>Minimum Spanning Tree (MST)</strong> is the spanning tree with the smallest total edge weight.</p>

      <h4>Kruskal's Algorithm</h4>
      <ol>
        <li>Sort all edges by weight (smallest first)</li>
        <li>Add each edge to the MST if it doesn't create a cycle</li>
        <li>Stop when you have n−1 edges</li>
      </ol>
      <div class="worked-example">
        <strong>Example:</strong> Edges: (A-B, 1), (A-C, 3), (B-C, 2), (B-D, 4), (C-D, 5)<br>
        Sorted: 1,2,3,4,5<br>
        Add (A-B,1): no cycle ✓<br>
        Add (B-C,2): no cycle ✓<br>
        Add (A-C,3): creates cycle A-B-C-A ✗ skip<br>
        Add (B-D,4): no cycle ✓<br>
        MST edges: (A-B,1), (B-C,2), (B-D,4). Total weight = <strong>7</strong>
      </div>

      <h4>Prim's Algorithm</h4>
      <ol>
        <li>Start with any node</li>
        <li>Repeatedly add the cheapest edge that connects a visited node to an unvisited node</li>
        <li>Stop when all nodes are connected</li>
      </ol>

      <h4>Key Property</h4>
      <p>Both algorithms always produce a correct MST. For n nodes and e edges: Kruskal is O(e log e); Prim with priority queue is O(e log n).</p>
    `,
    tip: "In BCC problems about 'cheapest network connecting all computers/cities', you're finding a Minimum Spanning Tree. The MST has n−1 edges for n nodes — count your edges to verify!",
    selfCheck: [
      { q: "A connected graph has 8 nodes. How many edges does its spanning tree have?", a: "7 (a spanning tree always has n−1 = 8−1 = 7 edges)" },
      { q: "In Kruskal's algorithm, why do we skip edges that create a cycle?", a: "Because a spanning TREE has no cycles — adding a cycle edge would create redundancy and can't be part of the MST" },
      { q: "If the cheapest edge in a graph is unique, is it always in every MST?", a: "Yes — by the cut property, the minimum weight edge crossing any cut must be in some MST; for a unique minimum edge, it's in every MST" }
    ]
  }

];
