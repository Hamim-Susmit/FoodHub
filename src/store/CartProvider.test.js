import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import CartProvider from './CartProvider';
import CartContext from './cart-context';

test('merges quantities, ignores unknown removals and charges only remaining items', () => {
  const meal = { id: 'soup', price: 4.5, amount: 1 };
  const container = document.createElement('div');
  const root = createRoot(container);
  const previous = globalThis.IS_REACT_ACT_ENVIRONMENT;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  try {
    act(() => root.render(
      <CartProvider>
        <CartContext.Consumer>
          {cart => (
            <>
              <button onClick={() => cart.addItem(meal)}>Add</button>
              <button onClick={() => cart.removeItem('missing')}>Unknown</button>
              <button onClick={() => cart.removeItem(meal.id)}>Remove</button>
              <output>{JSON.stringify([cart.items, cart.totalAmount])}</output>
            </>
          )}
        </CartContext.Consumer>
      </CartProvider>
    ));

    const click = name => act(() => {
      const buttons = Array.from(container.querySelectorAll('button'));
      buttons.find(button => button.textContent === name).click();
    });
    const state = () => JSON.parse(container.querySelector('output').textContent);
    click('Add');
    click('Add');
    expect(state()).toEqual([[{ ...meal, amount: 2 }], 9]);
    click('Unknown');
    expect(state()).toEqual([[{ ...meal, amount: 2 }], 9]);
    click('Remove');
    expect(state()).toEqual([[meal], 4.5]);
    click('Remove');
    expect(state()).toEqual([[], 0]);
  } finally {
    act(() => root.unmount());
    globalThis.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
