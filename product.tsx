import { useEffect } from 'react'
export default function Product(){
  useEffect(()=> {
    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({ event: 'virtual_pageview', page: { path: '/product', title: 'Demo T-Shirt' } })
  },[])

  const addToCart = () => {
    window.dataLayer.push({ event: 'add_to_cart', ecommerce: { items:[{id:'sku123', name:'Demo T-Shirt', price:19.99, quantity:1}] } })
    alert('Added to cart')
  }

  return (
    <div style={{padding:32}}>
      <h1>Demo T-Shirt</h1>
      <p>Price: $19.99</p>
      <button onClick={addToCart}>Add to Cart</button>
      <p><a href="/">Back</a></p>
    </div>
  )
}