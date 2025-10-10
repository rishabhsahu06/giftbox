import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import Order from '@/models/Order';
import Product from '@/models/Product';

const secret = process.env.NEXTAUTH_SECRET;

/**
 * @desc    Create a new order
 * @route   POST /api/orders
 * @access  Private
 */
export const createOrder = async (req) => {
  try {
    const token = await getToken({ req, secret });
    if (!token) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }

    const { orderItems, shippingInfo, totalPrice } = await req.json();

    if (!orderItems || orderItems.length === 0) {
      return NextResponse.json({ message: 'No order items' }, { status: 400 });
    }

    // Create the order in the database
    const order = await Order.create({
      user: token.id,
      orderItems,
      shippingInfo,
      totalPrice,
      // Payment info would be added here after successful payment
    });

    // Optional: Update product stock after order is created
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    return NextResponse.json(order, { status: 201 });

  } catch (error) {
    console.error('CREATE_ORDER_ERROR', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
};

/**
 * @desc    Get orders of the logged-in user
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
export const getMyOrders = async (req) => {
  try {
    const token = await getToken({ req, secret });
    if (!token) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }

    const orders = await Order.find({ user: token.id }).sort({ createdAt: -1 });
    
    return NextResponse.json(orders, { status: 200 });

  } catch (error) {
    console.error('GET_MY_ORDERS_ERROR', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
};

/**
 * @desc    Get a single order by its ID
 * @route   GET /api/orders/:id
 * @access  Private
 */
export const getOrderById = async (req, { params }) => {
  try {
    const token = await getToken({ req, secret });
    if (!token) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }

    const order = await Order.findById(params.id).populate('user', 'name email');

    if (!order) {
      return NextResponse.json({ message: 'Order not found' }, { status: 404 });
    }
    
    // Authorization check: Ensure the user is the owner of the order or an admin
    if (order.user._id.toString() !== token.id && token.role !== 'admin') {
        return NextResponse.json({ message: 'Not authorized to view this order' }, { status: 403 });
    }

    return NextResponse.json(order, { status: 200 });

  } catch (error) {
    console.error('GET_ORDER_BY_ID_ERROR', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
};