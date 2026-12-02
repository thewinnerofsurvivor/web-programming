// Course data for the catalog.
// The first three entries keep the fields from the brief (id, title, instructor, credits);
// the extra fields (code, category, schedule, ...) feed the detail page.
const courses = [
  {
    id: 1,
    title: "Web Programming",
    instructor: "Dr. Toshpulatov",
    credits: 3,
    code: "CSE 2201",
    category: "Computing",
    level: "Year 2",
    schedule: "Mon & Fri, 10:00 to 11:30",
    room: "Lab B-204",
    description:
      "Build modern websites and single-page apps from the ground up: semantic HTML, responsive CSS, JavaScript and the DOM, then React components, state, effects, forms and client-side routing.",
    topics: ["HTML & CSS", "JavaScript & the DOM", "React components", "State & effects", "React Router"],
  },
  {
    id: 2,
    title: "Machine Learning Programming",
    instructor: "Dr. Muksimova",
    credits: 3,
    code: "CSE 3105",
    category: "Computing",
    level: "Year 3",
    schedule: "Tue & Thu, 13:00 to 14:30",
    room: "Lab C-110",
    description:
      "Turn data into predictions with Python. Covers preparing datasets, training and evaluating supervised models, avoiding overfitting, and an introduction to neural networks.",
    topics: ["NumPy & pandas", "Regression", "Classification", "Model evaluation", "Neural networks"],
  },
  {
    id: 3,
    title: "Database",
    instructor: "Dr. Syed Saqib Jamal",
    credits: 2,
    code: "CSE 2304",
    category: "Computing",
    level: "Year 2",
    schedule: "Wed, 09:00 to 11:00",
    room: "Room A-301",
    description:
      "Design, build and query relational databases. Students model data with ER diagrams, normalise schemas and write SQL for real-world reporting tasks.",
    topics: ["ER modelling", "Normalisation", "SQL queries", "Joins & aggregates", "Transactions"],
  },
  {
    id: 4,
    title: "Operating System",
    instructor: "Dr. Faisal",
    credits: 3,
    code: "CSE 3201",
    category: "Computing",
    level: "Year 3",
    schedule: "Mon & Wed, 14:00 to 15:30",
    room: "Room A-105",
    description:
      "Look under the hood of the computer: how an operating system manages processes, memory, files and devices, and how it keeps many programs running safely at the same time.",
    topics: ["Processes & threads", "CPU scheduling", "Memory management", "File systems", "Concurrency"],
  },
  {
    id: 5,
    title: "Consumer Behaviour",
    instructor: "Dr. Kim",
    credits: 3,
    code: "MKT 2150",
    category: "Business",
    level: "Year 2",
    schedule: "Thu, 10:00 to 12:00",
    room: "Room D-012",
    description:
      "Why do people buy what they buy? Explore the psychology and social forces behind consumer decisions, and how marketers use that insight to shape products and campaigns.",
    topics: ["Perception & motivation", "Attitudes", "Decision making", "Culture & groups", "Brand loyalty"],
  },
];
