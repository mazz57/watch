const express = require('express');
const authMiddleware = require('../middleware/auth');
const { Settings } = require('../db');

const router = express.Router();

// Get settings (protected)
router.get('/', authMiddleware, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({
        whatsappNumber: '+1234567890',
        messageTemplate: 'Hi, I want to order {product_name} (Qty: {quantity}). Price: ${price}. Order ID: {order_id}'
      });
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

// Update settings (protected)
router.put('/', authMiddleware, async (req, res) => {
  try {
    const { whatsappNumber, messageTemplate } = req.body;

    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = new Settings();
    }

    if (whatsappNumber) {
      settings.whatsappNumber = whatsappNumber;
    }

    if (messageTemplate) {
      settings.messageTemplate = messageTemplate;
    }

    settings.updatedAt = new Date();
    await settings.save();

    res.json(settings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

module.exports = router;
