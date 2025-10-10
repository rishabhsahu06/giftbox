// src/app/api/products/[id]/route.js
import dbConnect from '@/lib/mongodb';
import { getProductDetails, updateProduct } from '@/controllers/productController';
// TODO: Import and add middleware for protected routes like update

export async function GET(req, context) {
  await dbConnect();
  return getProductDetails(req, context);
}

export async function PUT(req, context) {
  await dbConnect();
  return updateProduct(req, context);
}