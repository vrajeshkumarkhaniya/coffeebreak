import Category from '../models/Category.js';
import { sendSuccess, sendError } from '../utils/sendResponse.js';

// @desc Get all active categories
// @route GET /api/categories
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ active: true }).sort({ name: 1 });
    return sendSuccess(res, 200, 'Categories fetched successfully', categories);
  } catch (error) {
    next(error);
  }
};

// @desc Create category (Admin)
// @route POST /api/categories
export const createCategory = async (req, res, next) => {
  try {
    const { name, description, image } = req.body;

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const categoryExists = await Category.findOne({ slug });
    if (categoryExists) {
      return sendError(res, 400, 'Category already exists');
    }

    const category = await Category.create({
      name,
      slug,
      description,
      image: image || '/menu_latte.png'
    });

    return sendSuccess(res, 201, 'Category created successfully', category);
  } catch (error) {
    next(error);
  }
};

// @desc Update category (Admin)
// @route PUT /api/categories/:id
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return sendError(res, 404, 'Category not found');

    const { name, description, image, active } = req.body;

    if (name) {
      category.name = name;
      category.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }
    if (description !== undefined) category.description = description;
    if (image) category.image = image;
    if (active !== undefined) category.active = active;

    const updatedCategory = await category.save();
    return sendSuccess(res, 200, 'Category updated successfully', updatedCategory);
  } catch (error) {
    next(error);
  }
};

// @desc Delete category (Admin)
// @route DELETE /api/categories/:id
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return sendError(res, 404, 'Category not found');

    await Category.findByIdAndDelete(req.params.id);
    return sendSuccess(res, 200, 'Category deleted successfully');
  } catch (error) {
    next(error);
  }
};
