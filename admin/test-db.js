const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

// Manually load .env since we are running via plain node
try {
    const envPath = path.resolve(__dirname, '.env');
    if (fs.existsSync(envPath)) {
        const envConfig = fs.readFileSync(envPath, 'utf8');
        envConfig.split(/\r?\n/).forEach(line => {
            const parts = line.split('=');
            if (parts.length < 2) return;
            const key = parts[0].trim();
            if (!key || key.startsWith('#')) return;
            let value = parts.slice(1).join('=').trim();
            const commentIndex = value.indexOf(' #');
            if (commentIndex > -1) value = value.substring(0, commentIndex).trim();

            if (!process.env[key]) {
                if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                process.env[key] = value;
            }
        });
        console.log('Loaded .env file manually.');
    } else {
        console.log('.env file not found.');
    }
} catch (e) {
    console.error('Error loading .env:', e);
}

if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL is missing from environment.');
} else {
    console.log('DATABASE_URL:', process.env.DATABASE_URL.replace(/:[^:@]+@/, ':****@'));
}

const prisma = new PrismaClient();
async function main() {
    try {
        await prisma.$connect();
        console.log('Connected to database successfully!');
        const result = await prisma.$queryRaw`SELECT current_database()`;
        console.log('Current Database:', result[0].current_database);
    } catch (e) {
        console.error('Connection failed:', e);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}
main();
