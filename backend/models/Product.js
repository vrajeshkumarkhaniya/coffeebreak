import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true
    },
    slug: {
      type: String,
      required: true,
      lowercase: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    shortDescription: {
      type: String,
      default: ''
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0
    },
    discountPrice: {
      type: Number,
      default: 0
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required']
    },
    images: {
      type: [String],
      default: []
    },
    ingredients: {
      type: [String],
      default: ['Espresso', 'Filtered Water', 'Organic Milk']
    },
    size: {
      type: String,
      default: 'Medium (12 oz)'
    },
    calories: {
      type: Number,
      default: 120
    },
    stock: {
      type: Number,
      required: true,
      default: 20,
      min: 0
    },
    available: {
      type: Boolean,
      default: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5
    },
    reviewCount: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
