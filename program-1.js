class Calculator {
  constructor(a, b) {
    this.a = parseFloat(a); 
    this.b = parseFloat(b); 
  }

  calculate(operation) {
    switch (operation) {
      case "add":
        return this.a + this.b;
      case "sub":
        return this.a - this.b;
      case "mul":
        return this.a * this.b;
      case "div":
        return this.b !== 0 ? this.a / this.b : "Error: Division by zero";
      default:
        return "Invalid operation";
    }
  }
}


