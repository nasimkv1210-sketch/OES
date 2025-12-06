export const teacherDashboard_data = {
  totalsubjects: 12,
  totalstudents: 3,
  evaluatedpapers: 9,
  pendingevaluation: 240,
  attendance: 180,
  notifications: 95
};

export const evaluationDashboard = [
  {
    id: 1,
    subject: "Advanced Calculus",
    department: "Dept. of Mathematics",
    pendingPapers: 87,
    totalPapers: 120,
    evaluatedPapers: 33,
    dueInDays: 5,
    status: "pending", // pending | completed
    action: "Start Evaluating",
  },
  {
    id: 2,
    subject: "Digital Signal Processing",
    department: "Electrical Engineering",
    pendingPapers: 112,
    totalPapers: 120,
    evaluatedPapers: 8,
    dueInDays: 2,
    status: "pending",
    action: "Continue",
  },
  {
    id: 3,
    subject: "Quantum Physics",
    department: "Dept. of Physics",
    pendingPapers: 45,
    totalPapers: 50,
    evaluatedPapers: 5,
    dueInDays: 15,
    status: "pending",
    action: "Start Evaluating",
  },
  {
    id: 4,
    subject: "Organic Chemistry",
    department: "Dept. of Chemistry",
    pendingPapers: 0,
    totalPapers: 75,
    evaluatedPapers: 75,
    dueInDays: null,
    status: "completed",
    action: "View Report",
  },
  {
    id: 5,
    subject: "Modern European History",
    department: "Dept. of History",
    pendingPapers: 23,
    totalPapers: 100,
    evaluatedPapers: 77,
    dueInDays: 11,
    status: "pending",
    action: "Continue",
  },
];



// export const studentsData = [
//   {
//     id: 1,
//     name: "Aarav Nair",
//     registerNo: "REG2024001",
//     department: "Computer Science",
//     semester: 5,
//     subject: "Data Structures",
//     totalMarks: 100,
//     scoredMarks: 78,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 2,
//     name: "Diya Varma",
//     registerNo: "REG2024002",
//     department: "Computer Science",
//     semester: 5,
//     subject: "Data Structures",
//     totalMarks: 100,
//     scoredMarks: 64,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 3,
//     name: "Noah Mathew",
//     registerNo: "REG2024003",
//     department: "Electrical Engineering",
//     semester: 3,
//     subject: "Circuit Theory",
//     totalMarks: 100,
//     scoredMarks: 0,
//     status: "Pending",
//     evaluationStatus: "Not Evaluated"
//   },
//   {
//     id: 4,
//     name: "Ananya Joseph",
//     registerNo: "REG2024004",
//     department: "Mechanical Engineering",
//     semester: 7,
//     subject: "Thermodynamics",
//     totalMarks: 100,
//     scoredMarks: 92,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 5,
//     name: "Rahul Menon",
//     registerNo: "REG2024005",
//     department: "Civil Engineering",
//     semester: 1,
//     subject: "Engineering Mathematics",
//     totalMarks: 100,
//     scoredMarks: 41,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 6,
//     name: "Sneha Raj",
//     registerNo: "REG2024006",
//     department: "Computer Science",
//     semester: 5,
//     subject: "Data Structures",
//     totalMarks: 100,
//     scoredMarks: 0,
//     status: "Pending",
//     evaluationStatus: "Not Evaluated"
//   },
//   {
//     id: 7,
//     name: "Vishnu S",
//     registerNo: "REG2024007",
//     department: "Mechanical Engineering",
//     semester: 7,
//     subject: "Thermodynamics",
//     totalMarks: 100,
//     scoredMarks: 56,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 8,
//     name: "Meera Ramesh",
//     registerNo: "REG2024008",
//     department: "Electrical Engineering",
//     semester: 3,
//     subject: "Circuit Theory",
//     totalMarks: 100,
//     scoredMarks: 33,
//     status: "Fail",
//     evaluationStatus: "Evaluated"
//   },
//   {
//     id: 9,
//     name: "Adithya Pillai",
//     registerNo: "REG2024009",
//     department: "Civil Engineering",
//     semester: 1,
//     subject: "Engineering Mathematics",
//     totalMarks: 100,
//     scoredMarks: 0,
//     status: "Pending",
//     evaluationStatus: "Not Evaluated"
//   },
//   {
//     id: 10,
//     name: "Kavya Krishna",
//     registerNo: "REG2024010",
//     department: "Computer Science",
//     semester: 5,
//     subject: "Data Structures",
//     totalMarks: 100,
//     scoredMarks: 88,
//     status: "Pass",
//     evaluationStatus: "Evaluated"
//   }
// ];


export const studentsData = {
  1: [ // Advanced Calculus
    {
      id: 1,
      name: "Aarav Nair",
      roll: "AC001",
      status: "Pending"
    },
    {
      id: 2,
      name: "Diya Varma",
      roll: "AC002",
      status: "Completed"
    },
    {
      id: 3,
      name: "Kavya Krishna",
      roll: "AC003",
      status: "In Progress"
    }
  ],

  2: [ // Digital Signal Processing
    {
      id: 4,
      name: "Noah Mathew",
      roll: "DSP001",
      status: "Pending"
    },
    {
      id: 5,
      name: "Meera Ramesh",
      roll: "DSP002",
      status: "Completed"
    }
  ],

  3: [ // Quantum Physics
    {
      id: 6,
      name: "Ananya Joseph",
      roll: "QP001",
      status: "Pending"
    }
  ],

  4: [ // Organic Chemistry
    {
      id: 7,
      name: "Vishnu S",
      roll: "OC001",
      status: "Completed"
    },
    {
      id: 8,
      name: "Sneha Raj",
      roll: "OC002",
      status: "Completed"
    }
  ],

  5: [ // Modern European History
    {
      id: 9,
      name: "Rahul Menon",
      roll: "HIS001",
      status: "Pending"
    },
    {
      id: 10,
      name: "Adithya Pillai",
      roll: "HIS002",
      status: "In Progress"
    }
  ]
};
