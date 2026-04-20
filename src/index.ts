import express, { Application, Request, Response } from 'express';
import userRoutes from './routes/userRoutes';

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);

// Health check
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        status: 'UP',
        message: '✅ TypeScript App is running!',
        timestamp: new Date().toISOString(),
        port: PORT
    });
});

// Start server
app.listen(PORT, () => {
    console.log('=====================================');
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📋 API: http://localhost:${PORT}/api/users`);
    console.log(`❤️  Health: http://localhost:${PORT}/health`);
    console.log('=====================================');
});

export default app;