import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import User from '../models/User.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from backend/.env explicitly with override: true
dotenv.config({ path: path.resolve(__dirname, '../.env'), override: true });
dotenv.config({ path: path.resolve(process.cwd(), 'backend/.env'), override: true });
dotenv.config({ path: path.resolve(process.cwd(), '.env'), override: true });

const categoriesData = [
  { name: 'Hot Coffee', slug: 'hot-coffee', description: 'Freshly brewed hot espresso beverages.', image: '/menu_espresso.png' },
  { name: 'Cold Coffee', slug: 'cold-coffee', description: 'Chilled, refreshing cold brews and iced coffees.', image: '/menu_cold_brew.png' },
  { name: 'Specialty', slug: 'specialty', description: 'Signature handcrafted artisanal brews and flavored lattes.', image: '/menu_caramel_macchiato.png' },
  { name: 'Tea', slug: 'tea', description: 'Organic loose leaf tea blends and matcha specials.', image: '/menu_vanilla_latte.png' },
  { name: 'Desserts', slug: 'desserts', description: 'Freshly baked pastries, croissants, and sweet treats.', image: '/menu_latte.png' }
];

const productsData = [
  {
    name: 'Espresso',
    slug: 'espresso',
    category: 'Hot Coffee',
    description: 'Robust, full-bodied single shot with rich hazelnut crema and chocolatey undertones.',
    shortDescription: 'Rich single shot espresso with dense crema.',
    price: 4.50,
    discountPrice: 0,
    image: '/menu_espresso.png',
    ingredients: ['100% Arabica Coffee Beans', 'Filtered Water'],
    size: 'Single Shot (1.5 oz)',
    calories: 5,
    stock: 50,
    available: true,
    featured: true,
    rating: 4.9,
    reviewCount: 28
  },
  {
    name: 'Double Espresso',
    slug: 'double-espresso',
    category: 'Hot Coffee',
    description: 'Double shot of concentrated dark roast espresso delivering an intense flavor kick.',
    shortDescription: 'Double shot dark roast espresso.',
    price: 5.00,
    discountPrice: 0,
    image: '/menu_espresso.png',
    ingredients: ['Double Shot Arabica Espresso'],
    size: 'Double Shot (3.0 oz)',
    calories: 10,
    stock: 45,
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 19
  },
  {
    name: 'Cappuccino',
    slug: 'cappuccino',
    category: 'Hot Coffee',
    description: 'Equal parts espresso, silky steamed milk, and a dense layer of airy microfoam froth.',
    shortDescription: 'Classic espresso topped with rich airy milk froth.',
    price: 5.50,
    discountPrice: 0,
    image: '/menu_cappuccino.png',
    ingredients: ['Espresso', 'Steamed Whole Milk', 'Milk Foam'],
    size: 'Medium (12 oz)',
    calories: 140,
    stock: 40,
    available: true,
    featured: true,
    rating: 5.0,
    reviewCount: 42
  },
  {
    name: 'Caffè Latte',
    slug: 'caffe-latte',
    category: 'Hot Coffee',
    description: 'Espresso poured over rich steamed microfoam milk with signature hand-poured bar art.',
    shortDescription: 'Smooth espresso with velvety steamed milk.',
    price: 5.90,
    discountPrice: 0,
    image: '/menu_latte.png',
    ingredients: ['Espresso', 'Steamed Microfoam Milk'],
    size: 'Medium (12 oz)',
    calories: 180,
    stock: 60,
    available: true,
    featured: true,
    rating: 4.9,
    reviewCount: 35
  },
  {
    name: 'Mocha',
    slug: 'mocha',
    category: 'Hot Coffee',
    description: 'Perfect balance of espresso, velvety steamed milk, and deep rich Dutch dark chocolate.',
    shortDescription: 'Espresso infused with rich Belgian cocoa.',
    price: 6.20,
    discountPrice: 0,
    image: '/menu_mocha.png',
    ingredients: ['Espresso', 'Dark Chocolate Cocoa', 'Steamed Milk', 'Whipped Cream'],
    size: 'Medium (12 oz)',
    calories: 290,
    stock: 35,
    available: true,
    featured: true,
    rating: 4.9,
    reviewCount: 31
  },
  {
    name: 'Americano',
    slug: 'americano',
    category: 'Hot Coffee',
    description: 'Double shot of rich espresso diluted with hot filtered water for a clean, intense flavor.',
    shortDescription: 'Clean double espresso with hot spring water.',
    price: 4.20,
    discountPrice: 0,
    image: '/menu_americano.png',
    ingredients: ['Double Espresso', 'Hot Water'],
    size: 'Medium (12 oz)',
    calories: 15,
    stock: 50,
    available: true,
    featured: false,
    rating: 4.7,
    reviewCount: 16
  },
  {
    name: 'Flat White',
    slug: 'flat-white',
    category: 'Hot Coffee',
    description: 'Ristretto espresso shots poured with fine microfoam milk for a velvety espresso finish.',
    shortDescription: 'Intense ristretto espresso with microfoam milk.',
    price: 5.80,
    discountPrice: 0,
    image: '/menu_flat_white.png',
    ingredients: ['Double Ristretto Shot', 'Steamed Microfoam Milk'],
    size: 'Small (8 oz)',
    calories: 120,
    stock: 30,
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 22
  },
  {
    name: 'Caramel Macchiato',
    slug: 'caramel-macchiato',
    category: 'Specialty',
    description: 'Freshly steamed vanilla-infused milk marked with dark espresso and golden caramel drizzle.',
    shortDescription: 'Vanilla milk marked with espresso and golden caramel.',
    price: 6.50,
    discountPrice: 0,
    image: '/menu_caramel_macchiato.png',
    ingredients: ['Espresso', 'Vanilla Syrup', 'Steamed Milk', 'Caramel Drizzle'],
    size: 'Medium (12 oz)',
    calories: 250,
    stock: 25,
    available: true,
    featured: true,
    rating: 5.0,
    reviewCount: 54
  },
  {
    name: 'Vanilla Latte',
    slug: 'vanilla-latte',
    category: 'Specialty',
    description: 'Smooth espresso blended with Madagascar vanilla bean syrup and velvety microfoam milk.',
    shortDescription: 'Espresso and steamed milk with natural Madagascar vanilla.',
    price: 6.20,
    discountPrice: 0,
    image: '/menu_vanilla_latte.png',
    ingredients: ['Espresso', 'Madagascar Vanilla Syrup', 'Steamed Milk'],
    size: 'Medium (12 oz)',
    calories: 210,
    stock: 30,
    available: true,
    featured: false,
    rating: 4.8,
    reviewCount: 27
  },
  {
    name: 'Hazelnut Coffee',
    slug: 'hazelnut-coffee',
    category: 'Specialty',
    description: 'Signature dark roast coffee infused with natural roasted hazelnut extract and warm spices.',
    shortDescription: 'Dark roast coffee with natural roasted hazelnut aroma.',
    price: 6.40,
    discountPrice: 0,
    image: '/menu_hazelnut_coffee.png',
    ingredients: ['Dark Roast Coffee', 'Hazelnut Syrup', 'Steamed Cream'],
    size: 'Medium (12 oz)',
    calories: 190,
    stock: 28,
    available: true,
    featured: false,
    rating: 4.9,
    reviewCount: 24
  },
  {
    name: 'Cold Brew',
    slug: 'cold-brew',
    category: 'Cold Coffee',
    description: 'Slow-steeped for 20 hours overnight for a crisp, low-acidity punch and smooth profile.',
    shortDescription: 'Slow 20-hour cold steeped coffee served over ice.',
    price: 5.90,
    discountPrice: 0,
    image: '/menu_cold_brew.png',
    ingredients: ['20-Hour Slow Brewed Coffee Concentrate', 'Filtered Ice'],
    size: 'Large (16 oz)',
    calories: 5,
    stock: 40,
    available: true,
    featured: true,
    rating: 4.9,
    reviewCount: 48
  },
  {
    name: 'Iced Mocha',
    slug: 'iced-mocha',
    category: 'Cold Coffee',
    description: 'Espresso combined with bittersweet chocolate sauce, chilled milk, and served over ice.',
    shortDescription: 'Chilled dark chocolate espresso over ice.',
    price: 6.50,
    discountPrice: 0,
    image: '/menu_iced_mocha.png',
    ingredients: ['Espresso', 'Dutch Dark Chocolate', 'Cold Milk', 'Ice', 'Whipped Cream'],
    size: 'Large (16 oz)',
    calories: 310,
    stock: 35,
    available: true,
    featured: true,
    rating: 5.0,
    reviewCount: 39
  },
  {
    name: 'Iced Latte',
    slug: 'iced-latte',
    category: 'Cold Coffee',
    description: 'Fresh espresso shot poured over cold fresh milk and ice cubes for a smooth refreshing sip.',
    shortDescription: 'Chilled espresso and milk served over clear ice.',
    price: 6.00,
    discountPrice: 0,
    image: '/menu_cold_java.png',
    ingredients: ['Espresso Shot', 'Chilled Whole Milk', 'Ice Cubes'],
    size: 'Large (16 oz)',
    calories: 130,
    stock: 30,
    available: true,
    featured: false,
    rating: 4.7,
    reviewCount: 18
  },
  {
    name: 'Cold Java',
    slug: 'cold-java',
    category: 'Cold Coffee',
    description: 'Handcrafted cold coffee brew infused with cream, dark cocoa, and chilled to icy perfection.',
    shortDescription: 'Handcrafted cold brew with sweet cocoa and cream.',
    price: 6.40,
    discountPrice: 0,
    image: '/menu_cold_java.png',
    ingredients: ['Cold Brew Coffee', 'Sweetened Condensed Cream', 'Cocoa Powder'],
    size: 'Large (16 oz)',
    calories: 220,
    stock: 45,
    available: true,
    featured: true,
    rating: 4.9,
    reviewCount: 33
  },
  {
    name: 'Affogato',
    slug: 'affogato',
    category: 'Specialty',
    description: 'A scoop of premium vanilla bean gelato drowned in a hot shot of fresh espresso.',
    shortDescription: 'Artisanal vanilla gelato topped with hot espresso.',
    price: 7.00,
    discountPrice: 0,
    image: '/story_coffee.png',
    ingredients: ['Fresh Espresso Shot', 'Madagascar Vanilla Bean Gelato'],
    size: 'Dessert Cup (6 oz)',
    calories: 210,
    stock: 20,
    available: true,
    featured: true,
    rating: 5.0,
    reviewCount: 50
  }
];

const couponsData = [
  {
    code: 'WELCOME10',
    discountType: 'percentage',
    discountValue: 10,
    minimumOrderAmount: 10,
    expiryDate: new Date('2028-12-31'),
    active: true,
    usageLimit: 500
  },
  {
    code: 'COFFEEBREAK20',
    discountType: 'percentage',
    discountValue: 20,
    minimumOrderAmount: 20,
    expiryDate: new Date('2028-12-31'),
    active: true,
    usageLimit: 200
  },
  {
    code: 'FIRSTFIVE',
    discountType: 'fixed',
    discountValue: 5,
    minimumOrderAmount: 15,
    expiryDate: new Date('2028-12-31'),
    active: true,
    usageLimit: 300
  }
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error('MONGO_URI is missing in backend/.env');
    }

    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri);
    console.log('MongoDB Atlas connected for seeding.');

    // Clear existing collections
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Coupon.deleteMany({});
    console.log('Cleared existing database records.');

    // Seed Admin Account
    const adminName = process.env.ADMIN_NAME || 'Admin';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@coffeebreak.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPass123!';

    const adminUser = await User.create({
      fullName: adminName,
      email: adminEmail.toLowerCase(),
      phone: '+1 (555) 019-2831',
      password: adminPassword,
      role: 'admin'
    });
    console.log(`Admin account created: ${adminUser.email}`);

    // Seed Sample Regular User
    const sampleUser = await User.create({
      fullName: 'John Doe',
      email: 'john@example.com',
      phone: '+1 (555) 123-4567',
      password: 'UserPass123!',
      role: 'user'
    });
    console.log(`Sample user account created: ${sampleUser.email}`);

    // Seed Categories
    await Category.insertMany(categoriesData);
    console.log(`Seeded ${categoriesData.length} categories.`);

    // Seed Products
    await Product.insertMany(productsData);
    console.log(`Seeded ${productsData.length} products.`);

    // Seed Coupons
    await Coupon.insertMany(couponsData);
    console.log(`Seeded ${couponsData.length} discount coupons.`);

    console.log('\n========================================');
    console.log('DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log(`Admin Credentials: Email=${adminUser.email}`);
    console.log('========================================\n');

    await mongoose.connection.close();
    console.log('MongoDB connection closed.');
    process.exit(0);
  } catch (error) {
    console.error('Database seeding error:', error.message);
    console.log('\nDIAGNOSTIC: To run seeding against your MongoDB Atlas cluster, update MONGO_URI in backend/.env with your connection string.\n');
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedData();
