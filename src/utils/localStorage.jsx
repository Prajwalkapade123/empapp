

const employees = [
  {
    id: 1,
    firstName: "Rahul",
    password: "123",
    email: "employee1@company.com",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Prepare sales report",
        description: "Compile monthly sales data and prepare report",
        date: "2026-01-02",
        category: "Reporting",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Client follow-up",
        description: "Follow up with pending client emails",
        date: "2026-01-03",
        category: "Communication",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Update CRM",
        description: "Update customer information in CRM",
        date: "2026-01-01",
        category: "Data Entry",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  },

  {
    id: 2,
    firstName: "Amit",
    password: "123",
    email: "employee2@company.com",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Bug fixing",
        description: "Fix login page validation bug",
        date: "2026-01-02",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Code review",
        description: "Review pull requests from team",
        date: "2026-01-03",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Unit testing",
        description: "Write unit tests for auth module",
        date: "2026-01-01",
        category: "Testing",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Deploy build",
        description: "Deploy latest build to staging",
        date: "2025-12-31",
        category: "DevOps",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 3,
    firstName: "Priya",
    password: "123",
    email: "employee3@company.com",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Design homepage",
        description: "Create homepage wireframe",
        date: "2026-01-02",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Update brand assets",
        description: "Update logo and color palette",
        date: "2026-01-01",
        category: "Design",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Client presentation",
        description: "Prepare UI presentation for client",
        date: "2026-01-03",
        category: "Presentation",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      }
    ]
  },

  {
    id: 4,
    firstName: "Suresh",
    password: "123",
    email: "employee4@company.com",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        title: "Inventory check",
        description: "Verify warehouse inventory",
        date: "2026-01-02",
        category: "Operations",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Supplier call",
        description: "Discuss shipment delays",
        date: "2026-01-01",
        category: "Operations",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      },
      {
        title: "Order processing",
        description: "Process pending orders",
        date: "2026-01-03",
        category: "Logistics",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Stock audit",
        description: "Audit damaged items",
        date: "2025-12-30",
        category: "Audit",
        active: false,
        newTask: false,
        completed: false,
        failed: true
      }
    ]
  },

  {
    id: 5,
    firstName: "Neha",
    password: "123",
    email: "employee5@company.com",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        title: "Recruitment screening",
        description: "Screen resumes for developer role",
        date: "2026-01-02",
        category: "HR",
        active: true,
        newTask: true,
        completed: false,
        failed: false
      },
      {
        title: "Interview scheduling",
        description: "Schedule candidate interviews",
        date: "2026-01-03",
        category: "HR",
        active: true,
        newTask: false,
        completed: false,
        failed: false
      },
      {
        title: "Policy update",
        description: "Update company leave policy",
        date: "2026-01-01",
        category: "HR",
        active: false,
        newTask: false,
        completed: true,
        failed: false
      }
    ]
  }
];


const admin = [
  {
    id: 100,
    password: "123",
    email: "admin@company.com"
  }
];


const setLocalStrorage =()=>{
    localStorage.setItem('employees', JSON.stringify(employees))
    localStorage.setItem('admin', JSON.stringify(admin))

}


export default setLocalStrorage;


export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return{employees,admin};
 
};

