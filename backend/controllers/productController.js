import Product from '../models/Product.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Get all products with filtering, search, and sorting
// @route GET /api/products
export const getProducts = async (req, res, next) => {
  try {
    const { category, search, minPrice, maxPrice, available, featured, sort } = req.query;

    const query = {};

    if (category && category !== 'all') {
      query.category = { $regex: new RegExp(`^${category}$`, 'i') };
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tagline: { $regex: search, $options: 'i' } }
      ];
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (available !== undefined) {
      query.available = available === 'true';
    }

    if (featured !== undefined) {
      query.featured = featured === 'true';
    }

    let sortOptions = { createdAt: -1 }; // newest default
    if (sort === 'price-low') sortOptions = { price: 1 };
    if (sort === 'price-high') sortOptions = { price: -1 };
    if (sort === 'popularity') sortOptions = { reviewCount: -1, rating: -1 };

    const products = await Product.find(query).sort(sortOptions);

    return sendSuccess(res, 200, 'Products fetched successfully', products);
  } catch (error) {
    next(error);
  }
};

// @desc Get single product by ID or slug
// @route GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    let product;
    if (req.params.id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(req.params.id);
    } else {
      product = await Product.findOne({ slug: req.params.id });
    }

    if (!product) {
      return sendError(res, 404, 'Product not found');
    }

    return sendSuccess(res, 200, 'Product details fetched', product);
  } catch (error) {
    next(error);
  }
};

// @desc Create new product (Admin)
// @route POST /api/products
export const createProduct = async (req, res, next) => {
  try {
    const { name, category, description, shortDescription, price, discountPrice, image, stock, ingredients, size, calories, featured } = req.body;

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const product = await Product.create({
      name,
      slug,
      category,
      description,
      shortDescription: shortDescription || description.slice(0, 80),
      price: Number(price),
      discountPrice: Number(discountPrice || 0),
      image: image || '/menu_latte.png',
      stock: stock !== undefined ? Number(stock) : 20,
      available: Number(stock) > 0,
      ingredients: ingredients || ['Espresso', 'Filtered Water'],
      size: size || 'Medium (12 oz)',
      calories: calories ? Number(calories) : 120,
      featured: Boolean(featured)
    });

    return sendSuccess(res, 201, 'Product created successfully', product);
  } catch (error) {
    next(error);
  }
};

// @desc Update product (Admin)
// @route PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return sendError(res, 404, 'Product not found');

    const fields = ['name', 'category', 'description', 'shortDescription', 'price', 'discountPrice', 'image', 'stock', 'available', 'featured', 'ingredients', 'size', 'calories'];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    if (req.body.name) {
      product.slug = req.body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }

    if (req.body.stock !== undefined) {
      product.available = Number(req.body.stock) > 0;
    }

    const updatedProduct = await product.save();
    return sendSuccess(res, 200, 'Product updated successfully', updatedProduct);
  } catch (error) {
    next(error);
  }
};

// @desc Delete product (Admin)
// @route DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return sendError(res, 404, 'Product not found');

    await Product.findByIdAndDelete(req.params.id);
    return sendSuccess(res, 200, 'Product deleted successfully');
  } catch (error) {
    next(error);
  }
};
