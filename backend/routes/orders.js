const express = require('express');
const { Product, Settings } = require('../db');

const router = express.Router();

// Generate WhatsApp order message
router.post('/whatsapp', async (req, res) => {
  try {
    const { cartItems } = req.body;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ error: 'Empty cart' });
    }

    const orderId = 'ORD-' + Date.now();

    // Build order summary
    let orderDetails = `Order ID: ${orderId}\n\n`;
    let totalPrice = 0;
    const productNames = [];

    for (const item of cartItems) {
      const product = await Product.findById(item.id);
      if (product) {
        const itemTotal = product.price * item.quantity;
        totalPrice += itemTotal;
        orderDetails += `${productNames.length + 1}. ${product.name}\n   Qty: ${item.quantity} × $${product.price} = $${itemTotal}\n`;
        productNames.push(product.name);
      }
    }

    orderDetails += `\nTotal: $${totalPrice.toFixed(2)}`;

    // Get settings
    let settings = await Settings.findOne();
    if (!settings) {
      settings = await Settings.create({
        whatsappNumber: '+1234567890',
        messageTemplate: 'Hi, I want to order {product_name} (Qty: {quantity}). Price: ${price}. Order ID: {order_id}'
      });
    }

    // Format template with variables
    let message = settings.messageTemplate;
    message = message.replace('{product_name}', productNames.join(', '));
    message = message.replace('{quantity}', cartItems.reduce((sum, item) => sum + item.quantity, 0));
    message = message.replace('{price}', totalPrice.toFixed(2));
    message = message.replace('{order_id}', orderId);

    // Generate WhatsApp Web URL
    const whatsappNumber = settings.whatsappNumber.replace(/\D/g, '');
    const encodedMessage = encodeURIComponent(message + '\n\n' + orderDetails);
    const whatsappUrl = `https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedMessage}`;

    res.json({
      orderId,
      message,
      orderDetails,
      whatsappUrl,
      totalPrice
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate order' });
  }
});

module.exports = router;
