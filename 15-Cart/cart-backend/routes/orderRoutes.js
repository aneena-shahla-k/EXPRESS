const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// ശ്രദ്ധിക്കുക: തൽക്കാലം എറർ ഒഴിവാക്കാൻ authMiddleware നമ്മൾ ഇവിടെ ഇംപോർട്ട് ചെയ്യുന്നില്ല.

router.post('/', async (req, res) => {
  try {
    console.log("Order body data received:", req.body);

    const { items, subTotal, couponApplied, discountAmount, totalAmount } = req.body;

    // TODO: authMiddleware ശരിയാക്കിയ ശേഷം req.user._id എന്നാക്കുക
    // തൽക്കാലം ഡാറ്റാബേസിൽ സേവ് ആകാൻ നിങ്ങളുടെ Users കളക്ഷനിലുള്ള ഏതെങ്കിലും ഒരു വാലിഡ് Object ID ഇവിടെ നൽകുക
    // അല്ലെങ്കിൽ വെറുതെ ഒരു ഡമ്മി ഐഡി കൊടുക്കാം (ബാക്കെൻഡ് സ്കീമ റിക്വയർ ചെയ്യുന്നുണ്ടെങ്കിൽ മാത്രം)
    const userId = "65ecef32b1328905c488abcd"; 

    const newOrder = new Order({
      user: userId, 
      items,
      subTotal,
      couponApplied,
      discountAmount,
      totalAmount
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    console.error("Order Save Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Admin-u കാണാൻ വേണ്ടിയുള്ള റൂട്ട് (ഇതിൽ നിന്നും തൽക്കാലം protect, admin ഒഴിവാക്കി)
router.get('/admin/all', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
