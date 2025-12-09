class Product {
  constructor({ id, name, description, price, categoryId, isActive = true }) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.price = price;
    this.categoryId = categoryId;
    this.isActive = isActive;
  }

  changePrice(newPrice) {
    if (newPrice <= 0) {
      throw new Error('Ціна повинна бути більшою за нуль');
    }
    this.price = newPrice;
  }

  deactivate() {
    this.isActive = false;
  }

  activate() {
    this.isActive = true;
  }
}

module.exports = Product;
