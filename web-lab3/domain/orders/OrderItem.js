class OrderItem {
  constructor({ productId, quantity, unitPrice }) {
    this.productId = productId;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
    this.lineTotal = this.quantity * this.unitPrice;
  }

  changeQuantity(newQuantity) {
    if (newQuantity <= 0) {
      throw new Error('Кількість повинна бути більшою за нуль');
    }
    this.quantity = newQuantity;
    this.lineTotal = this.quantity * this.unitPrice;
  }
}

module.exports = OrderItem;
