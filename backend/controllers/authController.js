const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Seller = require('../models/Seller');
const nodemailer = require('nodemailer');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const seller = await Seller.findOne({ email });

    if (seller && (await seller.matchPassword(password))) {

        // Check if Admin
        if (seller.role === 'admin') {
            // Generate OTP
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            // Set Expiry (10 mins)
            seller.otp = otp;
            seller.otpExpires = Date.now() + 10 * 60 * 1000;
            await seller.save();

            // Send Email (Hardcoded for request: zarwebcoders@gmail.com)
            const targetEmail = 'zarwebcoders@gmail.com'; // In prod, maybe use seller.email

            // SMTP Transporter
            // NOTE: Credentials should be in .env. Using fallback or placeholders if not present.
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.SMTP_EMAIL || 'admin@gmail.com', // User to provide
                    pass: process.env.SMTP_PASSWORD || 'password'      // User to provide
                }
            });

            console.log(`[DEV ONLY] OTP for ${email}: ${otp}`); // Log for testing usage

            const mailOptions = {
                from: process.env.SMTP_EMAIL || 'admin@gmail.com',
                to: targetEmail,
                subject: 'Admin Login OTP - SmartSeller',
                text: `Your OTP for Admin login is: ${otp}. It expires in 10 minutes.`
            };

            try {
                await transporter.sendMail(mailOptions);
            } catch (error) {
                console.error('Email send failed:', error);
                // In dev, we proceed even if email fails, relying on console log
            }

            // Return response indicating OTP is required
            res.json({
                action: 'otp_required',
                email: targetEmail,
                message: 'OTP sent to registered email'
            });

        } else {
            // Standard Seller Login
            res.json({
                _id: seller._id,
                name: seller.name,
                email: seller.email,
                role: seller.role,
                shop_name: seller.shop_name,
                token: generateToken(seller._id),
            });
        }
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Verify OTP and Login
// @route   POST /api/auth/verify-otp
// @access  Public
const verifyOtp = asyncHandler(async (req, res) => {
    const { email, otp } = req.body;

    const seller = await Seller.findOne({ email });

    if (!seller) {
        res.status(404);
        throw new Error('User not found');
    }

    if (seller.otp === otp && seller.otpExpires > Date.now()) {
        // Clear OTP
        seller.otp = undefined;
        seller.otpExpires = undefined;
        await seller.save();

        res.json({
            _id: seller._id,
            name: seller.name,
            email: seller.email,
            role: seller.role,
            shop_name: seller.shop_name,
            token: generateToken(seller._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid or expired OTP');
    }
});

// @desc    Register a new seller
// @route   POST /api/auth/register
// @access  Public
const RegCode = require('../models/RegCode');

// @desc    Register a new seller
// @route   POST /api/auth/register
// @access  Public
const registerSeller = asyncHandler(async (req, res) => {
    const { name, email, password, shop_name, trans_password, cert_type, invitation_code } = req.body;

    // Validate Invitation Code
    const validCode = await RegCode.findOne();
    if (!validCode || validCode.code !== invitation_code) {
        res.status(400);
        throw new Error('Invalid or expired invitation code.');
    }

    const sellerExists = await Seller.findOne({ email });

    if (sellerExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    let cert_front = '';
    let cert_back = '';

    if (req.files) {
        if (req.files.cert_front) {
            cert_front = '/uploads/' + req.files.cert_front[0].filename;
        }
        if (req.files.cert_back) {
            cert_back = '/uploads/' + req.files.cert_back[0].filename;
        }
    }

    const seller = await Seller.create({
        name,
        email,
        password,
        shop_name,
        trans_password,
        cert_type,
        cert_front,
        cert_back,
        invitation_code,
    });

    if (seller) {
        res.status(201).json({
            _id: seller._id,
            name: seller.name,
            email: seller.email,
            role: seller.role,
            shop_name: seller.shop_name,
            token: generateToken(seller._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
    const seller = await Seller.findById(req.user._id);

    if (seller) {
        res.json({
            _id: seller._id,
            name: seller.name,
            email: seller.email,
            role: seller.role,
            shop_name: seller.shop_name,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
    const seller = await Seller.findById(req.user._id);

    if (seller) {
        seller.name = req.body.name || seller.name;
        seller.email = req.body.email || seller.email;
        seller.shop_name = req.body.shop_name || seller.shop_name;
        // Add other fields as needed (phone, address, etc. if added to model)

        if (req.body.password) {
            seller.password = req.body.password;
        }

        const updatedSeller = await seller.save();

        res.json({
            _id: updatedSeller._id,
            name: updatedSeller.name,
            email: updatedSeller.email,
            role: updatedSeller.role,
            shop_name: updatedSeller.shop_name,
            token: generateToken(updatedSeller._id),
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

module.exports = { authUser, registerSeller, getUserProfile, updateUserProfile, verifyOtp };
