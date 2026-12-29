//! all about destructuring
/**
 * array destructuring
 * object destructuring
 */

//* object destructuring
const order = {
  orderId: "ORD-5521",
  customer: {
    name: "Lamia Hasan",
    contact: {
      email: "lamia@example.com",
      phone: "+8801711002200",
    },
    address: {
      street: "House 22, Block C",
      city: "Narayanganj",
      country: "Bangladesh",
    },
  },
  items: [
    {
      productId: "PRD-101",
      name: "Wireless Mouse",
      quantity: 2,
      pricing: {
        unitPrice: 850,
        discount: {
          type: "percentage",
          value: 10,
        },
      },
    },
    {
      productId: "PRD-204",
      name: "Laptop Stand",
      quantity: 1,
      pricing: {
        unitPrice: 1500,
        discount: {
          type: "flat",
          value: 100,
        },
      },
    },
  ],
  payment: {
    method: "bkash",
    status: "paid",
    transaction: {
      id: "TXN-99821",
      timestamp: "2026-12-29T13:10:00Z",
    },
  },
  delivery: {
    status: "processing",
    expected: {
      date: "2026-12-31",
      window: {
        start: "10:00",
        end: "14:00",
      },
    },
  },
};

const {
  customer: { name },
  customer: {
    contact: { phone },
  },
  payment: { status },
  delivery: { status: deliveryStatus }, //! name alias
} = order;
console.log(name, phone, status, deliveryStatus);

//* array destructuring
const mySoul = ["me", "mrs", "son"];
console.log(mySoul);

const [, myHeart] = mySoul;
console.log(myHeart);
