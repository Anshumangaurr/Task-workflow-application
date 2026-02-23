const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

console.log('Environment:', {
    DATABASE_URL: process.env.DATABASE_URL,
    PORT: process.env.PORT
});

try {
    console.log('Attempting to initialize PrismaClient...');
    const prisma = new PrismaClient({
        datasourceUrl: process.env.DATABASE_URL
    });
    console.log('PrismaClient initialized successfully.');

    prisma.$connect()
        .then(() => {
            console.log('Connected to database successfully.');
            process.exit(0);
        })
        .catch((err) => {
            console.error('Failed to connect to database:', err);
            process.exit(1);
        });
} catch (err) {
    console.error('Caught error during PrismaClient initialization:', err);
    process.exit(1);
}
