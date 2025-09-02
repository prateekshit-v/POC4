import Sequelize from 'sequelize';

// Set up the Sequelize instance
const sequelize = new Sequelize('ecommerce', 'dev', '12345', {
  host: 'localhost',
  dialect: 'mariadb',
  logging: false,
});

// Define connectDB function to handle the DB connection
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

export default sequelize;
