import { useState } from 'react'
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { dishes } from '../data/menu'
import { useCart } from '../store/cart'
import { demoId, money } from '../utils/format'
import { Confirmation, Field } from './Forms'
import { Dialog } from './Dialog'

export function Cart({ onClose }: { onClose: () => void }) {
  const { quantities, setQuantity, clear } = useCart()
  const [delivery, setDelivery] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const [receipt, setReceipt] = useState<{ id: string; total: number }>()
  const items = dishes.filter(dish => quantities[dish.id] > 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * quantities[item.id], 0)
  const fee = delivery && items.length ? 600 : 0
  return <Dialog title={receipt ? 'Order confirmation' : 'Your order'} className="drawer" onClose={onClose}>
    {receipt ? <><Confirmation title="Demo order complete"><p>Order {receipt.id} · {money(receipt.total)}</p><p>Your cart has been cleared. This was a browser-only checkout preview.</p></Confirmation><button className="button gold" type="button" onClick={onClose}>Continue browsing</button></> :
    items.length === 0 ? <div className="empty"><ShoppingBag size={36} strokeWidth={1}/><h3>Your bag is empty</h3><p>Explore the menu to start your order.</p><a className="button gold" href="#menu" onClick={onClose}>Explore menu</a></div> :
    <>
      <ul className="cart-items">{items.map(dish => <li key={dish.id}>
        <div><h3>{dish.name}</h3><p>{money(dish.price * quantities[dish.id])}</p></div>
        <div className="quantity"><button type="button" aria-label={'Decrease ' + dish.name} onClick={() => setQuantity(dish.id, quantities[dish.id] - 1)}><Minus size={16}/></button><span>{quantities[dish.id]}</span><button type="button" aria-label={'Increase ' + dish.name} disabled={quantities[dish.id] >= 25} onClick={() => setQuantity(dish.id, quantities[dish.id] + 1)}><Plus size={16}/></button></div>
        <button className="icon-button remove" type="button" aria-label={'Remove ' + dish.name} onClick={() => setQuantity(dish.id, 0)}><Trash2 size={17}/></button>
      </li>)}</ul>
      <fieldset className="fulfillment"><legend>Fulfillment</legend><label><input type="radio" name="fulfillment" checked={!delivery} onChange={() => setDelivery(false)}/> Pickup</label><label><input type="radio" name="fulfillment" checked={delivery} onChange={() => setDelivery(true)}/> Delivery</label></fieldset>
      <dl className="totals"><div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>{delivery && <div><dt>Delivery fee</dt><dd>{money(fee)}</dd></div>}<div><dt>Total</dt><dd>{money(subtotal + fee)}</dd></div></dl>
      {checkout ?
        <form className="form-grid" onSubmit={(event) => { event.preventDefault(); setReceipt({ id: demoId('SO'), total: subtotal + fee }); clear() }}>
          <p className="span-form muted">Demo checkout. Use sample information. No payment is collected.</p>
          <div className="span-form"><Field label="Full name"><input name="name" autoComplete="name" maxLength={100} required/></Field></div>
          <Field label="Email"><input type="email" name="email" maxLength={150} autoComplete="email" required/></Field>
          <Field label="Phone number"><input type="tel" name="phone" autoComplete="tel" maxLength={24} required/></Field>
          {delivery && <div className="span-form"><Field label="Delivery address"><textarea name="address" autoComplete="street-address" rows={2} maxLength={250} required/></Field></div>}
          <button className="button gold span-form" type="submit">Place demo order</button>
        </form> : <button className="button gold w-full" type="button" onClick={() => setCheckout(true)}>Continue to demo checkout</button>}
    </>}
  </Dialog>
}
