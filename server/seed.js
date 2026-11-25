// Run with:  npm run seed
// Creates the hardcoded ADMIN account (and sample data) in MongoDB.
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import User from './models/User.js';
import Project from './models/Project.js';
import Qualification from './models/Qualification.js';

dotenv.config();

const ADMIN_NAME = process.env.ADMIN_NAME || 'Admin';
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@portfolio.com').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin12345';

const run = async () => {
    await connectDB();

    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await User.findOneAndUpdate(
        { email: ADMIN_EMAIL },
        { name: ADMIN_NAME, email: ADMIN_EMAIL, password: hashed, role: 'admin', updated: new Date() },
        { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
    );
    console.log(`Admin ready  ->  email: ${ADMIN_EMAIL}  password: ${ADMIN_PASSWORD}`);

    if ((await Project.countDocuments()) === 0) {
        const base = { firstname: 'Muhammad', lastname: 'Yahya', email: 'muhammad@example.com' };
        await Project.insertMany([
            { ...base, title: 'E-Commerce Application', completion: new Date('2025-12-15'), description: 'Responsive storefront handling real-time cart and item operations.' },
            { ...base, title: 'Task Manager Dashboard', completion: new Date('2026-02-20'), description: 'Full-stack scheduling dashboard with fast timeline updates.' },
            { ...base, title: 'Weather Prediction UI', completion: new Date('2026-04-10'), description: 'UI integrating third-party weather APIs.' }
        ]);
        console.log('Sample projects added.');
    }

    if ((await Qualification.countDocuments()) === 0) {
        await Qualification.create({
            title: 'Advanced Diploma in Software Engineering (Artificial Intelligence)',
            firstname: 'Muhammad', lastname: 'Yahya', email: 'muhammad@example.com',
            completion: new Date('2028-06-30'),
            description: 'Centennial College. Full-stack development, machine learning deployment, big data pipelines and MLOps.'
        });
        console.log('Sample qualification added.');
    }

    await mongoose.disconnect();
    process.exit(0);
};

run().catch((e) => { console.error(e); process.exit(1); });
