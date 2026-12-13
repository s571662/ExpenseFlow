# ExpenseFlow – Personal Expense Management System

ExpenseFlow is a MERN stack web application for managing personal income and expenses. It provides a dashboard, transaction management, financial reports, and customizable display preferences.

## Features

- Dashboard showing total balance, income, and expenses.
- Add, edit, and delete transactions.
- Categorize income and expenses.
- Search and filter transactions.
- Sort transactions by date.
- Monthly financial reports and charts.
- Currency display preferences (USD, EUR, GBP, INR).
- Light and dark themes.
- Persistent user preferences.

## Technology Stack

- **Frontend:** React, Vite, CSS, Axios, Recharts, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas, Mongoose
- **API Testing:** Postman
- **Version Control:** Git and GitHub

## Project Structure

```text
ExpenseFlow/
├── client/
│   └── src/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ExpenseFlow
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Use your own MongoDB connection string. Never commit your actual `.env` file.

### 4. Start the backend

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/transactions` | Retrieve transactions |
| POST | `/api/transactions` | Create transaction |
| PUT | `/api/transactions/:id` | Update transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |

## Screenshots

Add application screenshots in the `screenshots/` folder.

<!-- Add screenshot links after confirming the image files are present. -->
### Dashboard
![ExpenseFlow Dashboard](screenshots/dashboard.png)

### Transactions
![ExpenseFlow Transactions](screenshots/transactions.png)

### Reports
![ExpenseFlow Reports](screenshots/reports.png)

### Settings
![ExpenseFlow Settings](screenshots/settings.png)
## Testing

- Tested transaction creation, retrieval, updating, and deletion using Postman.
- Verified MongoDB database connectivity.
- Tested dashboard calculations and transaction filters.
- Tested reports and charts.
- Verified currency and theme preferences persist after refreshing.
- Successfully built the frontend using `npm run build`.

## Limitations

- Authentication and multi-user support are not implemented.
- Currency preferences change display formatting only; they do not perform exchange-rate conversion.
- The profile information is currently a demonstration profile.

## Future Improvements

- Authentication and authorization.
- CSV and PDF exports.
- Budget tracking and spending alerts.
- Automated tests.

## Developer

Developed as a MERN stack project using MongoDB, Express.js, React, and Node.js.