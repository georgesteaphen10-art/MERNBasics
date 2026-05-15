const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
     rating: Number,
     productId: String,
     productName: String
   
});

const ProductData = mongoose.model('Product', productSchema);

module.exports = ProductData;
