import app from './app';
import db from './config/database';

const PORT = process.env.PORT || 3000;

async function startServer(): Promise<void> {
  try {
    // Test database connection
    await db.raw('SELECT 1');
    console.log('Database connected successfully');

    // Start the server
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log('Available endpoints:');
      console.log('  POST /auth/login');
      console.log('  GET  /employees');
      console.log('  GET  /employees/:id');
      console.log('  POST /employees');
      console.log('  PUT  /employees/:id');
      console.log('  DELETE /employees/:id');
      console.log('  GET  /attendance');
      console.log('  GET  /attendance/:id');
      console.log('  POST /attendance');
      console.log('  PUT  /attendance/:id');
      console.log('  DELETE /attendance/:id');
      console.log('  GET  /reports/attendance');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
