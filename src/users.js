const fs = require('fs');
const path = require('path');

const usersPath = path.join(__dirname, '..', 'data', 'users.json');

module.exports = () => JSON.parse(fs.readFileSync(usersPath, 'utf-8'));
