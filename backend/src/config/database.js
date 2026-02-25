const {Sequelize} = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres', 

        logging: process.env.NODE_ENV === 'development' ? console.log : false, 
        pool:{
            max: 5, 
            min: 0, 
            acquire: 30000, 
            idle: 10000 
        },
        timezone: '+00:00', 
        define: {
            timestamps: true, 
            underscored: true,
            freezeTableName: true 
        }
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('PostgreSQL database connected successfully');
        await sequelize.sync({
            alter: true
        });
        console.log('Tables synchronized or created successfully');
    } catch (error) {
        console.error('Error connecting to PostgreSQL database:', error.message);
        process.exit(1); 
    }
}

module.exports = {sequelize, connectDB};


