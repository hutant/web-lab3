# Сутності домену MiniShop

## Піддомен: Catalog

### Product
- id: унікальний ідентифікатор товару
- name: назва товару
- description: короткий опис
- price: ціна за одиницю
- categoryId: посилання на категорію
- isActive: чи показувати товар у каталозі

### Category
- id: ідентифікатор категорії
- name: назва категорії
- description: опис (необовʼязковий)

---

## Піддомен: Orders

### Order
- id: ідентифікатор замовлення
- userId: посилання на користувача
- status: стан замовлення (draft, confirmed, paid, cancelled)
- totalAmount: загальна сума
- createdAt: дата створення
- items: список OrderItem

### OrderItem
- productId: посилання на товар
- quantity: кількість
- unitPrice: ціна за одиницю на момент замовлення
- lineTotal: підсумок по позиції

---

## Піддомен: Payments

### Payment
- id: ідентифікатор платежу
- orderId: посилання на замовлення
- amount: сума
- status: стан платежу (pending, success, failed)
- method: спосіб оплати (card, paypal, crypto тощо)
- createdAt: дата створення

---

## Піддомен: Users

### User
- id: ідентифікатор користувача
- email: email для входу
- name: імʼя користувача
- role: роль (customer, admin)
- createdAt: дата реєстрації
