const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  whatsappNumber: {
    type: String,
    default: '+1234567890'
  },
  messageTemplate: {
    type: String,
    default: 'Hi, I want to order {product_name} (Qty: {quantity}). Price: ${price}. Order ID: {order_id}'
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Settings', settingsSchema);
