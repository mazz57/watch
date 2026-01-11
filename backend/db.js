const mongoose = require('mongoose');
const Product = require('./models/Product');
const Settings = require('./models/Settings');

// Connect to MongoDB
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chronostore', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB connected');
    
    // Initialize default settings if they don't exist
    const settingsCount = await Settings.countDocuments();
    if (settingsCount === 0) {
      await Settings.create({
        whatsappNumber: '+1234567890',
        messageTemplate: 'Hi, I want to order {product_name} (Qty: {quantity}). Price: ${price}. Order ID: {order_id}'
      });
      console.log('Default settings created');
    }
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

module.exports = {
  connectDB,
  Product,
  Settings
};

