
import Contact from '../models/Contact.js';

// GET all contacts
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        return res.status(200).json(contacts);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// GET contact by ID
export const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        return res.status(200).json(contact);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// CREATE contact
export const createContact = async (req, res) => {
    try {
        const {
            firstname,
            lastname,
            contactNumber,
            email,
            message
        } = req.body;

        if (!firstname || !lastname || !email) {
            return res.status(400).json({
                message: 'First name, last name and email are required.'
            });
        }

        const contact = await Contact.create({
            firstname,
            lastname,
            contactNumber,
            email,
            message
        });

        return res.status(201).json({
            message: 'Contact submitted successfully.',
            contact
        });

    } catch (error) {
        console.error('Contact creation error:', error);

        return res.status(400).json({
            message: error.message
        });
    }
};

// UPDATE contact
export const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!contact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        return res.status(200).json(contact);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
};

// DELETE contact by ID
export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);

        if (!contact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        return res.status(200).json({
            message: 'Contact deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// DELETE all contacts
export const deleteAllContacts = async (req, res) => {
    try {
        await Contact.deleteMany({});

        return res.status(200).json({
            message: 'All contacts deleted successfully'
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
