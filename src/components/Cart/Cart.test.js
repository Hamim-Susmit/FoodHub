import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import CartProvider from '../../store/CartProvider';
import CartContext from '../../store/cart-context';
import Cart from './Cart';
import { db } from '../../database';

jest.mock('../../database', () => ({ db: { collection: jest.fn() } }));
jest.mock('../UI/Modal', () => ({ children }) => children);

test('keeps a failed order, prevents double submission and clears on acknowledgement', async () => {
  const host = document.createElement('div');
  const root = createRoot(host);
  const previous = globalThis.IS_REACT_ACT_ENVIRONMENT;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;
  const add = jest.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({ id: 'abc123' });
  db.collection.mockReturnValue({ add });
  const meal = { id: 'one', name: 'Soup', amount: 2, price: 4 };
  let context;
  try {
    act(() => root.render(<CartProvider>
      <CartContext.Consumer>{value => { context = value; return <Cart />; }}</CartContext.Consumer>
    </CartProvider>));
    act(() => context.addItem(meal));
    const order = () => Array.from(host.querySelectorAll('button')).find(b => b.textContent === 'Order');
    await act(async () => { order().click(); order().click(); });
    expect(add).toHaveBeenCalledTimes(1);
    expect(host.querySelector('[role="alert"]')).toBeTruthy();
    expect(context.items).toEqual([meal]);
    await act(async () => { order().click(); });
    expect(add).toHaveBeenCalledWith(expect.objectContaining({ items: [meal], priceTotal: 8 }));
    expect(context.items).toEqual([]);
    expect(context.totalAmount).toBe(0);
    expect(host.textContent).toContain('abc123');
    expect(order()).toBeUndefined();
  } finally {
    act(() => root.unmount());
    globalThis.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
