import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    calculateTotal(): number { 
        return this._items.reduce((acc, item) => acc + item.price, 0)
    }

    calculateTotalWithDiscount(discount: number): number { 
         const total = this.calculateTotal();
         return total - (total * discount) / 100;
    }

    removeItem(id: number): void { 
        const filteredCart = this._items.filter(item => item.id !== id);
        this._items = filteredCart;
    }
}