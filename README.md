# HR Management Backend API

A RESTful API for HR Management built with Node.js, TypeScript, Express, Knex, and MySQL.

## Features

- JWT-based authentication for HR users
- CRUD operations for employees with photo upload support
- Attendance tracking with upsert functionality
- Monthly attendance reports with late arrival tracking
- Input validation using Joi
- Clean OOP architecture with TypeScript

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MySQL
- **Query Builder**: Knex.js
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Joi
- **File Upload**: Multer
- **Code Quality**: ESLint, Prettier

## Prerequisites

- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

   Update `.env` with your database credentials:
   ```env
   PORT=3000
   NODE_ENV=development

   DB_HOST=localhost
   DB_PORT=3306
   DB_NAME=hr_management
   DB_USER=root
   DB_PASSWORD=your_password

   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=24h

   UPLOAD_PATH=./uploads
   ```

4. **Create the database**
   ```bash
   mysql -u root -p -e "CREATE DATABASE hr_management;"
   ```

5. **Run database migrations**
   ```bash
   npm run migrate
   ```

6. **Seed the database (optional)**
   ```bash
   npm run seed
   ```

   Or run both together:
   ```bash
   npm run db:setup
   ```

## Running the Application

### Development mode
```bash
npm run dev
```

### Production mode
```bash
npm run build
npm start
```

The server will start at `http://localhost:3000`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | HR user login |

### Employees

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | List all employees (with pagination & search) |
| GET | `/employees/:id` | Get a single employee |
| POST | `/employees` | Create a new employee (multipart/form-data) |
| PUT | `/employees/:id` | Update an employee |
| DELETE | `/employees/:id` | Delete an employee |

### Attendance

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/attendance` | List attendance entries |
| GET | `/attendance/:id` | Get a single attendance entry |
| POST | `/attendance` | Create/update attendance (upsert) |
| PUT | `/attendance/:id` | Update an attendance entry |
| DELETE | `/attendance/:id` | Delete an attendance entry |

### Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/reports/attendance` | Monthly attendance summary |

## API Usage Examples

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@hrm.com", "password": "admin123"}'
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "admin@hrm.com",
      "name": "Admin User"
    }
  }
}
```

### Get Employees (with search)
```bash
curl -X GET "http://localhost:3000/employees?search=rahim&page=1&limit=10" \
  -H "Authorization: Bearer <your_token>"
```

### Create Employee (with photo)
```bash
curl -X POST http://localhost:3000/employees \
  -H "Authorization: Bearer <your_token>" \
  -F "name=New Employee" \
  -F "age=25" \
  -F "designation=Developer" \
  -F "hiring_date=2024-01-01" \
  -F "date_of_birth=1999-01-01" \
  -F "salary=50000" \
  -F "photo=@/path/to/photo.jpg"
```

### Record Attendance
```bash
curl -X POST http://localhost:3000/attendance \
  -H "Authorization: Bearer <your_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "employee_id": 1,
    "date": "2024-01-15",
    "check_in_time": "09:30:00"
  }'
```

### Get Attendance Report
```bash
curl -X GET "http://localhost:3000/reports/attendance?month=2024-01&employee_id=1" \
  -H "Authorization: Bearer <your_token>"
```

Response:
```json
{
  "success": true,
  "message": "Attendance report generated successfully",
  "data": {
    "month": "2024-01",
    "report": [
      {
        "employee_id": 1,
        "name": "John Doe",
        "days_present": 20,
        "times_late": 3
      }
    ]
  }
}
```

## Project Structure

```
hr-management/
├── src/
│   ├── config/           # Configuration files
│   │   ├── database.ts   # Knex database configuration
│   │   └── multer.ts     # File upload configuration
│   ├── controllers/      # Request handlers
│   ├── database/
│   │   ├── migrations/   # Database migrations
│   │   └── seeds/        # Database seed files
│   ├── middlewares/      # Express middlewares
│   ├── models/           # Data models (OOP)
│   ├── routes/           # API route definitions
│   ├── services/         # Business logic
│   ├── types/            # TypeScript type definitions
│   ├── validations/      # Joi validation schemas
│   ├── app.ts            # Express app configuration
│   └── server.ts         # Server entry point
├── uploads/              # Uploaded files directory
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── database.sql          # SQL schema and seed data
├── knexfile.ts           # Knex configuration
├── package.json          # Project dependencies
├── README.md             # Project documentation
└── tsconfig.json         # TypeScript configuration
```

## Default Credentials

After running seeds, you can login with:

| Email | Password |
|-------|----------|
| admin@hrm.com | admin123 |
| hr@hrm.com | hr123456 |

## Late Arrival Rule

An employee is considered late if their check-in time is after **09:45:00**.

## License

ISC
