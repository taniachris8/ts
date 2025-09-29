import Cart from '../service/Cart';
import Movie from '../domain/Movie';

test('new cart should be empty', () => {
  const cart = new Cart();
  expect(cart.items.length).toBe(0);
});

test('add function should add items to the cart', () => {
  const cart = new Cart();
  const movie = new Movie(1010, 'Мстители', 'The Avengers', 2012, "США", "Avengers Assemble!", "фантастика, боевик, фэнтези, приключения", "137 мин./ 02:17", 1500)
  cart.add(movie)
  expect(cart.items).toEqual([{country: "США",duration: "137 мин./ 02:17",genre: "фантастика, боевик, фэнтези, приключения",id: 1010, name: "Мстители", originalName: "The Avengers",price: 1500, slogan: "Avengers Assemble!", year: 2012}]);
});