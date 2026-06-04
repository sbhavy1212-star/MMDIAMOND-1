const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const { getAllCustomers, getCustomerById, updateCustomer } = require('../controllers/customerController');

router.get('/', auth, adminOnly, getAllCustomers);
router.get('/:id', auth, getCustomerById);
router.put('/:id', auth, updateCustomer);

module.exports = router;
