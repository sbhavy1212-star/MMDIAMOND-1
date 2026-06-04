const Customer = require('../models/Customer');
const User = require('../models/User');

// Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().populate('userId', 'name email phone address');
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id).populate('userId', 'name email phone address');
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const { companyName, gstNumber } = req.body;
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { companyName, gstNumber },
      { new: true }
    ).populate('userId', 'name email phone address');

    res.json({ message: 'Customer updated successfully', customer });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
