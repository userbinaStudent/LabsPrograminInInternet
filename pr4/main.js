// Product constructor
function Product(name, price, category) {
  this.name = name;
  this.price = price;
  this.category = category;
}

// Order constructor
function Order(id) {
  this.id = id;
  this.products = [];
  this.total = 0;
}

// Customer constructor
function Customer(name) {
  this.name = name;
  this.orders = [];
}

// Shared methods stored in one object (the prototype)
const common = {
  show(text) {
    console.log(text);
    document.getElementById("output").textContent += text + "\n";
  },
};

// Prototype inheritance: all three get the "show" method
Product.prototype = Object.create(common);
Order.prototype = Object.create(common);
Customer.prototype = Object.create(common);

// Add a product to the order and update the total
Order.prototype.addProduct = function (product) {
  this.products.push(product);
  this.total = this.total + product.price;
};

// Add an order to the customer
Customer.prototype.addOrder = function (order) {
  this.orders.push(order);
};

// Show all orders of the customer
Customer.prototype.viewOrders = function () {
  this.show("Замовлення клієнта " + this.name + ":");
  for (let i = 0; i < this.orders.length; i++) {
    const order = this.orders[i];
    this.show("Замовлення №" + order.id + ", сума: " + order.total + " грн");
    for (let j = 0; j < order.products.length; j++) {
      const p = order.products[j];
      this.show("  - " + p.name + " (" + p.category + "), " + p.price + " грн");
    }
  }
};

// Test objects
const laptop = new Product("Ноутбук", 25000, "Електроніка");
const mouse = new Product("Миша", 600, "Аксесуари");
const book = new Product("Книга JavaScript", 900, "Книги");

const order1 = new Order(1);
order1.addProduct(laptop);
order1.addProduct(mouse);

const order2 = new Order(2);
order2.addProduct(book);

const customer = new Customer("Олена");
customer.addOrder(order1);
customer.addOrder(order2);

customer.viewOrders();