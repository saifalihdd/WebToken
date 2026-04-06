const bcrypt = require('bcryptjs');

let users = [
  {
    id: 1,
    username: 'saifali',
    password: bcrypt.hashSync('2410511081', 10),
    robux: 1500,
    friends: 23
  }
];

module.exports = {
  findByUsername: (username) => users.find(user => user.username === username),
  findById: (id) => users.find(user => user.id === id),
};