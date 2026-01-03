const express = require('express');
const router = express.Router();
require('dotenv').config();
const {check, validationResult} = require('express-validator');

const Contact = require('../../models/Contact');

// @route POST api/contact
// @desc Create a contact form
// @access Public

router.post('/', [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Email is required').isEmail(),
    check('type_of_user', 'Type of user is required').not().isEmpty(),
    check('message', 'Message is required').not().isEmpty()
    ], async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({errors: errors.array()});
    }
    const {name, email, type_of_user, message} = req.body;
    try {
        const newContact = new Contact({
        name,
        email,
        type_of_user,
        message
        });
        const contact = await newContact.save();
        res.json(contact);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
    });



module.exports = router;