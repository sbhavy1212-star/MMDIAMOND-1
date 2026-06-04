# Inventory Management System

A complete web-based inventory management system with admin and customer roles.

## Features

- **Admin Dashboard**: 
  - Upload inventory from Excel files
  - Manage stock levels
  - View and manage customers
  - Only admin can upload inventory

- **Customer Dashboard**:
  - View available products
  - Search and filter inventory
  - See product details and prices

- **Authentication**:
  - User registration and login
  - Role-based access control (Admin/Customer)
  - JWT token-based authentication

## System Requirements

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Modern web browser

## Installation

### 1. Setup Backend

```bash
cd backend
npm install
```

### 2. Setup MongoDB

Install MongoDB locally or use MongoDB Atlas cloud:
- **Local**: Download from https://www.mongodb.com/try/download/community
- **Cloud**: Sign up at https://www.mongodb.com/cloud/atlas (free tier available)

Update the MongoDB connection string in [backend/config/db.js](backend/config/db.js) if needed.

### 3. Run Backend

```bash
cd backend
npm start
```

The server will run on: `http://localhost:5000`

### 4. Run Frontend

Open [frontend/index.html](frontend/index.html) in your browser (use Live Server or similar)

## Default Test Accounts

### Admin Account (create manually)
- **Email**: admin@company.com
- **Password**: admin123
- **Role**: admin

### Customer Accounts (register via website)
- Register new customer accounts through the "Register" page

## Excel Upload Format

When uploading inventory, use an Excel file with these columns:

| Column | Type | Required |
|--------|------|----------|
| productName | Text | Yes |
| sku | Text | Yes |
| category | Text | No |
| quantity | Number | Yes |
| price | Number | Yes |
| description | Text | No |

**Example**: Create an Excel file with headers and add your products.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user info

### Inventory (Stock)
- `GET /api/stocks` - Get all products
- `POST /api/stocks/upload` - Upload Excel (Admin only)
- `PUT /api/stocks/:id` - Update product (Admin only)
- `DELETE /api/stocks/:id` - Delete product (Admin only)

### Customers
- `GET /api/customers` - Get all customers (Admin only)
- `GET /api/customers/:id` - Get customer details
- `PUT /api/customers/:id` - Update customer info

## Troubleshooting

### Backend won't start
- Make sure MongoDB is running
- Check if port 5000 is available
- Run `npm install` to install dependencies

### Can't upload Excel
- Make sure you're logged in as admin
- Check Excel file format matches required columns
- File must be .xlsx or .xls format

### Frontend not loading
- Use a local web server (Live Server extension recommended)
- Check browser console for errors
- Make sure backend is running

## File Structure

```
MMDIAMOND 1/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── customerController.js
│   │   └── stockController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── adminOnly.js
│   ├── models/
│   │   ├── Customer.js
│   │   ├── Stock.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── customerRoutes.js
│   │   └── stockRoutes.js
│   ├── uploads/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── admin.html (optional advanced admin panel)
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── assets/
└── README.md
```

## Next Steps

1. Install backend dependencies: `npm install` in the backend folder
2. Ensure MongoDB is running
3. Start the backend: `npm start`
4. Open frontend in browser
5. **Create Admin Account**: Register first time with admin role (modify to auto-create admin)
6. Test upload with sample Excel file
7. Register customer accounts and test

## Future Enhancements

- Add order management system
- Email notifications
- Advanced reporting and analytics
- Payment integration
- Mobile app version
- Inventory alerts for low stock
- User dashboard customization

---

Built with Express.js, MongoDB, and Vanilla JavaScript
