const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const jwt = require('jsonwebtoken');
const multer = require('multer');

/* =========================
   MULTER CONFIG
========================= */

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }

});

const upload = multer({ storage });

/* =========================
   VERIFY ADMIN
========================= */

const verifyAdmin = (req, res, next) => {

  const token =
    req.header('Authorization')?.split(' ')[1];

  if (!token) {
    return res
      .status(401)
      .json({ msg: 'No token, authorization denied' });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    if (decoded.role !== 'admin') {
      return res
        .status(403)
        .json({ msg: 'Access denied. Admins only.' });
    }

    req.user = decoded;

    next();

  } catch (err) {

    res.status(401).json({
      msg: 'Token is not valid'
    });

  }
};

/* =========================
   GET ALL PRODUCTS
========================= */

router.get('/', async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (err) {

    res.status(500).send('Server Error');

  }

});

/* =========================
   ADD PRODUCT
========================= */

router.post(
  '/',
  verifyAdmin,
  upload.single('image'),

  async (req, res) => {

    try {

      const { name, price, description } = req.body;

      const image = req.file
        ? `http://localhost:5001/uploads/${req.file.filename}`
        : '';

      const newProduct = new Product({
        name,
        price,
        description,
        image
      });

      const product = await newProduct.save();

      res.json(product);

    } catch (err) {

      console.log(err);

      res.status(500).send('Server Error');

    }

  }
);

module.exports = router;