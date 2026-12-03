export const quizzesData = [
  {
    id: "gate-cse-os-quiz",
    title: "Operating Systems: Concurrency & Virtual Memory",
    subject: "GATE CSE",
    category: "gate",
    durationMinutes: 15,
    difficulty: "Advanced",
    totalQuestions: 5,
    marksPerQuestion: 2,
    negativeMark: 0.66,
    description: "High-yield standard GATE CSE multiple-choice questions on CPU Scheduling, Banker's Algorithm, Semaphores, and Paging.",
    questions: [
      {
        id: "q1",
        question: "Which of the following conditions is NOT necessary for a deadlock to occur in a multi-process system?",
        options: [
          "Mutual Exclusion",
          "Hold and Wait",
          "Preemption by the operating system",
          "Circular Wait"
        ],
        correctIndex: 2,
        explanation: "The four Coffman conditions for deadlock are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. If the OS can preempt resources, deadlock cannot happen."
      },
      {
        id: "q2",
        question: "In a paging system with 32-bit virtual addresses and 4 KB page size, how many entries are there in a single-level page table?",
        options: [
          "2^20 (1,048,576)",
          "2^12 (4,096)",
          "2^32 (4,294,967,296)",
          "2^16 (65,536)"
        ],
        correctIndex: 0,
        explanation: "Page offset = log2(4 KB) = 12 bits. Number of pages = 32 - 12 = 20 bits. Therefore, 2^20 page table entries are required."
      },
      {
        id: "q3",
        question: "Which CPU scheduling algorithm is mathematically proven to guarantee the minimum average waiting time for a given set of stationary processes?",
        options: [
          "Round Robin (RR)",
          "Shortest Job First (SJF / SRTF)",
          "First-Come, First-Served (FCFS)",
          "Priority Scheduling"
        ],
        correctIndex: 1,
        explanation: "SJF (Shortest Job First) is provably optimal because moving a short process before a long process decreases the waiting time of the short process more than it increases the waiting time of the long process."
      },
      {
        id: "q4",
        question: "Consider a counting semaphore initialized to 10. Then 6 P (wait) operations and 4 V (signal) operations are completed on this semaphore. What is the resulting value of the semaphore?",
        options: [
          "8",
          "12",
          "6",
          "0"
        ],
        correctIndex: 0,
        explanation: "Initial value = 10. Six P operations decrease value by 6: 10 - 6 = 4. Four V operations increase value by 4: 4 + 4 = 8."
      },
      {
        id: "q5",
        question: "Belady's Anomaly (where increasing page frames results in more page faults) is exhibited by which of the following page replacement algorithms?",
        options: [
          "Least Recently Used (LRU)",
          "Optimal Page Replacement (OPT)",
          "First-In-First-Out (FIFO)",
          "Most Recently Used (MRU)"
        ],
        correctIndex: 2,
        explanation: "FIFO is susceptible to Belady's Anomaly because it does not belong to the class of stack algorithms like LRU and OPT."
      }
    ]
  },
  {
    id: "ece-digital-circuits-quiz",
    title: "Digital Electronics: K-Maps & Flip-Flops",
    subject: "ECE Core",
    category: "ece",
    durationMinutes: 12,
    difficulty: "Intermediate",
    totalQuestions: 5,
    marksPerQuestion: 2,
    negativeMark: 0.5,
    description: "Test your mastery over combinational circuit synthesis, Karnaugh maps, Setup/Hold time, and State Machines.",
    questions: [
      {
        id: "eq1",
        question: "How many 2-to-1 Multiplexers are needed to construct an 8-to-1 Multiplexer?",
        options: [
          "4",
          "6",
          "7",
          "8"
        ],
        correctIndex: 2,
        explanation: "Level 1: 4 muxes (for 8 inputs). Level 2: 2 muxes (for 4 outputs). Level 3: 1 mux (for 2 outputs). Total = 4 + 2 + 1 = 7 muxes."
      },
      {
        id: "eq2",
        question: "What is the minimum setup time violation effect in an edge-triggered D flip-flop?",
        options: [
          "Output immediately locks to logic 0",
          "Metastability at the Q output",
          "Clock frequency increases",
          "Power dissipation drops to zero"
        ],
        correctIndex: 1,
        explanation: "If input data changes within the setup time window before clock active edge, the internal bistable element enters an unstable/metastable state of non-deterministic voltage."
      },
      {
        id: "eq3",
        question: "A Johnson counter with n flip-flops has how many distinct stable states?",
        options: [
          "2^n",
          "2 * n",
          "n",
          "n^2"
        ],
        correctIndex: 1,
        explanation: "A Johnson (twisted ring) counter with n flip-flops has a modulus (number of states) of 2n."
      },
      {
        id: "eq4",
        question: "In Boolean algebra, the dual of the expression A + (B * C) is:",
        options: [
          "A * (B + C)",
          "A' * (B' + C')",
          "A + (B + C)",
          "(A + B) * C"
        ],
        correctIndex: 0,
        explanation: "To find the dual: replace OR (+) with AND (*), and replace AND (*) with OR (+), leaving variables un-complemented."
      },
      {
        id: "eq5",
        question: "Which logic family offers the lowest propagation delay and highest switching speed in digital electronics?",
        options: [
          "CMOS",
          "TTL",
          "ECL (Emitter-Coupled Logic)",
          "NMOS"
        ],
        correctIndex: 2,
        explanation: "ECL (Emitter-Coupled Logic) operates transistors in non-saturated mode, avoiding carrier storage delay, making it the fastest silicon logic family."
      }
    ]
  }
];
