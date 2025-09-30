import Cart from '../service/Cart';
import Movie from '../domain/Movie';
import Book from '../domain/Book';
import MusicAlbum from '../domain/MusicAlbum';

test('new cart should be empty', () => {
  const cart = new Cart();
  expect(cart.items.length).toBe(0);
});

describe("testing functions", () => { 
  let cart: Cart;
  beforeAll(() => { 
     cart = new Cart();
  });

  test('add function should add items to the cart', () => {
  const movie = new Movie(1010, 'Мстители', 'The Avengers', 2012, "США", "Avengers Assemble!", "фантастика, боевик, фэнтези, приключения", "137 мин./ 02:17", 1500)
  cart.add(movie)
  expect(cart.items).toEqual([{country: "США",duration: "137 мин./ 02:17",genre: "фантастика, боевик, фэнтези, приключения",id: 1010, name: "Мстители", originalName: "The Avengers",price: 1500, slogan: "Avengers Assemble!", year: 2012}]);
});

test('calculateTotal should calculate total price in the cart correctly', () => {
  cart.add(new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225));
  cart.add(new MusicAlbum(1008, 'Meteora', 'Linkin Park', 900));
  expect(cart.calculateTotal()).toBe(4400);
});

test('calculateTotalWithDiscount should calculate total price with discount correctly', () => {
  expect(cart.calculateTotalWithDiscount(20)).toBe(3520);
});
  
  test('removeItem should remove an item from the cart by id', () => {
   cart.removeItem(1010);
   cart.removeItem(1008);
   expect(cart.items).toEqual([{id: 1001, name: 'War and Piece', author: 'Leo Tolstoy', price: 2000, pages: 1225}]);
});
})

