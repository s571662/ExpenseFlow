# ExpenseFlow – Personal Expense Management System

ExpenseFlow is a personal expense management web application built using the MERN stack. It helps users track income and expenses, manage transactions, and visualize their financial activity through an interactive dashboard and reports.

## Features

- **Dashboard:** View total balance, income, and expenses.
- **Transaction Management:** Add, edit, and delete transactions.
- **Categories:** Organize income and expenses by category.
- **Search and Filters:** Search transactions and filter by type and category.
- **Sorting:** Sort transactions by date.
- **Reports:** Visualize monthly income and expenses using charts.
- **Currency Preferences:** Choose USD, EUR, GBP, or INR for amount display.
- **Theme Preferences:** Switch between light and dark themes.
- **Persistent Settings:** Currency and theme preferences remain saved after refreshing.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| API Communication | Axios, REST API |
| Charts | Recharts |
| Icons | Lucide React |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Project Structure

```text
ExpenseFlow/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── services/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── transactionController.js
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── healthRoutes.js
│   │   └── transactionRoutes.js
│   ├── .env.example
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

## Screenshots

### Dashboard
![ExpenseFlow Dashboard](screenshots/dashboard.png)

### Transactions
![ExpenseFlow Transactions](screenshots/transactions.png)

### Reports
![ExpenseFlow Reports](screenshots/reports.png)

### Settings
![ExpenseFlow Settings](screenshots/settings.png)

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB connection string
- Git

### 1. Clone the repository

```bash
git clone https://github.com/s571662/ExpenseFlow.git
cd ExpenseFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory using `.env.example` as a template.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never commit your actual `.env` file.

### 4. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 5. Install frontend dependencies

Open a second terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/transactions` | Retrieve all transactions |
| POST | `/transactions` | Create a transaction |
| PUT | `/transactions/:id` | Update a transaction |
| DELETE | `/transactions/:id` | Delete a transaction |

## Testing

The following functionality was tested during development:

- Backend health endpoint.
- MongoDB database connection.
- Create, read, update, and delete transaction APIs using Postman.
- Dashboard balance, income, and expense calculations.
- Transaction search, filtering, and sorting.
- Editing and deleting transactions.
- Monthly reports and charts.
- Currency and theme preference persistence.
- Frontend production build using `npm run build`.

## Limitations

- Authentication and multi-user support are not implemented.
- Currency preferences change display formatting only; they do not convert amounts using exchange rates.
- Profile information is currently a demonstration profile.

## Future Improvements

- User authentication and authorization.
- CSV and PDF report exports.
- Budget tracking and spending alerts.
- Automated frontend and backend tests.

## Developer

Developed as a MERN stack project using MongoDB, Express.js, React, and Node.js.

## AI-Assisted Development – Code0

Code0 was used as an AI-assisted development and code-review tool during the development of ExpenseFlow. The activities focused on reviewing existing implementation, identifying potential issues, and improving project quality.

### Code0 Activities

**1. Backend Code Review**
- Reviewed `server/controllers/transactionController.js`, the transaction model, and API routes.
- Identified opportunities to improve request validation, error handling, HTTP status codes, and request-body allowlisting.
- Received recommendations for additional API test cases.
- Independently verified existing CRUD operations using Postman.

**2. Frontend Code Review**
- Reviewed `client/src/App.jsx` and `client/src/services/api.js`.
- Identified potential issues involving API errors, loading states, currency preferences, search handling, and delete operations.
- Received recommendations for improving component organization and API configuration.
- Independently verified the main frontend workflows.

**3. Documentation Review**
- Compared `README.md` against the actual project structure, package scripts, API routes, and screenshots.
- Identified improvements for setup instructions, API examples, testing documentation, and project structure.
- Verified that the four referenced screenshots exist in the repository.

**4. Security Review**
- Reviewed environment configuration, `.gitignore`, database connection, API routes, and frontend API configuration.
- Identified missing authentication, unrestricted CORS, request-body validation improvements, and error-message exposure.
- Checked that the environment file was ignored by Git and that the example environment file used placeholder values.

**5. Overall Project Assessment**
- Reviewed the architecture, functionality, maintainability, validation, documentation, and GitHub readiness.
- Received recommendations for authentication, automated testing, safer monetary calculations, environment-based API configuration, and component refactoring.
- Received junior/fresher portfolio recommendations and potential technical interview questions.

### Independent Verification and Outcomes

- Backend CRUD operations were tested using Postman.
- Frontend transaction workflows, search, filtering, editing, deletion, reports, currency preferences, and theme persistence were manually verified.
- The frontend production build completed successfully using `npm run build`.
- Code0 reviews were read-only. No project files were modified by these five Code0 activities.
- Automated tests were not executed as part of these Code0 reviews.

### How Code0 Helped

Code0 supported code review, debugging analysis, security awareness, documentation evaluation, and identification of potential improvements. Its recommendations were reviewed before considering implementation. Final project behavior was independently checked through manual testing and the production build.