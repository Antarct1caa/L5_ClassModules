class ShoppingCart {
  _owner;
  _itemsCount;
  _isPaid;

  constructor(owner, itemsCount, isPaid = false) {
    this.owner = owner;
    this.itemsCount = itemsCount;
    this.isPaid = isPaid;
  }

  get owner() { return this._owner; }
  set owner(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new TypeError('owner должен быть непустой строкой');
    }
    this._owner = value;
  }

  get itemsCount() { return this._itemsCount; }
  set itemsCount(value) {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) {
      throw new TypeError('itemsCount должен быть целым числом >= 0');
    }
    this._itemsCount = value;
  }

  get isPaid() { return this._isPaid; }
  set isPaid(value) {
    if (typeof value !== 'boolean') {
      throw new TypeError('isPaid должен быть boolean');
    }
    this._isPaid = value;
  }

  show() {
    console.log(
      `Корзина: владелец = ${this._owner}, товаров = ${this._itemsCount}, оплачена = ${this._isPaid}`
    );
  }

  delete() {
    for (const key of Object.keys(this)) {
      delete this[key];
    }
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  checkout() {
    this.#pay();
  }

  #pay() {
    this._isPaid = true;
  }

  static clone(cart) {
    return new ShoppingCart(cart.owner, cart.itemsCount, cart.isPaid);
  }
}

class GiftCart extends ShoppingCart {
  _isGiftWrapped;

  constructor(owner, itemsCount, isPaid = false, isGiftWrapped = false) {
    super(owner, itemsCount, isPaid);
    this.isGiftWrapped = isGiftWrapped;
  }

  get isGiftWrapped() { return this._isGiftWrapped; }
  set isGiftWrapped(value) {
    if (typeof value !== 'boolean') {
      throw new TypeError('isGiftWrapped должен быть boolean');
    }
    this._isGiftWrapped = value;
  }

  show() {
    console.log(
      `Подарочная корзина: владелец = ${this.owner}, товаров = ${this.itemsCount}, ` +
      `оплачена = ${this.isPaid}, подарочная упаковка = ${this._isGiftWrapped}`
    );
  }

  delete() {
    delete this._isGiftWrapped;
    super.delete();
  }

  copy() {
    return super.copy();
  }

  static clone(cart) {
    return new GiftCart(cart.owner, cart.itemsCount, cart.isPaid, cart.isGiftWrapped);
  }
}

const carts = [
  new GiftCart('Иван', 3, false, true),
  new GiftCart('Мария', 10, true, false),
];

carts.forEach(cart => cart.show());
