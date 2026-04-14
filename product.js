
export class Product {
  #id;
  #title;
  #price;
  #category;
  #description;
  #image;

  constructor(id, title, price, category, description, image) {
    this.#id = id;
    this.#title = title;
    this.#price = price;
    this.#category = category;
    this.#description = description;
    this.#image = image;
  }

  // Getters
  get id() {return this.#id; }
  get title() {return this.#title; }
  get price() {return this.#price; }
  get category() {return this.#category; }
  get description() {return this.#description; }
  get image() {return this.#image; }

  getProductInfo() {
    return `[${this.#id}] ${this.#title} | Category: ${this.#category} | Price: $${this.#price.toFixed(2)}`;
  }
}
