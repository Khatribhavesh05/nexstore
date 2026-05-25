const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    category: {
      type: String,
      enum: ['laptops', 'phones', 'earbuds', 'keyboards', 'monitors', 'wearables', 'cameras', 'tablets'],
      required: true,
    },
    stock: { type: Number, required: true, min: 0, default: 0 },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
