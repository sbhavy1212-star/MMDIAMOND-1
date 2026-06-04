const API_URL = 'http://localhost:5000/api';
let currentUser = null;
let token = localStorage.getItem('token');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  if (token) {
    verifyToken();
  }

  // Event listeners
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
  document.getElementById('uploadForm').addEventListener('submit', handleUploadExcel);
  document.getElementById('searchProduct').addEventListener('input', filterInventory);
  document.getElementById('filterCategory').addEventListener('input', filterInventory);
});

// Toggle between pages
function togglePage(pageName) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageName).classList.add('active');
}

// Navigate dashboard sections
function navigateTo(section) {
  document.querySelectorAll('.dashboard-section').forEach(s => s.classList.remove('active'));
  document.getElementById(section).classList.add('active');

  if (section === 'adminInventory') {
    loadInventory();
  } else if (section === 'adminCustomers') {
    loadCustomers();
  }
}

// LOGIN
async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));

      if (currentUser.role === 'admin') {
        togglePage('adminDashboard');
        loadInventory();
      } else {
        togglePage('customerDashboard');
        loadCustomerInventory();
      }

      document.getElementById('loginForm').reset();
    } else {
      alert(data.message || 'Login failed');
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('Login failed');
  }
}

// REGISTER
async function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;
  const phone = document.getElementById('regPhone').value;
  const address = document.getElementById('regAddress').value;
  const companyName = document.getElementById('regCompany').value;
  const gstNumber = document.getElementById('regGST').value;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        email,
        password,
        phone,
        address,
        companyName,
        gstNumber,
        role: 'customer'
      })
    });

    const data = await response.json();

    if (response.ok) {
      alert('Registration successful! Please login.');
      togglePage('loginPage');
      document.getElementById('registerForm').reset();
    } else {
      alert(data.message || 'Registration failed');
    }
  } catch (err) {
    console.error('Register error:', err);
    alert('Registration failed');
  }
}

// UPLOAD EXCEL
async function handleUploadExcel(e) {
  e.preventDefault();
  const fileInput = document.getElementById('excelFile');
  const formData = new FormData();
  formData.append('file', fileInput.files[0]);

  try {
    const response = await fetch(`${API_URL}/stocks/upload`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });

    const data = await response.json();

    if (response.ok) {
      alert(`Success! ${data.count} items uploaded.`);
      fileInput.value = '';
      loadInventory();
    } else {
      alert(data.message || 'Upload failed');
    }
  } catch (err) {
    console.error('Upload error:', err);
    alert('Upload failed');
  }
}

// LOAD INVENTORY (for admin)
async function loadInventory() {
  try {
    const response = await fetch(`${API_URL}/stocks`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const stocks = await response.json();
    const tableBody = document.getElementById('inventoryTable');
    tableBody.innerHTML = '';

    stocks.forEach(stock => {
      const row = `
        <tr>
          <td>${stock.productName}</td>
          <td>${stock.sku}</td>
          <td><input type="number" value="${stock.quantity}" onchange="updateStock('${stock._id}', 'quantity', this.value)"></td>
          <td>${stock.price}</td>
          <td>${stock.category}</td>
          <td>
            <button onclick="deleteStock('${stock._id}')">Delete</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    console.error('Load inventory error:', err);
  }
}

// LOAD CUSTOMER INVENTORY
async function loadCustomerInventory() {
  try {
    const response = await fetch(`${API_URL}/stocks`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const stocks = await response.json();
    const tableBody = document.getElementById('customerInventoryTable');
    tableBody.innerHTML = '';

    stocks.forEach(stock => {
      const row = `
        <tr>
          <td>${stock.productName}</td>
          <td>${stock.sku}</td>
          <td>${stock.quantity}</td>
          <td>₹${stock.price}</td>
          <td>${stock.category}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    console.error('Load customer inventory error:', err);
  }
}

// LOAD CUSTOMERS (for admin)
async function loadCustomers() {
  try {
    const response = await fetch(`${API_URL}/customers`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const customers = await response.json();
    const tableBody = document.getElementById('customersTable');
    tableBody.innerHTML = '';

    customers.forEach(customer => {
      const user = customer.userId;
      const row = `
        <tr>
          <td>${user.name}</td>
          <td>${user.email}</td>
          <td>${user.phone || 'N/A'}</td>
          <td>${customer.companyName || 'N/A'}</td>
          <td>
            <button onclick="viewCustomer('${customer._id}')">View</button>
          </td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } catch (err) {
    console.error('Load customers error:', err);
  }
}

// UPDATE STOCK
async function updateStock(id, field, value) {
  try {
    const response = await fetch(`${API_URL}/stocks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ [field]: field === 'quantity' ? parseInt(value) : value })
    });

    if (response.ok) {
      alert('Stock updated successfully');
    } else {
      alert('Update failed');
    }
  } catch (err) {
    console.error('Update error:', err);
    alert('Update failed');
  }
}

// DELETE STOCK
async function deleteStock(id) {
  if (!confirm('Are you sure you want to delete this item?')) return;

  try {
    const response = await fetch(`${API_URL}/stocks/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
      alert('Stock deleted successfully');
      loadInventory();
    } else {
      alert('Delete failed');
    }
  } catch (err) {
    console.error('Delete error:', err);
    alert('Delete failed');
  }
}

// FILTER INVENTORY
function filterInventory() {
  const searchValue = document.getElementById('searchProduct').value.toLowerCase();
  const categoryValue = document.getElementById('filterCategory').value.toLowerCase();
  const rows = document.querySelectorAll('#customerInventoryTable tr');

  rows.forEach(row => {
    const productName = row.cells[0].textContent.toLowerCase();
    const category = row.cells[4].textContent.toLowerCase();

    const matchSearch = productName.includes(searchValue);
    const matchCategory = !categoryValue || category.includes(categoryValue);

    row.style.display = matchSearch && matchCategory ? '' : 'none';
  });
}

// VIEW CUSTOMER
function viewCustomer(id) {
  alert('Customer details modal would open here');
}

// VERIFY TOKEN
async function verifyToken() {
  try {
    const response = await fetch(`${API_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    if (response.ok) {
      const user = await response.json();
      currentUser = user;

      if (user.role === 'admin') {
        togglePage('adminDashboard');
        loadInventory();
      } else {
        togglePage('customerDashboard');
        loadCustomerInventory();
      }
    } else {
      logout();
    }
  } catch (err) {
    logout();
  }
}

// LOGOUT
function logout() {
  token = null;
  currentUser = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  togglePage('loginPage');
}
