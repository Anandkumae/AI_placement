const User = require('../models/User');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'skillbridge_secret_key_123', {
        expiresIn: '30d'
    });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user exists
        const userExists = await User.findByEmail(email);
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Create user
        const user = await User.create({
            name,
            email,
            password,
            role
        });

        if (user) {
            // --- Send Welcome Email (Fire and forget, don't await so it doesn't block UI) ---
            try {
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL_USER,
                        pass: process.env.EMAIL_PASS
                    }
                });

                const mailOptions = {
                    from: `"Skillbridge Team" <${process.env.EMAIL_USER}>`,
                    to: user.email,
                    subject: '🎉 Welcome to Skillbridge! Your Journey Begins Now',
                    html: `
                        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #0a192f; color: #e0e0e0; padding: 40px; border-radius: 12px; border: 1px solid #00e676;">
                            <h2 style="color: #00e676;">Welcome aboard, ${user.name}! 🚀</h2>
                            <p>We are thrilled to have you join <strong>Skillbridge</strong>.</p>
                            <p>Get ready to explore AI-personalized roadmaps, ace your interviews, and build a resume that stands out.</p>
                            <div style="background: #112240; padding: 20px; border-radius: 8px; margin: 20px 0;">
                                <h3 style="color: #64ffda; margin-top: 0;">What's Next?</h3>
                                <ul style="line-height: 1.6;">
                                    <li>Take the Skill Assessment</li>
                                    <li>Explore your Personalized Roadmap</li>
                                    <li>Try out our AI Career Toolbox</li>
                                </ul>
                            </div>
                            <p>Let's craft your dream career together!</p>
                            <br/>
                            <p style="color: #999;">Best Regards,<br/>The Skillbridge Team</p>
                            <hr style="border-color: #333; margin-top: 30px;" />
                            <p style="color: #666; font-size: 12px; text-align: center;">© 2026 Skillbridge — Hindustan Institute of Technology</p>
                        </div>
                    `
                };
                transporter.sendMail(mailOptions).catch(err => console.log('Welcome Email Error:', err.message));
            } catch (emailErr) {
                console.log('Nodemailer setup error:', emailErr.message);
            }
            // -------------------------------------------------------------------------

            res.status(201).json({
                success: true,
                _id: user._id,
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                points: user.points,
                streak: user.streak,
                badges: user.badges,
                completedModules: user.completedModules,
                lastLogin: user.lastLogin,
                token: generateToken(user._id)
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check for user email
        const user = await User.findByEmail(email, { includePassword: true });

        if (user && (await User.matchPassword(password, user.password))) {
            res.json({
                success: true,
                _id: user._id,
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                points: user.points,
                streak: user.streak,
                badges: user.badges,
                completedModules: user.completedModules,
                lastLogin: user.lastLogin,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update user stats (points, streak, etc)
// @route   PUT /api/auth/stats
// @access  Private
exports.updateStats = async (req, res) => {
    try {
        const { points, streak, badge } = req.body;
        const user = await User.findById(req.user.id);

        if (points) user.points += Number(points);
        if (streak) user.streak = Number(streak);
        if (badge && !user.badges.includes(badge)) user.badges.push(badge);

        const updatedUser = await User.updateById(req.user.id, {
            points: user.points,
            streak: user.streak,
            badges: user.badges,
            lastLogin: new Date(),
        });

        res.json({ success: true, data: updatedUser });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Global Leaderboard
// @route   GET /api/auth/leaderboard
// @access  Public
exports.getLeaderboard = async (req, res) => {
    try {
        const topUsers = await User.getLeaderboard(10);
            
        res.json({ success: true, leaderboard: topUsers });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Toggle progress for a module
// @route   PUT /api/auth/progress
// @access  Private
exports.updateProgress = async (req, res) => {
    try {
        const { moduleId } = req.body;
        const user = await User.findById(req.user.id);

        const completedModules = [...(user.completedModules || [])];
        const index = completedModules.indexOf(moduleId);
        if (index > -1) {
            // Already completed, so un-complete it
            completedModules.splice(index, 1);
        } else {
            // Not completed, mark it as completed
            completedModules.push(moduleId);
        }

        const updatedUser = await User.updateById(req.user.id, { completedModules });

        res.json({ success: true, completedModules: updatedUser.completedModules });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Forgot Password - Send Reset Email
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
    try {
        const user = await User.findByEmail(req.body.email);
        if (!user) {
            return res.status(404).json({ success: false, message: 'No account found with that email address.' });
        }

        // Generate a secure random token
        const resetToken = crypto.randomBytes(32).toString('hex');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        const expireAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

        // Hash it and save to DB (we store hashed, send plain to email)
        await User.updateById(user.id, {
            resetPasswordToken: hashedToken,
            resetPasswordExpire: expireAt,
        });

        // Build the reset URL
        const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password/${resetToken}`;

        // Check email credentials before trying to send
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.error('EMAIL_USER or EMAIL_PASS not set in environment variables!');
            // Clear token since we can't send email
            await User.updateById(user.id, {
                resetPasswordToken: null,
                resetPasswordExpire: null,
            });
            return res.status(500).json({ success: false, message: 'Email service not configured. Please contact support.' });
        }

        // Send Email via Nodemailer
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            },
            connectionTimeout: 10000, // 10 seconds
            socketTimeout: 10000      // 10 seconds
        });

        const mailOptions = {
            from: `"Skillbridge" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: '🔑 Skillbridge - Password Reset Request',
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; background: #0a192f; color: #e0e0e0; padding: 40px; border-radius: 12px; border: 1px solid #00e676;">
                    <h2 style="color: #00e676;">Skillbridge Password Reset</h2>
                    <p>Hi <strong>${user.name}</strong>,</p>
                    <p>You requested to reset your password. Click the button below within <strong>1 hour</strong>:</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <a href="${resetUrl}" style="background: #00e676; color: #0a192f; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px;">Reset My Password</a>
                    </div>
                    <p style="color: #999; font-size: 13px;">If you didn't request this, just ignore this email. This link expires in 1 hour.</p>
                    <hr style="border-color: #333;" />
                    <p style="color: #666; font-size: 12px;">© 2026 Skillbridge — Hindustan Institute of Technology</p>
                </div>
            `
        };

        await transporter.sendMail(mailOptions);
        res.json({ success: true, message: `Password reset link sent to ${user.email}` });

    } catch (error) {
        // If email fails, clear the token
        console.error('Forgot Password Error:', error.message);
        const user = await User.findByEmail(req.body.email);
        if (user) {
            await User.updateById(user.id, {
                resetPasswordToken: null,
                resetPasswordExpire: null,
            });
        }
        res.status(500).json({ success: false, message: `Email could not be sent: ${error.message}` });
    }
};

// @desc    Reset Password using token
// @route   PUT /api/auth/reset-password/:token
// @access  Public
exports.resetPassword = async (req, res) => {
    try {
        // Hash the incoming token to match what's stored in DB
        const hashedToken = crypto.createHash('sha256').update(req.params.token).digest('hex');

        const user = await User.findByResetToken(hashedToken);

        if (!user) {
            return res.status(400).json({ success: false, message: 'Invalid or expired reset token. Please request a new one.' });
        }

        // Set new password
        await User.updateById(user.id, {
            password: req.body.password,
            resetPasswordToken: null,
            resetPasswordExpire: null,
        });

        res.json({ success: true, message: 'Password reset successfully! You can now log in.' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get registered candidates for Recruiter/HR portal
// @route   GET /api/auth/candidates
// @access  Private (recruiter, admin)
exports.getCandidates = async (req, res) => {
    try {
        const candidates = await User.findCandidates();
        res.json({ success: true, candidates });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
