const dotenv = require('dotenv');
const path = require('path');

// Load env vars from backend/.env
dotenv.config({ path: path.join(__dirname, '.env') });

const { connectDB, disconnectDB } = require('./config/db');
const Assessment = require('./models/Assessment');

async function checkDatabase() {
    try {
        console.log('Connecting to PostgreSQL...');
        await connectDB();
        console.log('Connected successfully!\n');

        const data = await Assessment.findRecent(5);

        if (data.length === 0) {
            console.log('No data found in the database yet. Try running an assessment on the website first!');
        } else {
            console.log(`Found ${data.length} recent entries in "assessments" table:\n`);
            data.forEach((item, index) => {
                console.log(`--- Entry #${index + 1} ---`);
                console.log(`Type: ${(item.skills || '').includes('Resume') ? 'Resume Analysis' : 'Career Assessment'}`);
                console.log(`Target: ${item.interests}`);
                console.log(`Analysis: ${(item.analysis || '').substring(0, 100)}...`);
                console.log(`Date: ${item.createdAt}`);
                console.log('------------------------\n');
            });
        }

        await disconnectDB();
        console.log('Disconnected from PostgreSQL.');
    } catch (error) {
        console.error('Error connecting to database:', error.message || error.code || error);
    }
}

checkDatabase();
