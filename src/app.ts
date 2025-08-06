import express from 'express';
import sudokuRoutes from './routes/sudokuRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());

// Routes
app.use('/api/sudokus', sudokuRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;