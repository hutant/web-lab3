const OrderItem = require('./OrderItem');

class Order {
  constructor({ id, userId, status = 'draft', createdAt = new Date() }) {
    this.id = id;
    this.userId = userId;
    this.status = status; // draft, confirmed, paid, cancelled
    this.createdAt = createdAt;
    this.items = [];
    this.totalAmount = 0;
  }

  addItem({ productId, quantity, unitPrice }) {
    const item = new OrderItem({ productId, quantity, unitPrice });
    this.items.push(item);
    this.recalculateTotal();
  }

  recalculateTotal() {
    this.totalAmount = this.items.reduce(
      (sum, item) => sum + item.lineTotal,
      0
    );
  }

  confirm() {
    if (this.items.length === 0) {
      throw new Error('Неможливо підтвердити порожнє замовлення');
    }
    this.status = 'confirmed';
  }

  markPaid() {
    this.status = 'paid';
  }

  cancel() {
    this.status = 'cancelled';
  }
}

module.exports = Order;
