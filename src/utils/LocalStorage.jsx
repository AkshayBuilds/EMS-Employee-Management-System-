const Employees = [
  {
    "id": 1,
    "email": "e@e.com",
    "password": "123",
    "firstName": "Rahul",
    "taskCount": {
      "active": 2,
      "completed": 3,
      "failed": 2,
      "newTask": 6
    },
    "tasks": [  
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Salessss Report",
        "taskDescription": "Compile the sales data for Q1 and create a final report.",
        "taskDate": "2025-02-10",
        "category": "Reporting"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Prepare Salessss Report 222",
        "taskDescription": "Compile the sales data for Q1 and create a final report.",
        "taskDate": "2025-02-10",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Client Meeting",
        "taskDescription": "Discuss requirements with new client for the upcoming project.",
        "taskDate": "2025-01-28",
        "category": "Meeting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Website Audit",
        "taskDescription": "Perform a detailed audit of the marketing website.",
        "taskDate": "2025-01-18",
        "category": "Technical"
      }
    ]
  },
  {
    "id": 2,
    "email": "employee2@example.com",
    "password": "123",
    "firstName": "Aman",
    "taskCount": {
      "active": 1,
      "completed": 1,
      "failed": 1,
      "newTask": 2
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Database Backup",
        "taskDescription": "Create and verify the backup of customer database.",
        "taskDate": "2025-02-09",
        "category": "Technical"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Fix Login Bug",
        "taskDescription": "Resolve the login authentication bug from mobile application.",
        "taskDate": "2025-01-21",
        "category": "Development"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Server Migration",
        "taskDescription": "Migrate internal server files to the new cloud system.",
        "taskDate": "2025-01-15",
        "category": "IT"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "UI Update",
        "taskDescription": "Update the UI of the dashboard analytics page.",
        "taskDate": "2025-02-05",
        "category": "Design"
      }
    ]
  },
  {
    "id": 3,
    "email": "employee3@example.com",
    "password": "123",
    "firstName": "Sanjay",
    "taskCount": {
      "active": 1,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Content Writing",
        "taskDescription": "Write a blog post on AI trends in 2025.",
        "taskDate": "2025-02-11",
        "category": "Content"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Keyword Research",
        "taskDescription": "Research SEO keywords for the next marketing campaign.",
        "taskDate": "2025-01-27",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Email Campaign Setup",
        "taskDescription": "Create email sequences for new user onboarding.",
        "taskDate": "2025-01-17",
        "category": "Marketing"
      }
    ]
  },
  {
    "id": 4,
    "email": "employee4@example.com",
    "password": "123",
    "firstName": "Vikram",
    "taskCount": {
      "active": 1,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Test Payment Gateway",
        "taskDescription": "Test all payment methods after version upgrade.",
        "taskDate": "2025-02-12",
        "category": "QA"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Bug Verification",
        "taskDescription": "Verify fixes from the last development sprint.",
        "taskDate": "2025-01-20",
        "category": "QA"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Performance Test",
        "taskDescription": "Perform load testing on the new API endpoints.",
        "taskDate": "2025-01-12",
        "category": "QA"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Write Test Cases",
        "taskDescription": "Create test case documentation for login module.",
        "taskDate": "2025-02-04",
        "category": "Documentation"
      }
    ]
  },
  {
    "id": 5,
    "email": "employee5@example.com",
    "password": "123",
    "firstName": "Deepak",
    "taskCount": {
      "active": 1,
      "completed": 1,
      "failed": 1,
      "newTask": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "taskTitle": "Customer Support Tickets",
        "taskDescription": "Resolve customer support tickets assigned this week.",
        "taskDate": "2025-02-11",
        "category": "Support"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "taskTitle": "Help Center Update",
        "taskDescription": "Update FAQ section with new product information.",
        "taskDate": "2025-01-25",
        "category": "Support"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "taskTitle": "Follow-Up Calls",
        "taskDescription": "Call customers who reported issues last week.",
        "taskDate": "2025-01-16",
        "category": "Communication"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failed": false,
        "taskTitle": "Feedback Analysis",
        "taskDescription": "Analyze customer feedback from January.",
        "taskDate": "2025-02-05",
        "category": "Analytics"
      }
    ]
  }
]


const admin = [
  {
    "id": 101,
    "email": "admin@example.com",
    "password": "123"
  }
]

export const  setlocalstorage = () => {
    localStorage.setItem('employees', JSON.stringify(Employees))
    localStorage.setItem('admin', JSON.stringify(admin))
}
export const getlocalstorage = () => {
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))
  
    return{employees, admin}

}