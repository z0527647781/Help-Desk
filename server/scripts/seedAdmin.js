import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import { ROLES } from '../constants/index.js';
import * as userRepository from '../repositories/user.repository.js';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

try {
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
        throw new Error('Admin email and password must be set in environment variables');
    }

    await connectDB();

    const existingAdmin = await userRepository.findUserByEmail(ADMIN_EMAIL);

    if (existingAdmin) {
        console.log('Admin user already exists');
    } else {
        const password = await bcrypt.hash(ADMIN_PASSWORD, 10);
        await userRepository.createUser({
            name: 'Admin',
            email: ADMIN_EMAIL,
            password,
            role: ROLES.ADMIN
        });
        console.log('Admin user created successfully');
    }
} catch (error) {
    console.error('Error occurred while seeding admin user:', error);
    process.exitCode = 1;
}
finally {
    await mongoose.disconnect();
}