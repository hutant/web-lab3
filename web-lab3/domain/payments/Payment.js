class Payment {
  constructor({ id, orderId, amount, method, status = 'pending', createdAt = new Date() }) {
    this.id = id;
    this.orderId = orderId;
    this.amount = amount;
    this.method = method; // card, paypal, crypto...
    this.status = status; // pending, success, failed
    this.createdAt = createdAt;
  }

  markSuccess() {
    this.status = 'success';
  }

  markFailed() {
    this.status = 'failed';
  }
}

module.exports = Payment;
