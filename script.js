// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

const cartWithTotals = cart.map(item => ({
  ...item,
  total: item.price * item.quantity
}));

const itemDescriptions = cart.map(({ name, price }) => `${name} - ₱${price}`);

const totalCartValue = cart.reduce((sum, { price, quantity }) => sum + price * quantity, 0);

document.getElementById("cart-with-totals").innerHTML = `
  <strong>Cart with Totals:</strong><br>
  ${cartWithTotals.map(item => `${item.name} (₱${item.price}) x ${item.quantity} = ₱${item.total}`).join('<br>')}`;

document.getElementById("item-descriptions").innerHTML = `
  <strong>Item Descriptions:</strong><br>
  ${itemDescriptions.join('<br>')}`;

document.getElementById("total-cart-value").innerHTML = `
  <strong>Total Cart Value:</strong> ₱${totalCartValue}`;
