const Stock = require('../models/Stock');
const XLSX = require('xlsx');
const fs = require('fs');

// Get all stocks
exports.getAllStocks = async (req, res) => {
  try {
    const stocks = await Stock.find().populate('uploadedBy', 'name email');
    res.json(stocks);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Upload Excel file (Admin only)
exports.uploadExcel = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Read Excel file
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

    // Validate data format
    if (!data.length) {
      return res.status(400).json({ message: 'Excel file is empty' });
    }

    // Insert stocks
    const stocks = data.map(item => ({
      productName: item.productName || item['Product Name'] || '',
      sku: item.sku || item['SKU'] || '',
      category: item.category || item['Category'] || '',
      quantity: parseInt(item.quantity) || parseInt(item['Quantity']) || 0,
      price: parseFloat(item.price) || parseFloat(item['Price']) || 0,
      description: item.description || item['Description'] || '',
      uploadedBy: req.user.userId,
    }));

    // Check for duplicate SKUs
    const existingSKUs = await Stock.find({
      sku: { $in: stocks.map(s => s.sku) }
    });

    if (existingSKUs.length > 0) {
      // Update existing stocks
      for (let stock of stocks) {
        await Stock.updateOne(
          { sku: stock.sku },
          { ...stock, lastUpdated: Date.now() },
          { upsert: true }
        );
      }
    } else {
      // Insert new stocks
      await Stock.insertMany(stocks);
    }

    // Delete uploaded file
    fs.unlinkSync(req.file.path);

    res.json({
      message: 'Stocks uploaded successfully',
      count: stocks.length,
    });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Update stock
exports.updateStock = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, quantity, price, description } = req.body;

    const stock = await Stock.findByIdAndUpdate(
      id,
      { productName, quantity, price, description, lastUpdated: Date.now() },
      { new: true }
    );

    res.json({ message: 'Stock updated successfully', stock });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Delete stock
exports.deleteStock = async (req, res) => {
  try {
    const { id } = req.params;
    await Stock.findByIdAndDelete(id);
    res.json({ message: 'Stock deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
