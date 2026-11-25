
import User from '../models/User.js';
import bcrypt from 'bcryptjs';

// GET all users (never return passwords)
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET user by ID
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// CREATE user
export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            created: user.created,
            updated: user.updated
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE user
export const updateUser = async (req, res) => {
    try {
        const { password, ...updates } = req.body;

        if (req.auth && req.auth._id.toString() === req.params.id && updates.role && updates.role !== 'admin') {
            return res.status(400).json({ message: 'You cannot remove your own admin role.' });
        }

        if (password && password.length < 8) {
            return res.status(400).json({ message: 'Password must be at least 8 characters.' });
        }

        if (password) {
            updates.password = await bcrypt.hash(password, 10);
        }

        updates.updated = new Date();

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE user by ID
export const deleteUser = async (req, res) => {
    try {
        if (req.auth && req.auth._id.toString() === req.params.id) {
            return res.status(400).json({ message: 'You cannot delete your own account.' });
        }
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE all users
export const deleteAllUsers = async (req, res) => {
    try {
        await User.deleteMany({});
        res.status(200).json({ message: 'All users deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
