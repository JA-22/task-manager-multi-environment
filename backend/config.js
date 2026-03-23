const path = require('path');
const dotenv = require('dotenv');

const nodeEnv = process.env.NODE_ENV || 'development';

// Map common NODE_ENV values to the desired env file suffix
const envSuffix = nodeEnv === 'production' ? 'prod' : nodeEnv === 'qa' ? 'qa' : 'dev';

// Load base variables first, then override with environment-specific file
dotenv.config({ path: path.resolve(__dirname, '.env') });
dotenv.config({ path: path.resolve(__dirname, `.env.${envSuffix}`) });

module.exports = {
  nodeEnv,
  port: process.env.PORT ? Number(process.env.PORT) : 3000,
};
