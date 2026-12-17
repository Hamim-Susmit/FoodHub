import { fireEvent, render, screen } from '@testing-library/react';
import CartProvider from './CartProvider';
import CartContext from './cart-context';

test('merges quantities, ignores unknown removals and charges only remaining items', () => {
  const meal = { id: 'soup', price: 4.5, amount: 1 };
  render(
    <CartProvider>
      <CartContext.Consumer>
        {cart => (
          <>
            <button onClick={() => cart.addItem(meal)}>Add</button>
            <button onClick={() => cart.removeItem('missing')}>Unknown</button>
            <button onClick={() => cart.removeItem(meal.id)}>Remove</button>
            <output role="status">{JSON.stringify([cart.items, cart.totalAmount])}</output>
          </>
        )}
      </CartContext.Consumer>
    </CartProvider>
  );

  const click = name => fireEvent.click(screen.getByRole('button', { name }));
  const state = () => JSON.parse(screen.getByRole('status').textContent);
  click('Add');
  click('Add');
  expect(state()).toEqual([[{ ...meal, amount: 2 }], 9]);
  click('Unknown');
  expect(state()).toEqual([[{ ...meal, amount: 2 }], 9]);
  click('Remove');
  expect(state()).toEqual([[meal], 4.5]);
  click('Remove');
  expect(state()).toEqual([[], 0]);
});
