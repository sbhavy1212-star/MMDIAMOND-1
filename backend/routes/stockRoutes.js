const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');
const { getAllStocks, uploadExcel, updateStock, deleteStock } = require('../controllers/stockController');

// Configure multer
const upload = multer({ dest: 'uploads/' });

router.get('/', getAllStocks);
router.post('/upload', auth, adminOnly, upload.single('file'), uploadExcel);
router.put('/:id', auth, adminOnly, updateStock);
router.delete('/:id', auth, adminOnly, deleteStock);

module.exports = router;
