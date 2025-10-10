// src/controllers/productController.js
import Product from '@/models/Product';
import { NextResponse } from 'next/server';

// Get all products => /api/products
export const getAllProducts = async (req) => {
  const products = await Product.find({});
  return NextResponse.json({ success: true, products });
};

// Create a new product => /api/products
export const createProduct = async (req) => {
  const body = await req.json();
  // TODO: Get user ID from session/token to associate with the product
  // body.user = userId; 
  const product = await Product.create(body);
  return NextResponse.json({ success: true, product }, { status: 201 });
};

// Get single product details => /api/products/[id]
export const getProductDetails = async (req, { params }) => {
  const product = await Product.findById(params.id);
  if (!product) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, product });
};

// Update product => /api/products/[id]
export const updateProduct = async (req, { params }) => {
  let product = await Product.findById(params.id);
  if (!product) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }
  const body = await req.json();
  product = await Product.findByIdAndUpdate(params.id, body, { new: true });
  return NextResponse.json({ success: true, product });
};