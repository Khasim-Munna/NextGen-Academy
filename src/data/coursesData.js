import { frontendCourse } from "./frontendCourseData";

const baseCourses = [
  {
    id: "cse-dsa-mastery",
    title: "Data Structures & Algorithms in C++ / Java",
    category: "cse",
    categoryLabel: "CSE Core",
    difficulty: "Intermediate",
    level: "2nd - 3rd Year",
    rating: 4.9,
    enrolledCount: 14200,
    duration: "48 Hours",
    lessonsCount: 64,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: true,
    instructor: "Dr. Alok Verma (Ex-IITD, Google SWE)",
    shortDesc: "Master Trees, Graphs, Dynamic Programming, and Big-O analysis with 150+ curated interview problems.",
    overview: "This course is the definitive guide to mastering algorithmic problem solving for university exams, technical interviews, and competitive programming.",
    tags: ["Algorithms", "Data Structures", "C++", "Java", "FAANG Prep"],
    modules: [
      {
        title: "Module 1: Time & Space Complexity Analysis",
        lessons: ["Asymptotic Notations", "Master Theorem", "Recurrence Relations", "Space Complexity Analysis"]
      },
      {
        title: "Module 2: Advanced Linear Structures",
        lessons: ["Doubly & Circular Linked Lists", "Monotonic Stacks & Queues", "LRU Cache Implementation"]
      },
      {
        title: "Module 3: Non-Linear Structures",
        lessons: ["Binary Search Trees", "AVL & Red-Black Trees", "Trie & Prefix Trees", "Segment Trees"]
      },
      {
        title: "Module 4: Dynamic Programming & Graphs",
        lessons: ["0/1 Knapsack Pattern", "Longest Common Subsequence", "Dijkstra & Floyd-Warshall", "Topological Sort"]
      }
    ]
  },
  {
    id: "ece-digital-circuits",
    title: "Digital Logic Design & Verilog HDL",
    category: "ece",
    categoryLabel: "ECE Core",
    difficulty: "Beginner to Intermediate",
    level: "2nd Year",
    rating: 4.8,
    enrolledCount: 8900,
    duration: "36 Hours",
    lessonsCount: 42,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: true,
    instructor: "Prof. Priya Nair (VLSI Research Lead)",
    shortDesc: "From Boolean algebra and Karnaugh maps to FSM synthesis and FPGA programming in Verilog.",
    overview: "Understand how digital microprocessors think at the gate level. Build combinational and sequential logic circuits with practical industry HDL simulations.",
    tags: ["Digital Electronics", "Verilog", "FPGA", "ECE", "Hardware"],
    modules: [
      {
        title: "Module 1: Boolean Algebra & Logic Simplification",
        lessons: ["Boolean Theorems", "K-Map 4/5 Variables", "Quine-McCluskey Method", "Hazard Detection"]
      },
      {
        title: "Module 2: Combinational Circuit Design",
        lessons: ["Carry Lookahead Adders", "Multiplexers & Decoders", "ALU Architecture", "Verilog Behavioral Modeling"]
      },
      {
        title: "Module 3: Sequential Circuits & FSMs",
        lessons: ["Flip-Flops Timing & Setup/Hold", "Mealy & Moore State Machines", "Counters & Shift Registers"]
      }
    ]
  },
  {
    id: "prog-modern-python",
    title: "Modern Python for Engineers & AI",
    category: "programming",
    categoryLabel: "Programming",
    difficulty: "Beginner",
    level: "All Engineering Branches",
    rating: 4.95,
    enrolledCount: 22100,
    duration: "30 Hours",
    lessonsCount: 50,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: true,
    instructor: "Arjun Mehta (Lead AI Architect)",
    shortDesc: "Practical Python from ground zero to NumPy, Pandas, OOPs, Automation, and API construction.",
    overview: "Build real-world scripting, data processing, and backend skills with modern Python 3.12 idioms and best practices.",
    tags: ["Python", "Scripting", "Data Analysis", "OOPs", "Beginner Friendly"],
    modules: [
      {
        title: "Module 1: Python Core Essentials",
        lessons: ["Data Types & Memory Model", "List/Dict Comprehensions", "Generators & Iterators", "Decorators"]
      },
      {
        title: "Module 2: OOP & Design Principles",
        lessons: ["Classes & Dunder Methods", "Inheritance & Polymorphism", "Abstract Base Classes", "Error Handling"]
      },
      {
        title: "Module 3: Engineering Applications",
        lessons: ["NumPy Vectorization", "Pandas DataFrames", "Matplotlib Visualization", "FastAPI Microservices"]
      }
    ]
  },
  {
    id: "gate-cse-comprehensive",
    title: "GATE CSE 2026: Complete Strategy & Syllabus",
    category: "gate",
    categoryLabel: "GATE Prep",
    difficulty: "Advanced",
    level: "3rd & 4th Year / Aspirants",
    rating: 4.92,
    enrolledCount: 17800,
    duration: "120 Hours",
    lessonsCount: 140,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: true,
    instructor: "GATE All-India Rank 12 Mentor Panel",
    shortDesc: "Complete topic-wise coverage of OS, DBMS, TOC, Compiler Design, CN, COA, Math & Aptitude with 25-year PYQs.",
    overview: "Crack GATE CSE with top percentile. Comprehensive theory, standard textbook problem walk-throughs, and topic-wise mock tests.",
    tags: ["GATE CSE", "TOC", "OS", "DBMS", "Engineering Math", "PYQ 2000-2025"],
    modules: [
      {
        title: "Module 1: Theory of Computation & Compiler Design",
        lessons: ["DFA, NFA, Regular Expressions", "Pumping Lemma & CFLs", "Turing Machines & Decidability", "LL(1) & LR Parsing"]
      },
      {
        title: "Module 2: Operating Systems & Computer Architecture",
        lessons: ["Process Synchronization & Semaphores", "Virtual Memory & Paging", "Pipelining & Hazards", "Cache Coherence"]
      },
      {
        title: "Module 3: Database Management Systems",
        lessons: ["ER Modeling", "Relational Algebra & SQL", "Normalization BCNF/3NF", "Serializability & Recovery"]
      }
    ]
  },
  {
    id: "gate-ece-signal-mastery",
    title: "GATE ECE: Signals, Systems & Communications",
    category: "gate",
    categoryLabel: "GATE Prep",
    difficulty: "Advanced",
    level: "3rd & 4th Year / Aspirants",
    rating: 4.88,
    enrolledCount: 9400,
    duration: "85 Hours",
    lessonsCount: 95,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: false,
    instructor: "Prof. S. R. Raman (Ex-IISc)",
    shortDesc: "Master Fourier analysis, Laplace, Z-Transforms, Digital Communications, and Random Processes for GATE ECE.",
    overview: "Deep mathematical rigor and problem-solving shortcuts for GATE ECE aspirants targeting PSU jobs and IIT M.Tech seats.",
    tags: ["GATE ECE", "Signals & Systems", "DSP", "Analog Comm", "Digital Comm"],
    modules: [
      {
        title: "Module 1: Continuous & Discrete Signals",
        lessons: ["LTI System Properties", "Convolution & Impulse Response", "Fourier Series & Transforms"]
      },
      {
        title: "Module 2: Transforms & Filter Design",
        lessons: ["Laplace ROC & Stability", "Z-Transform Analysis", "IIR & FIR Filters"]
      }
    ]
  },
  {
    id: "found-class-11-12-maths",
    title: "Calculus & Algebra Foundation for Engineering",
    category: "class-11-12",
    categoryLabel: "11th & 12th / Foundation",
    difficulty: "Beginner to Intermediate",
    level: "Class 11 & 12 / JEE",
    rating: 4.9,
    enrolledCount: 16300,
    duration: "55 Hours",
    lessonsCount: 70,
    hasMCQ: true,
    hasPractice: true,
    hasTheory: true,
    featured: true,
    instructor: "V. Sharma (Senior JEE Math Mentor)",
    shortDesc: "Bridge the gap from High School Calculus, Coordinate Geometry & Vectors to 1st-Year University Mathematics.",
    overview: "Strong foundation in Differential Calculus, Integral Calculus, Matrices, Determinants, and Vector Algebra with visual intuition.",
    tags: ["JEE Math", "Calculus", "Vectors", "Matrices", "Class 11-12"],
    modules: [
      {
        title: "Module 1: Limits, Continuity & Differentiability",
        lessons: ["Standard Limits & L'Hopital", "Continuity Theorems", "Mean Value Theorems"]
      },
      {
        title: "Module 2: Integral Calculus & Differential Equations",
        lessons: ["Definite Integrals Properties", "Area Under Curves", "Linear Differential Equations"]
      }
    ]
  }
];

export const coursesData = [...baseCourses, frontendCourse];
