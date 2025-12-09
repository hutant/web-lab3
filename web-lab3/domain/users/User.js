class User {
  constructor({ id, email, name, role = 'customer', createdAt = new Date() }) {
    this.id = id;
    this.email = email;
    this.name = name;
    this.role = role; // customer, admin
    this.createdAt = createdAt;
  }

  isAdmin() {
    return this.role === 'admin';
  }

  changeName(newName) {
    this.name = newName;
  }
}

module.exports = User;
