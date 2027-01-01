import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import * as userRepository from '../repositories/user.repository.js';
import { AppError } from '../utils/AppError.js';

const createAuthResult = (user) => {
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
    const { _id, name, email, role } = user;
    return { token, user: { _id, name, email, role } };
};

export const register = async (data) => {
    const existingUser = await userRepository.findUserByEmail(data.email);
    if (existingUser) {
        throw new AppError('Email is already registered', 409);
    }

    const password = await bcrypt.hash(data.password, 10);
    const newUser = await userRepository.createUser({ ...data, password });
    return createAuthResult(newUser);
};

export const login = async ({ email, password }) => {
    const user = await userRepository.findUserByEmail(email);
    const isMatch = user && await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new AppError('Invalid email or password', 401);
    }

    return createAuthResult(user);
};

export const getUserFromToken = async (token) => {
    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw new AppError('Invalid or missing token', 401);
    }

    const user = await userRepository.findUserById(payload.id);
    if (!user) {
        throw new AppError('User no longer exists', 401);
    }
    return user;
};
