import type { Cart } from '../cart/useCart'
import { useState } from 'react'
import Icon from './Icon'
import { formatPrice, type Product, type ProductDetails } from './products'

function CartButton({ cart, id }: { cart: Cart; id: string }) {
  const quantity = cart.quantity(id)
  return (
    <div className="purchase">
      <button className="cart-action" onClick={() => cart.add(id)}>
        <Icon name="cart" size={17} /> Add to Cart
      </button>
      <div
        role="status"
        className="text-center text-sm font-semibold text-blue-800"
      >
        {quantity > 0 ? quantity + ' in cart' : ''}
      </div>
      {cart.failedId === id && (
        <p role="alert" className="text-sm text-red-800">
          Could not save this item. Check browser storage and try again.
        </p>
      )}
    </div>
  )
}

export function Details({
  item,
  cart,
}: {
  item: ProductDetails | null
  cart: Cart
}) {
  return (
    <main className="wrap py-8">
      <a
        href={item ? '/#item-' + item.id : '/#products'}
        className="inline-flex items-center gap-2 font-semibold text-blue-700"
      >
        <Icon name="back" />
        Back to products
      </a>
      {item ? (
        <article className="details">
          <img
            alt={item.name}
            src={item.imageUrl}
            width="480"
            height="480"
            className="w-full rounded-2xl"
          />
          <div>
            <p className="eyebrow">{item.category}</p>
            <h1 className="text-3xl sm:text-4xl tracking-tight font-bold mt-3">
              {item.name}
            </h1>
            <p className="text-3xl font-bold my-5">
              {formatPrice(item.pricePaise)}
            </p>
            <h2 className="font-semibold border-t border-slate-200 pt-5">
              About this product
            </h2>
            <p className="text-slate-600 leading-7 mt-2 mb-6">
              {item.description ?? 'No description available.'}
            </p>
            <CartButton id={item.id} cart={cart} />
          </div>
        </article>
      ) : (
        <section className="state">
          <h1>Product unavailable</h1>
          <p>Check the link or return to the product listing.</p>
        </section>
      )}
    </main>
  )
}

export default function Listing({
  products,
  cart,
}: {
  products: Product[]
  cart: Cart
}) {
  const [list, setList] = useState(false)
  return (
    <section id="products" className="listing">
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight">All products</h2>
          <span className="text-sm font-semibold text-slate-600">
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </span>
        </div>
        <div className="views" role="group" aria-label="Product layout">
          {['grid', 'list'].map((mode, i) => (
            <button
              key={mode}
              aria-label={i ? 'List view' : 'Grid view'}
              aria-pressed={list === !!i}
              onClick={() => setList(!!i)}
            >
              <Icon name={mode} size={18} />
            </button>
          ))}
        </div>
      </div>
      <div className={list ? 'rows' : 'cards'}>
        {products.map((p) => (
          <article key={p.id} id={'item-' + p.id} className="product">
            <a
              href={'/products/' + p.id}
              aria-label={p.name}
              className="product-link"
            >
              <img width="414" height="414" src={p.imageUrl} alt={p.name} />
              <div className="info">
                <p className="category">{p.category}</p>
                <h3 className="font-semibold">{p.name}</h3>
                <p className="price">{formatPrice(p.pricePaise)}</p>
              </div>
            </a>
            <CartButton cart={cart} id={p.id} />
          </article>
        ))}
      </div>
    </section>
  )
}
