type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  deliveryMethod: DeliveryMethod;
  isUrgent: boolean;
}

function calculateOrder(order: Order) {
  const subtotal = order.price * order.quantity;
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0;
  const urgencyFee = order.isUrgent ? 500 : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return {
    subtotal,
    deliveryCost,
    urgencyFee,
    total,
  };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim().length === 0) {
    return "название товара не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const validationError = validateOrder(order);

  if (validationError !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${validationError}`);
    return;
  }

  const { subtotal, deliveryCost, urgencyFee, total } = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${subtotal} | доставка: ${deliveryCost} | срочность: ${urgencyFee} | итого: ${total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    isUrgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    isUrgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    deliveryMethod: "courier",
    isUrgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
