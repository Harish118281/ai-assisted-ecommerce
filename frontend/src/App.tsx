import { useEffect, useState } from 'react'
import Icon from './features/products/Icon'
import Listing, { Details } from './features/products/Listing'
import { useCart } from './features/cart/useCart'
import {
  getProduct,
  getProducts,
  type Product,
  type ProductDetails,
} from './features/products/products'
import './App.css'

type Catalog =
  | { status: 'loading' }
  | { status: 'failed' }
  | { status: 'details'; item: ProductDetails | null }
  | { status: 'ready'; products: Product[] }

function Categories({ products }: { products: Product[] }) {
  const first = new Map<string, string>()
  for (const product of products)
    if (!first.has(product.category)) first.set(product.category, product.id)
  return (
    <nav className="departments" aria-label="Jump to a category">
      <div className="wrap flex items-center justify-between gap-6">
        <a href="#products">
          <Icon name="grid" />
          All products
        </a>
        {Array.from(first, ([name, id]) => (
          <a href={'#item-' + id} key={name}>
            <Icon name={name} />
            {name}
          </a>
        ))}
      </div>
    </nav>
  )
}

function App() {
  const [catalog, setCatalog] = useState<Catalog>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [showCart, setShowCart] = useState(false)
  const cart = useCart()
  const countLabel = cart.count + ' ' + (cart.count === 1 ? 'item' : 'items')
  const selected =
    location.pathname.match(/^\/products(?:\/(.*?))?\/?$/)?.[1] ??
    (location.pathname === '/products' ? '' : undefined)
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    queueMicrotask(async () => {
      if (signal.aborted) return
      try {
        const result: Catalog =
          selected === undefined
            ? { status: 'ready', products: await getProducts(signal) }
            : { status: 'details', item: await getProduct(selected, signal) }
        if (!signal.aborted) setCatalog(result)
      } catch {
        if (!signal.aborted) setCatalog({ status: 'failed' })
      }
    })
    return () => controller.abort()
  }, [attempt, selected])

  useEffect(() => {
    if (catalog.status === 'ready' && location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [catalog])

  const products = catalog.status === 'ready' ? catalog.products : []
  const available = products.length > 0
  return (
    <>
      <header>
        <div className="wrap flex items-center gap-7">
          <a className="logo" href="/" aria-label="Orbit home">
            <img width="38" height="38" src="/orbit.svg" alt="" />
            Orbit
          </a>
          <nav aria-label="Main" className="primary">
            <a
              href="/"
              aria-current={selected === undefined ? 'page' : undefined}
            >
              Home
            </a>
            <a href="/#products">Products</a>
          </nav>
          <div className="ml-auto flex gap-5 items-center">
            <span className="locale">
              <span className="flag" aria-hidden="true" />
              India <span className="opacity-50">/</span> INR
            </span>
            <button
              aria-label={
                cart.available ? 'Cart, ' + countLabel : 'Cart unavailable'
              }
              aria-controls="cart-note"
              aria-expanded={showCart}
              onClick={() => setShowCart(!showCart)}
              className="cart-info"
            >
              <Icon name="cart" size={22} />
              Cart{' '}
              <small aria-hidden="true">
                {cart.available ? cart.count : '!'}
              </small>
            </button>
          </div>
        </div>
        <p
          hidden={!showCart}
          id="cart-note"
          className="text-center p-3 text-sm bg-slate-700"
        >
          {!cart.available
            ? 'Could not read your saved cart.'
            : cart.count
              ? countLabel + ' saved on this device.'
              : 'Your cart is empty.'}
        </p>
      </header>
      {catalog.status === 'details' ? (
        <Details item={catalog.item} cart={cart} />
      ) : (
        <>
          {available && <Categories products={products} />}
          <main className="wrap">
            {available && (
              <section className="hero">
                <div className="hero-copy">
                  <p className="eyebrow">
                    <span aria-hidden="true">&#10022;</span> The tech edit
                  </p>
                  <h1>
                    Upgrade your <br />
                    <span>everyday.</span>
                  </h1>
                  <p className="subtitle">Explore audio, wearables and more.</p>
                  <a className="cta" href="#products">
                    Shop now <Icon name="arrow" size={18} />
                  </a>
                </div>
              </section>
            )}
            {available ? (
              <Listing products={products} cart={cart} />
            ) : (
              <section className="state" id="products">
                {catalog.status === 'loading' ? (
                  <>
                    <p role="status" className="text-center font-semibold">
                      {selected === undefined
                        ? 'Loading products…'
                        : 'Loading product…'}
                    </p>
                    <div className="cards mt-8" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, i) => (
                        <div
                          key={i}
                          className="rounded-2xl aspect-square bg-slate-200 motion-safe:animate-pulse"
                        />
                      ))}
                    </div>
                  </>
                ) : catalog.status === 'failed' ? (
                  <div role="alert">
                    <h1>
                      {selected === undefined
                        ? 'Couldn’t load products'
                        : 'Couldn’t load product'}
                    </h1>
                    <p>Check your connection and try again.</p>
                    <button
                      className="cta"
                      onClick={() => {
                        setCatalog({ status: 'loading' })
                        setAttempt((n) => n + 1)
                      }}
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  <>
                    <h1>No products yet</h1>
                    <p>Check back soon for new arrivals.</p>
                  </>
                )}
              </section>
            )}
          </main>
        </>
      )}
    </>
  )
}

export default App
