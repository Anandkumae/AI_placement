const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const { connectDB, disconnectDB } = require('./config/db');
const User = require('./models/User');

async function checkDatabase() {
    try {
        console.log('Connecting to PostgreSQL...');
        await connectDB();
        console.log('Connected Successfully!\n');

        console.log('--- FETCHING USERS FROM DATABASE ---');
        const users = await User.findAll();

        if (users.length === 0) {
            console.log('No users found in the database. Please Signup on the frontend first.');
        } else {
            users.forEach((user, index) => {
                console.log(`\nUser #${index + 1}:`);
                console.log(`Name    : ${user.name}`);
                console.log(`Email   : ${user.email}`);
                console.log(`Points  : ${user.points}`);
                console.log(`Streak  : ${user.streak}`);
                console.log(`Badges  : ${(user.badges || []).join(', ')}`);
                console.log(`Joined  : ${user.createdAt}`);
            });
            console.log(`\nTotal Users Registered: ${users.length}`);
        }
    } catch (error) {
        console.error('Error connecting or fetching data:', error.message || error.code || error);
    } finally {
        await disconnectDB();
        console.log('\nDisconnected from PostgreSQL.');
    }
}

checkDatabase();
