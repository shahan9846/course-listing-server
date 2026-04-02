const User = require('../models/authModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {

    try {
        const { name, email, password } = req.body;

        const emailRegex = /^\S+@\S+\.\S+$/;

        if (!emailRegex.test(email)) {
            res.status(400).json({ message: 'Invalid email format' });
            return
        }

        if (password.length < 6) {
            res.status(400).json({ message: 'Password must be at least 6 characters' });
            return
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            res.status(400).json({ message: 'User already exists' });
            return
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign(
            { id: user._id },   // payload
            process.env.JWT_SECRET,  // secretOrPrivateKey
            { expiresIn: '7d' } //options(expiresIn)
        );

        res.status(201).json({
            message: 'User Registered Successfully',
            token
        });

    } catch (error) {

        res.status(500).json({ message: 'User not registered' });
    }
}



const loginUser = async (req, res) => {

    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            res.status(400).json({ message: 'User not found' })
            return
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            res.status(400).json({ message: 'Invalid password' })
            return
        }

        const token = jwt.sign(
            { id: user._id },   // payload
            process.env.JWT_SECRET,  // secretOrPrivateKey
            { expiresIn: '7d' } //options(expiresIn)
        )

        res.json({ message: 'Login success', token })

    } catch (error) {
        res.status(500).json({ message: 'User not logged' })
    }
}

const fetchUser = async (req, res) => {
    
    try {

        const user = await User.findById(req.user.id).select("-password")

        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json(user)

    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}



module.exports = { registerUser, loginUser, fetchUser }