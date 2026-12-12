const dotenv = require('dotenv');

dotenv.config({ quiet: true });

const rawPort = process.env.PORT || '3000';
const port = Number(rawPort);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT environment variable: ${rawPort}`);
}

module.exports = { port };
