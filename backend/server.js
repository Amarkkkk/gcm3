require('dotenv').config(); 
const app = require('./src/app');
const { connectDB, sequelize } = require('./src/config/database');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();     

        app.listen(PORT, () => {
            console.log(`Server is running in ${process.env.NODE_ENV} mode`);
            console.log(`Server is running on port ${PORT}`);
        })
    } catch (error) {
        console.error('Error starting the server:', error.message);
        process.exit(1);
    }
};

process.on('SIGTERM', async () => {
    console.log('SIGTERM signal received: Closing DB connection');
    await sequelize.close();
    process.exit(0);
});

process.on('SIGINT', async () => {
    console.log('SIGINT signal received: Closing DB connection');
    await sequelize.close();
    process.exit(0);
});

startServer();

