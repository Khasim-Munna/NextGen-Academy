export const branchesData = [
  {
    id: "cse",
    name: "Computer Science & Engineering",
    shortName: "CSE",
    badge: "Most Popular",
    heroDesc: "The engineering backbone of software systems, artificial intelligence, cloud architecture, and cybersecurity.",
    careerPaths: [
      "Software Development Engineer (SDE / SWE)",
      "AI & Machine Learning Engineer",
      "Cloud & DevOps Architect",
      "Cybersecurity Analyst",
      "Systems Software Engineer"
    ],
    skillsLearned: ["Data Structures & Algorithms", "Operating Systems Internals", "Distributed Databases", "System Design", "Compilers", "Computer Networks"],
    semesters: [
      {
        semNumber: 1,
        title: "Semester 1: Engineering Foundations",
        subjects: [
          { code: "CS101", name: "Programming for Problem Solving in C", credits: 4 },
          { code: "MA101", name: "Linear Algebra & Calculus", credits: 4 },
          { code: "PH101", name: "Engineering Physics & Semiconductor Devices", credits: 4 },
          { code: "CS111", name: "Computing & Linux Fundamentals Lab", credits: 2 }
        ]
      },
      {
        semNumber: 2,
        title: "Semester 2: Computational Basics",
        subjects: [
          { code: "CS201", name: "Object-Oriented Programming with C++ / Java", credits: 4 },
          { code: "MA201", name: "Differential Equations & Transforms", credits: 4 },
          { code: "EC201", name: "Digital Logic Design & Microprocessors", credits: 4 },
          { code: "CS211", name: "OOP & GUI Development Lab", credits: 2 }
        ]
      },
      {
        semNumber: 3,
        title: "Semester 3: Core Algorithms & Theory",
        subjects: [
          { code: "CS301", name: "Data Structures and Algorithms", credits: 4 },
          { code: "CS302", name: "Discrete Mathematics & Graph Theory", credits: 4 },
          { code: "CS303", name: "Computer Organization & Architecture", credits: 4 },
          { code: "CS311", name: "DSA Implementation Lab", credits: 2 }
        ]
      },
      {
        semNumber: 4,
        title: "Semester 4: Systems & Software",
        subjects: [
          { code: "CS401", name: "Operating Systems Internals", credits: 4 },
          { code: "CS402", name: "Database Management Systems (DBMS)", credits: 4 },
          { code: "CS403", name: "Theory of Computation (Automata)", credits: 4 },
          { code: "CS411", name: "Unix Kernel & SQL Lab", credits: 2 }
        ]
      }
    ],
    recommendedProjects: [
      "Distributed Key-Value Store with Raft Consensus",
      "Full-Stack Real-Time Collaborative Code Editor",
      "AI-Powered Diagnostic Medical Scan Classifier"
    ]
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    shortName: "ECE",
    badge: "Core Hardware & AIOT",
    heroDesc: "Bridging physical electronic devices, signal processing algorithms, embedded systems, and wireless communications.",
    careerPaths: [
      "VLSI Design & Physical Synthesis Engineer",
      "Embedded Systems & Firmware Developer",
      "5G / Wireless RF Design Engineer",
      "Robotics & Control Systems Specialist"
    ],
    skillsLearned: ["Verilog / VHDL", "DSP Algorithms", "Analog Circuit Design", "Microcontrollers & ARM", "RF & Antenna Design", "FPGA Prototyping"],
    semesters: [
      {
        semNumber: 1,
        title: "Semester 1: Foundation Engineering",
        subjects: [
          { code: "EC101", name: "Basic Electrical & Circuit Theory", credits: 4 },
          { code: "MA101", name: "Engineering Mathematics I", credits: 4 },
          { code: "PH101", name: "Semiconductor Physics", credits: 4 },
          { code: "EC111", name: "Basic Electronics Workbench Lab", credits: 2 }
        ]
      },
      {
        semNumber: 2,
        title: "Semester 2: Circuit Analysis",
        subjects: [
          { code: "EC201", name: "Electronic Devices & Circuit Models", credits: 4 },
          { code: "EC202", name: "Network Analysis & Synthesis", credits: 4 },
          { code: "MA201", name: "Complex Variables & Transforms", credits: 4 },
          { code: "EC211", name: "Analog Circuits Simulation Lab (SPICE)", credits: 2 }
        ]
      }
    ],
    recommendedProjects: [
      "FPGA-Based RISC-V 5-Stage Pipelined Processor",
      "Autonomous Drone Flight Controller with Kalman Filter"
    ]
  },
  {
    id: "mechanical",
    name: "Mechanical Engineering",
    shortName: "ME",
    badge: "Robotics & Thermal Systems",
    heroDesc: "Designing machines, thermal power systems, manufacturing automation, and modern robotic mechanisms.",
    careerPaths: [
      "Automotive & EV Powertrain Engineer",
      "Robotics & Automation Specialist",
      "Thermal & HVAC Design Consultant"
    ],
    skillsLearned: ["Thermodynamics & Heat Transfer", "Solid Mechanics & FEA", "CAD / SolidWorks / ANSYS", "Robotics & Kinematics"],
    semesters: [
      {
        semNumber: 1,
        title: "Semester 1: Mechanics Fundamentals",
        subjects: [
          { code: "ME101", name: "Engineering Mechanics (Statics & Dynamics)", credits: 4 },
          { code: "ME102", name: "Engineering Graphics & CAD Drafting", credits: 3 },
          { code: "MA101", name: "Calculus & Multivariable Analysis", credits: 4 }
        ]
      }
    ],
    recommendedProjects: [
      "Regenerative Braking Test Bench for Electric Vehicles",
      "6-DOF Robotic Arm with Inverse Kinematics in ROS"
    ]
  },
  {
    id: "civil",
    name: "Civil Engineering",
    shortName: "CE",
    badge: "Smart Infrastructure",
    heroDesc: "Building resilient structures, sustainable transportation networks, geotechnics, and smart water resources.",
    careerPaths: [
      "Structural Design Engineer (BIM & ETABS)",
      "Transportation & Highway Planner",
      "Geotechnical & Foundation Engineer"
    ],
    skillsLearned: ["Structural Analysis", "Geotechnical Mechanics", "BIM / Revit / AutoCAD", "Hydraulics & Hydrology"],
    semesters: [
      {
        semNumber: 1,
        title: "Semester 1: Construction Fundamentals",
        subjects: [
          { code: "CE101", name: "Building Materials & Construction", credits: 4 },
          { code: "CE102", name: "Engineering Surveying I", credits: 3 },
          { code: "MA101", name: "Calculus & Linear Algebra", credits: 4 }
        ]
      }
    ],
    recommendedProjects: [
      "Earthquake-Resistant Base Isolation Model for High-Rise Towers",
      "AI-Based Pavement Crack Detection using Computer Vision"
    ]
  }
];
