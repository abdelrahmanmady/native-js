describe("ShoppingCart class", () => {
  let cart;

  beforeEach(() => {
    cart = new ShoppingCart("John Doe");
  });

  describe("addItem()", () => {
    it("should add a new item to the cart", () => {
      const item = { name: "Laptop", price: 999.99 };
      cart.addItem(item);
      expect(cart.items.length).toBe(1);
      expect(cart.items[0]).toEqual(item);
    });
  });

  describe("getTotal()", () => {
    it("should calculate total price correctly when the cart is not empty", () => {
      cart.addItem({ name: "Laptop", price: 999.99 });
      cart.addItem({ name: "Mouse", price: 29.99 });
      cart.addItem({ name: "Keyboard", price: 79.99 });
      expect(cart.getTotal()).toBeCloseTo(1109.97, 2);
    });

    it("total price should be 0 when the cart is empty", () => {
      expect(cart.getTotal()).toBe(0);
    });
  });

  describe("checkout()", () => {
    it("should start payment process with total amount", () => {
      const paymentService = jasmine.createSpyObj("paymentService", [
        "processPayment",
      ]);

      cart.addItem({ name: "Laptop", price: 999.99 });
      cart.addItem({ name: "Mouse", price: 29.99 });

      const result = cart.checkout(paymentService);

      expect(paymentService.processPayment).toHaveBeenCalledWith(1029.98);
      expect(result).toBe("Payment of $1029.98 processed.");
    });

    it("should not start the payment process if cart is empty", () => {
      const paymentService = jasmine.createSpyObj("paymentService", [
        "processPayment",
      ]);

      const result = cart.checkout(paymentService);

      expect(paymentService.processPayment).not.toHaveBeenCalled();
      expect(result).toBe("Cart is empty!");
    });
  });
});
