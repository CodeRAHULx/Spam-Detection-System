const development = require('./development');
const production = require('./production');
const test = require('./test');

const config = {
  development,
  production,
  test,
};

const env = process.env.NODE_ENV || 'development';

// Fall back to the development config when NODE_ENV is unrecognised.
module.exports = config[env] || config.development;