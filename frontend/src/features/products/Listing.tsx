import { useState } from 'react'
import Icon from './Icon'
import { formatPrice, type Product } from './products'

function CartButton() {
  return (
    <button disabled className="cart-action" title="Cart is not available yet">
      <Icon name="cart" size={16} /> Add to Cart
    </button>
  )
}

export function Preview({ item }: { item?: Product }) {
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
        <article className="preview">
          <img
            alt={item.name}
            src={item.imageUrl}
            className="w-full rounded-2xl"
          />
          <div>
            <p className="text-blue-700 font-bold">{item.category}</p>
            <h1 className="text-3xl font-bold mt-3">{item.name}</h1>
            <p className="text-2xl font-semibold my-6">
              {formatPrice(item.pricePaise)}
            </p>
            <CartButton />
            <p className="text-sm text-slate-600 mt-3">
              Cart is not available yet.
            </p>
          </div>
        </article>
      ) : (
        <h1 className="my-12 text-3xl font-bold">Product unavailable</h1>
      )}
    </main>
  )
}

export default function Listing({ products }: { products: Product[] }) {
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
            <CartButton />
          </article>
        ))}
      </div>
    </section>
  )
}
