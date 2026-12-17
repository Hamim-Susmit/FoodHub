import { useContext, useRef, useState } from 'react';

import Modal from '../UI/Modal';
import CartItem from './CartItem';
import classes from './Cart.module.css';
import CartContext from '../../store/cart-context';
import {db} from '../../database';

const Cart = (props) => {
  const cartCtx = useContext(CartContext);

  const totalAmount = `৳${cartCtx.totalAmount.toFixed(2)}`;
  const hasItems = cartCtx.items.length > 0;

  const cartItemRemoveHandler = (id) => {
    cartCtx.removeItem(id);
  };

  const cartItemAddHandler = (item) => {
    cartCtx.addItem({ ...item, amount: 1 });
  };

  const [status, setStatus] = useState('idle');
  const [receipt, setReceipt] = useState('');
  const submitting = useRef(false);
  const busy = status === 'saving';

  const postData = async () => {
    if (!hasItems || submitting.current) return;
    submitting.current = true;
    setStatus('saving');
    try {
      const order = await db.collection('Food').add({
        items: cartCtx.items,
        priceTotal: cartCtx.totalAmount,
        time: new Date().toISOString(),
      });
      cartCtx.clearCart();
      setReceipt(order.id);
      setStatus('saved');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  };

  const cartItems = (
    <ul className={classes['cart-items']}>
      {cartCtx.items.map((item) => (
        <CartItem
          key={item.id}
          name={item.name}
          amount={item.amount}
          price={item.price}
          onRemove={cartItemRemoveHandler.bind(null, item.id)}
          onAdd={cartItemAddHandler.bind(null, item)}
        />
      ))}
    </ul>
  );

  return (
    <Modal onClose={busy ? undefined : props.onClose}>
      {status === 'saved' && <p role="status">Order received. Reference {receipt}</p>}
      {status === 'error' && <p role="alert">Order failed. Your cart is unchanged. Please retry.</p>}
      {busy && <p role="status">Sending order…</p>}
      <fieldset disabled={busy} style={{ border: 0, margin: 0, padding: 0 }}>
      {status !== 'saved' && <>
      {cartItems}
      <div className={classes.total}>
        <span>Total Amount</span>
        <span>{totalAmount}</span>
      </div>
      </>}
      <div className={classes.actions}>
        <button className={classes['button--alt']} onClick={props.onClose}>
          Close
        </button>
        {hasItems && <button className={classes.button} onClick={postData}>Order</button>}
      </div>
      </fieldset>
    </Modal>
  );
};

export default Cart;
