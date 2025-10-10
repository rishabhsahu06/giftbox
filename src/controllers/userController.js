import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import User from '@/models/User';

const secret = process.env.NEXTAUTH_SECRET;

/**
 * @desc    Get current user's profile
 * @route   GET /api/users/profile
 * @access  Private
 */
export const getCurrentUserProfile = async (req) => {
  try {
    // Get the token to identify the logged-in user
    const token = await getToken({ req, secret });
    if (!token) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }

    // Find the user by the ID stored in the token
    const user = await User.findById(token.id);

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      address: user.address,
    }, { status: 200 });

  } catch (error) {
    console.error('GET_PROFILE_ERROR', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
};

/**
 * @desc    Update current user's profile
 * @route   PUT /api/users/profile
 * @access  Private
 */
export const updateCurrentUserProfile = async (req) => {
  try {
    const token = await getToken({ req, secret });
    if (!token) {
      return NextResponse.json({ message: 'Not authorized' }, { status: 401 });
    }

    const user = await User.findById(token.id);

    if (!user) {
      return NextResponse.json({ message: 'User not found' }, { status: 404 });
    }

    const body = await req.json();

    // Update user fields
    user.name = body.name || user.name;
    user.phone = body.phone || user.phone;
    if(body.address) {
        user.address = { ...user.address, ...body.address };
    }

    const updatedUser = await user.save();

    return NextResponse.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      address: updatedUser.address,
    }, { status: 200 });

  } catch (error) {
    console.error('UPDATE_PROFILE_ERROR', error);
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
};