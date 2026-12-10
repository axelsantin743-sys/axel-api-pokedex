const {sequelize} = require('../config/sequelize')

const sequelize = new sequelize('process.env.DB_NAME', 'process.env.DB_USER', 'process.env.DB_PASSWORD', {
    host: 'process.env.DB_HOST',
    dialect: 'mysql',
    logging: console.log
})
module.exports = sequelize