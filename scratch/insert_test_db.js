require('dotenv').config({ path: '../backend/.env' });
const { connectDB, disconnectDB } = require('../backend/config/db');
const User = require('../backend/models/User');
const Assessment = require('../backend/models/Assessment');

async function testDB() {
    try {
        console.log('Connecting to PostgreSQL...');
        await connectDB();
        console.log('Connected successfully!');

        let testUser = await User.findByEmail('test@skillbridge.local');
        if (!testUser) {
            testUser = await User.create({
                name: 'Test User',
                email: 'test@skillbridge.local',
                password: 'password123',
            });
        }

        await Assessment.create({
            user: testUser._id,
            skills: 'React, Node.js, AI',
            interests: 'Full Stack AI Developer',
            analysis: 'This is a test analysis generated to verify PostgreSQL connection.',
            recommendations: [
                { role: 'AI Engineer', match: '99%', roadmap: '/ai-engineer' },
            ],
        });
        console.log('Dummy data saved successfully in PostgreSQL!');
    } catch (error) {
        console.error('Error:', error.message || error.code || error);
    } finally {
        await disconnectDB();
    }
}

testDB();
