const {DataTypes} = require('sequelize');
const {sequelize} = require('../config/database');

const Answer = sequelize.define('Answer', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ANSWERS: {
        type: DataTypes.JSON,
        allowNull: false,
        field: 'ANSWERS'
    }
}, {
    tableName: 'surveys'
});

module.exports = Answer;