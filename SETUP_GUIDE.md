# Quick Start Guide - Inventory Management System

## Step-by-Step Setup

### Step 1: Install Node.js Dependencies
```bash
cd backend
npm install
```

### Step 2: Setup MongoDB

**Option A: MongoDB Local Installation**
1. Download from: https://www.mongodb.com/try/download/community
2. Install MongoDB
3. Make sure MongoDB is running (mongod service should be active)

**Option B: MongoDB Atlas (Cloud - Free)**
1. Go to: https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update connection string in [backend/config/db.js](backend/config/db.js)

### Step 3: Create Admin Account
```bash
cd backend
node seedAdmin.js
```

This creates:
- **Email**: s.bhavy1212@gmail.com
- **Password**: Admin@123

⚠️ **Change this password after first login!**

### Step 4: Start Backend Server
```bash
cd backend
npm start
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

### Step 5: Open Frontend
- Install **Live Server** extension in VS Code
- Right-click on [frontend/index.html](frontend/index.html)
- Click "Open with Live Server"
- Opens at: http://localhost:3000 (or similar)

---

## How to Use

### For Admin (Company Owner)

1. **Login**
   - Email: s.bhavy1212@gmail.com
   - Password: Admin@123

2. **Upload Inventory**
   - Go to "Inventory" tab
   - Click "Upload Inventory"
   - Select Excel file with these columns:
     - productName
     - sku (unique product code)
     - quantity
     - price
     - category
     - description

3. **Manage Inventory**
   - View all products
   - Update quantities
   - Delete products

4. **View Customers**
   - Go to "Customers" tab
   - See all registered customers

### For Customers

1. **Register**
   - Click "Register" on login page
   - Fill in details
   - Click "Register"

2. **Login**
   - Use registered email and password

3. **View Products**
   - See all available inventory
   - Search by product name
   - Filter by category

---

## Creating Sample Excel File

### Method 1: Using Excel
1. Open Microsoft Excel
2. Create headers: productName, sku, category, quantity, price, description
3. Add your products (see example below)
4. Save as .xlsx format

### Method 2: Sample Data
```
productName          | sku     | category    | quantity | price | description
Diamond Ring 1CT     | SKU001  | Rings       | 50       | 45000 | Premium 1 Carat Ring
Diamond Necklace     | SKU002  | Necklaces   | 30       | 65000 | Elegant Pendant
Diamond Earrings     | SKU003  | Earrings    | 25       | 35000 | Classic Studs
```

---

## Troubleshooting

### ❌ "Cannot find module" errors
**Solution**: Run `npm install` in the backend folder

### ❌ "MongoDB connection failed"
**Solution**: 
- Make sure MongoDB is running
- Check connection string in config/db.js
- Try MongoDB Atlas if local doesn't work

### ❌ "Port 5000 already in use"
**Solution**: 
- Change port in backend/server.js
- Or close application using port 5000

### ❌ "CORS error" (frontend can't connect to backend)
**Solution**: Make sure backend is running on http://localhost:5000

### ❌ "Can't upload Excel"
**Solution**:
- Must be logged in as admin
- File must be .xlsx or .xls format
- Check column names match exactly

---

## File Structure Summary

```
backend/
  ├── server.js              ← Main server file
  ├── seedAdmin.js           ← Create admin account
  ├── package.json           ← Dependencies
  ├── .env                   ← Configuration
  ├── config/
  │   └── db.js              ← Database connection
  ├── models/                ← Database models
  ├── controllers/           ← Business logic
  ├── routes/                ← API routes
  └── middleware/            ← Authentication

frontend/
  ├── index.html             ← Main page
  ├── script.js              ← JavaScript logic
  ├── style.css              ← Styling
  └── admin.html             ← Optional admin page
```

---

## API Quick Reference

### Login
```
POST http://localhost:5000/api/auth/login
Body: { "email": "s.bhavy1212@gmail.com", "password": "Admin@123" }
Returns: { token, user info }
```

### Get All Products
```
GET http://localhost:5000/api/stocks
Header: Authorization: Bearer <token>
```

### Upload Excel
```
POST http://localhost:5000/api/stocks/upload
Header: Authorization: Bearer <token>
Body: FormData with 'file' field
```

---

## Default Ports

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000 (or as shown by Live Server)
- **MongoDB**: localhost:27017

---

## Security Notes ⚠️

1. Change the admin password immediately after first login
2. Change JWT_SECRET in .env file for production
3. Use environment variables for sensitive data
4. Deploy with HTTPS only
5. Keep MongoDB credentials secure

---

## Need Help?

Check the [README.md](../README.md) for complete documentation.

---

**You're all set! Start using your inventory management system! 🚀**
