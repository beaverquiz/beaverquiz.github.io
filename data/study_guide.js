window.BEAVER_STUDY_GUIDE = [
  {
    title: "1. Binary, Ternary & Bit Encodings",
    body: `
      <p>Computers represent numbers, letters, and images using only <strong>0s and 1s</strong> (bits).</p>
      <ul>
        <li><strong>Binary place values:</strong> From right to left, each bit doubles: <code>1, 2, 4, 8, 16, 32, 64</code>. Example: <code>10110<sub>2</sub> = 16 + 4 + 2 = 22</code>.</li>
        <li><strong>Two-pan balance scale (Balanced Ternary):</strong> Weights of <code>1, 3, 9, 27, 81</code> can sit on the <em>Left</em> (+), <em>Right</em> (−), or <em>Off</em> (0). Putting a weight on the same side as the object subtracts it!</li>
        <li><strong>Parity encoding:</strong> Replacing even counts with <code>0</code> and odd counts with <code>1</code> detects errors or compresses patterns.</li>
      </ul>
    `,
    tip: "Always check whether place values go right-to-left (standard binary) or left-to-right (as defined in a story table)."
  },
  {
    title: "2. Stacks (LIFO), Queues (FIFO) & Layering",
    body: `
      <p>Many BCC puzzles model how items enter, block, or overlap each other:</p>
      <ul>
        <li><strong>Stack (Last-In, First-Out):</strong> Like cars parked nose-in in a single-lane driveway or an <em>Undo</em> button. The last car in must leave <strong>first</strong> before cars in front of it can exit.</li>
        <li><strong>Queue (First-In, First-Out):</strong> Like planes lined up on a runway. A plane cannot take off if another is directly in front of it.</li>
        <li><strong>Overlapping layers (Strings / Shapes):</strong> The item placed <strong>last</strong> is completely unbroken on top. Work backwards from top to bottom!</li>
      </ul>
    `,
    tip: "In Undo problems, removing the last 3 stages means undoing in reverse order—don't forget earlier layers stay!"
  },
  {
    title: "3. Graphs, BFS Broadcast & Flow Conservation",
    body: `
      <p>Maps, networks, and road puzzles are <strong>graphs</strong> (nodes + edges):</p>
      <ul>
        <li><strong>Wave-by-wave spread (BFS):</strong> Label the starting node <code>0</code>. Every neighbour gets <code>1</code>, their unvisited neighbours get <code>2</code>, and so on. The largest label is the minimum days to reach everyone.</li>
        <li><strong>Flow conservation:</strong> At any middle junction, <code>Total In = Total Out</code>. Use missing-edge subtraction to find hidden path counts.</li>
        <li><strong>Directed paths (DAGs):</strong> Process nodes in arrow order and record the best (or longest) value reaching each node.</li>
      </ul>
    `,
    tip: "For bus/timetable graphs, you can only transfer to a bus that arrives at the intersection at the <em>same time or later</em>."
  },
  {
    title: "4. Binary Search & Multi-Key Sorting",
    body: `
      <p>BCC tests how efficiently you can search or order data:</p>
      <ul>
        <li><strong>Binary search (Halving):</strong> Splitting <code>N</code> items into two halves eliminates half the possibilities each step. For 14–16 items, worst-case checks = <code>4</code> (since <code>2<sup>3</sup> &lt; 14 ≤ 2<sup>4</sup></code>).</li>
        <li><strong>Uneven split nuance:</strong> If <code>N</code> is odd (e.g., 7 = 3 + 4), the target takes <em>fewer</em> checks if it lands in the smaller half!</li>
        <li><strong>Multi-key sorting:</strong> Sort by the primary rule first (e.g., most apples). Only use the secondary rule (e.g., most bananas) to break ties.</li>
      </ul>
    `,
    tip: "Read carefully whether the smaller pile or larger pile is weighed first—the number of steps can differ by 1."
  },
  {
    title: "5. Logic Gates, Rules & Parity Invariants",
    body: `
      <p>Circuit and rule-deduction puzzles rely on exact Boolean logic:</p>
      <ul>
        <li><strong>AND:</strong> True only when <strong>both</strong> inputs are ON.</li>
        <li><strong>OR:</strong> True when <strong>at least one</strong> input is ON.</li>
        <li><strong>XOR (Exclusive OR):</strong> True when <strong>exactly one</strong> input is ON (one ON, one OFF).</li>
        <li><strong>Implication (If P then Q):</strong> Only false when <code>P</code> is true and <code>Q</code> is false. If <code>P</code> is false, the rule is automatically obeyed!</li>
        <li><strong>Grid Parity Invariant:</strong> Changing 1 cell flips the odd/even parity of <em>both</em> its row and its column.</li>
      </ul>
    `,
    tip: "To test a secret rule against 4 valid examples + 1 invalid example, eliminate any rule that fails even one valid card OR passes the invalid card."
  },
  {
    title: "6. Recursion, State Machines & Grid Tracing",
    body: `
      <p>Step-by-step execution puzzles reward neat, systematic tracing:</p>
      <ul>
        <li><strong>Recursive splitting (Quadtrees / Sequences):</strong> If a block is uniform, write <code>W</code> or <code>B</code>. Otherwise write <code>X</code>, then solve the <strong>entire left half</strong> before starting the right half.</li>
        <li><strong>State machines:</strong> Follow arrows strictly in direction—an arrow from A to B does not mean you can go from B to A unless there is a reverse arrow.</li>
        <li><strong>Grid tracing:</strong> Write down <code>(row, col)</code> after every single step instead of tracing with your eyes.</li>
      </ul>
    `,
    tip: "In disappearing-shortcut or once-per-turn rules, cross out used arrows immediately as you trace."
  }
];
