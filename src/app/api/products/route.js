// src/app/api/products/route.js
import dbConnect from '@/lib/mongodb';
import { getAllProducts, createProduct } from '@/controllers/productController';
// TODO: Import middleware for protecting the createProduct route

export async function GET(req) {
  await dbConnect();
  return getAllProducts(req);
}

export async function POST(req) {
  await dbConnect();
  // TODO: Add middleware check here
  return createProduct(req);
}