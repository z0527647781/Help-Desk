import 'dotenv/config';
import { createServer } from 'node:http';
import app from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 3000;
const server = createServer(app);

try {
    await connectDB();
    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
} catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
}