require('dotenv').config();
const app = require('./app');
const { sequelize } = require('./config/db');
const { seedAdmin } = require('./utils/seed');

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    await seedAdmin();
    app.listen(PORT, () => {
      console.log(`API running on http://localhost:${PORT}`);
      console.log(`Swagger:    http://localhost:${PORT}/api/docs`);
    });
  } catch (err) {
    console.error('Failed to start:', err);
    process.exit(1);
  }
})();
