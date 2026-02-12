# Placement Management System (PMS) 🚀

A comprehensive, role-based web application designed to streamline the college placement process. It manages student data, department approvals, and provides statistical overviews for administrators and management.

---

## 🏗️ Project Architecture

The project follows a **PERN** stack architecture (PostgreSQL, Express, React, Node.js):

- **Frontend**: React (Vite), Tailwind CSS, React Router v5.
- **Backend**: Node.js, Express, Sequelize ORM.
- **Database**: PostgreSQL (Configured for cloud databases like Neon DB).

---

## 🔑 Key Features & Roles

### 1. **Student** 🎓
- **Profile Management**: Maintain personal details, schooling (10th/12th/Diploma), and Engineering CGPA (Semester-wise).
- **Skillset Tags**: Add and manage technical skills.
- **Placement Willingness**: Toggle status for placement eligibility.
- **Photo Integration**: Support for Google Drive-hosted profile photos.

### 2. **Staff (Tutors/Coordinators)** 👨‍🏫
- **Verification**: Verify and approve student registrations for their assigned sections.
- **Data Management**: Edit or remove student records within their department.
- **Dashboard Stats**: Real-time count of approved vs. pending students.

### 3. **HOD (Head of Department)** 🏛️
- **Staff Approval**: Verify staff registrations for their department.
- **Department Overview**: Access total student counts and staff performance stats.
- **Student View**: Global view of all verified students in the department.

### 4. **Principal** 🏫
- **Admin Overview**: High-level statistical dashboard for the entire college.
- **Department Metrics**: View total staff and student counts across all branches.

### 5. **Admin** ⚙️
- **Infrastructure Management**: Add/Remove Departments and Sections.
- **HOD Verification**: Approve newly registered HODs.
- **Global Data Export**: Export all student data in CSV format for placement companies.

---

## 🛠️ Tech Stack Details

- **Frontend**:
  - `react-router-dom`: SPA Navigation.
  - `react-toastify`: Rich, interactive notifications.
  - `jwt-decode`: Client-side token handling.
  - `axios`: API communication.
  - `headlessui`: Modern UI components.
- **Backend**:
  - `bcryptjs`: Password hashing security.
  - `jsonwebtoken (JWT)`: Secure authentication flow.
  - `sequelize`: Database abstraction and migrations.
  - `cors`: Cross-Origin Resource Sharing for frontend connectivity.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database (Local or Cloud-based)

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Ajkrish32/Placement-Management-System-PMS-.git
   cd Placement-Management-System-PMS-
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   Create a `.env` file in the `backend` folder:
   ```env
   PORT=5000
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_secret_key
   ```
   Run the backend:
   ```bash
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```

---

## 🔐 Default Credentials (Super Users)
| Role | Email | Password |
|------|-------|----------|
| **Admin** | `admin@gmail.com` | `123` |
| **Principal** | `principal@gmail.com` | `123` |

---

## 📄 License
This project is developed for educational and institutional placement management purposes.
