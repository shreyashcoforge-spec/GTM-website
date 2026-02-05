import Link from 'next/link'

export default function Home(){
  const pushEvent = (name, payload={}) => {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: name, ...payload })
    alert(`Pushed event: ${name}`)
  }

  const addToCart = () => {
    pushEvent('add_to_cart', {
      ecommerce: { items: [{ id: 'sku123', name: 'Demo T-Shirt', price: 19.99, quantity: 1 }] }
    })
  }

  const purchase = () => {
    pushEvent('purchase', {
      ecommerce: { transaction_id: 'T12345', value: 29.98, currency: 'USD',
        items: [{ id: 'sku123', name: 'Demo T-Shirt', price: 19.99, quantity: 1 }] }
    })
  }

  return (
    <div style={{padding:32}}>
      <h1>GTM & GA Practice</h1>
      <p>Click to push sample events to the <code>dataLayer</code>.</p>
      <button onClick={() => pushEvent('sign_up', {method:'email'})}>Sign Up</button>{' '}
      <button onClick={addToCart}>Add to Cart</button>{' '}
      <button onClick={purchase}>Purchase</button>
      <p><Link href="/product">View Product (virtual pageview)</Link></p>
    </div>
  )
}