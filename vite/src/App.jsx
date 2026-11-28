import { useEffect, useMemo, useState } from 'react'
import './App.css'

const products = [
  {
    id: 1,
    name: 'Sculpted Stoneware Vase',
    category: 'Ceramics',
    price: 48,
    label: 'Bestseller',
    image:
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85',
    color: 'sand',
  },
  {
    id: 2,
    name: 'Form No. 02 Table Lamp',
    category: 'Lighting',
    price: 189,
    label: 'New',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    color: 'stone',
  },
  {
    id: 3,
    name: 'Sunday Linen Throw',
    category: 'Textiles',
    price: 96,
    label: '',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
    color: 'linen',
  },
  {
    id: 4,
    name: 'Everyday Espresso Set',
    category: 'Ceramics',
    price: 64,
    label: 'Almost gone',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=85',
    color: 'clay',
  },
  {
    id: 5,
    name: 'Arc Oak Side Table',
    category: 'Furniture',
    price: 320,
    label: '',
    image:
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=85',
    color: 'wood',
  },
  {
    id: 6,
    name: 'Soft Form Pendant',
    category: 'Lighting',
    price: 145,
    label: 'New',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    color: 'stone',
  },
  {
    id: 7,
    name: 'Handwoven Market Basket',
    category: 'Textiles',
    price: 72,
    label: '',
    image:
      'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=900&q=85',
    color: 'basket',
  },
  {
    id: 8,
    name: 'Ripple Glass Carafe',
    category: 'Ceramics',
    price: 54,
    label: '',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
    color: 'glass',
  },
]

const categories = ['All pieces', 'Ceramics', 'Lighting', 'Textiles', 'Furniture']

const collections = [
  {
    name: 'The art of the everyday',
    category: 'Ceramics',
    image:
      'https://images.unsplash.com/photo-1493106641515-6b5631de4bb9?auto=format&fit=crop&w=1000&q=85',
    className: 'collection-wide',
  },
  {
    name: 'A softer kind of light',
    category: 'Lighting',
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
  {
    name: 'Room to unwind',
    category: 'Textiles',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
    className: '',
  },
]

function Icon({ name, size = 20, className = '' }) {
  const paths = {
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      </>
    ),
    heart: <path d="M20.8 8.8c0 5.3-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.8a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z" />,
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m13 5 7 7-7 7" />
      </>
    ),
    plus: (
      <>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="m5 7 1 14h12l1-14" />
        <path d="M9 7V4h6v3" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  )
}

function App() {
  const [activeCategory, setActiveCategory] = useState('All pieces')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!cartOpen) return undefined

    function handleKeyDown(event) {
      if (event.key === 'Escape') setCartOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [cartOpen])

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All pieces' || product.category === activeCategory
      const matchesSearch =
        !query ||
        `${product.name} ${product.category}`.toLowerCase().includes(query)
      const matchesFavorites =
        !favoritesOnly || favorites.includes(product.id)
      return matchesCategory && matchesSearch && matchesFavorites
    })
  }, [activeCategory, favorites, favoritesOnly, searchTerm])

  const cartItems = cart
    .map((item) => ({
      ...products.find((product) => product.id === item.id),
      quantity: item.quantity,
    }))
    .filter((item) => item.id)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  function addToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id)
      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...currentCart, { id: product.id, quantity: 1 }]
    })
    setNotice(`${product.name} added to your bag`)
  }

  function changeQuantity(productId, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function toggleFavorite(productId) {
    setFavorites((currentFavorites) =>
      currentFavorites.includes(productId)
        ? currentFavorites.filter((id) => id !== productId)
        : [...currentFavorites, productId],
    )
  }

  function browseCategory(category) {
    setActiveCategory(category)
    setFavoritesOnly(false)
    setSearchTerm('')
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleSearch(event) {
    event.preventDefault()
    setActiveCategory('All pieces')
    setFavoritesOnly(false)
    setSearchOpen(false)
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
  }

  function handleCheckout() {
    setNotice('Your bag is ready — checkout is coming soon.')
    setCartOpen(false)
  }

  return (
    <div className="storefront" id="top">
      <div className="announcement">
        <p>Thoughtful things for slower days</p>
        <a href="#shop">
          Complimentary shipping on orders over $100 <span>→</span>
        </a>
      </div>

      <header className="site-header">
        <button
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="icon-button mobile-menu-button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          type="button"
        >
          <Icon name={mobileMenuOpen ? 'close' : 'menu'} />
        </button>
        <a aria-label="Mwachy Enterprice home" className="wordmark" href="#">
          mwachy enterprice<span>.</span>
          <small>OBJECTS FOR LIVING</small>
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <a href="#shop" onClick={() => setMobileMenuOpen(false)}>
            Shop
          </a>
          <a href="#collections" onClick={() => setMobileMenuOpen(false)}>
            Collections
          </a>
          <a href="#story" onClick={() => setMobileMenuOpen(false)}>
            Our story
          </a>
        </nav>
        <div className="header-actions">
          <button
            aria-label={searchOpen ? 'Close search' : 'Search'}
            className={`icon-button ${searchOpen ? 'is-active' : ''}`}
            onClick={() => setSearchOpen((open) => !open)}
            type="button"
          >
            <Icon name={searchOpen ? 'close' : 'search'} />
          </button>
          <button
            aria-label="Your favorites"
            aria-pressed={favoritesOnly}
            className="icon-button favorite-link"
            onClick={() => {
              setActiveCategory('All pieces')
              setFavoritesOnly(true)
              setSearchTerm('')
              document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
              setNotice(
                favorites.length
                  ? `${favorites.length} saved ${favorites.length === 1 ? 'favorite' : 'favorites'}`
                  : 'Tap a heart to save your favorite pieces',
              )
            }}
            type="button"
          >
            <Icon name="heart" />
            {favorites.length > 0 && (
              <span className="action-count">{favorites.length}</span>
            )}
          </button>
          <button
            aria-label={`Open bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            className="icon-button bag-button"
            onClick={() => setCartOpen(true)}
            type="button"
          >
            <Icon name="bag" />
            <span>Bag</span>
            <span className="bag-count">{cartCount}</span>
          </button>
        </div>
        {searchOpen && (
          <form className="search-panel" onSubmit={handleSearch}>
            <Icon name="search" size={19} />
            <input
              aria-label="Search products"
              autoFocus
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="What are you looking for?"
              value={searchTerm}
            />
            <button type="submit">Search</button>
          </form>
        )}
      </header>

      <main>
        <section aria-label="Featured collection" className="hero">
          <img
            alt="A sunlit, thoughtfully layered living room"
            className="hero-image"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">A little more room to breathe</p>
            <h1>Make space<br />for the good.</h1>
            <p className="hero-description">
              RUTO MUST GO 
            </p>
            <a className="button button-light" href="#shop">
              Find your something <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="hero-index">
            <span>01</span>
            <i />
            <span>03</span>
          </div>
          <p className="hero-caption">The Sunday edit · Issue 04</p>
        </section>

        <section aria-label="Our values" className="value-strip">
          <p><span>✳</span> Made to be lived with</p>
          <p><span>✳</span> Thoughtfully sourced</p>
          <p><span>✳</span> Always a little different</p>
          <p><span>✳</span> Here for the long run</p>
        </section>

        <section className="collections-section section-wrap" id="collections">
          <div className="section-heading collections-heading">
            <div>
              <p className="eyebrow">Find your feeling</p>
              <h2>Little things, big difference.</h2>
            </div>
            <a className="text-link" href="#shop">
              Explore everything <Icon name="arrow" size={17} />
            </a>
          </div>
          <div className="collection-grid">
            {collections.map((collection, index) => (
              <button
                className={`collection-card ${collection.className}`}
                key={collection.name}
                onClick={() => browseCategory(collection.category)}
                type="button"
              >
                <img alt="" loading="lazy" src={collection.image} />
                <span className="collection-number">0{index + 1}</span>
                <span className="collection-card-copy">
                  <span>{collection.name}</span>
                  <span className="collection-arrow"><Icon name="arrow" size={18} /></span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="shop-section section-wrap" id="shop">
          <div className="section-heading shop-heading">
            <div>
              <p className="eyebrow">Good things are here</p>
              <h2>Meet your new favorites.</h2>
            </div>
            <a className="text-link" href="#shop">
              View all pieces <Icon name="arrow" size={17} />
            </a>
          </div>
          <div aria-label="Filter products by category" className="filter-row">
            <div className="category-filters">
              {categories.map((category) => (
                <button
                  aria-pressed={!favoritesOnly && activeCategory === category}
                  className={!favoritesOnly && activeCategory === category ? 'active' : ''}
                  key={category}
                  onClick={() => {
                    setActiveCategory(category)
                    setFavoritesOnly(false)
                  }}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="results-count">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className={`product-image-wrap ${product.color}`}>
                    <img alt={product.name} loading="lazy" src={product.image} />
                    {product.label && (
                      <span className="product-label">{product.label}</span>
                    )}
                    <button
                      aria-label={
                        favorites.includes(product.id)
                          ? `Remove ${product.name} from favorites`
                          : `Add ${product.name} to favorites`
                      }
                      aria-pressed={favorites.includes(product.id)}
                      className={`favorite-button ${favorites.includes(product.id) ? 'is-favorite' : ''}`}
                      onClick={() => toggleFavorite(product.id)}
                      type="button"
                    >
                      <Icon name="heart" size={19} />
                    </button>
                    <button
                      className="quick-add"
                      onClick={() => addToCart(product)}
                      type="button"
                    >
                      <Icon name="plus" size={17} /> Add to bag
                    </button>
                  </div>
                  <div className="product-info">
                    <div>
                      <p className="product-category">{product.category}</p>
                      <h3>{product.name}</h3>
                    </div>
                    <p className="product-price">${product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <p>
                {favoritesOnly
                  ? 'No saved favorites just yet.'
                  : 'No pieces found just yet.'}
              </p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All pieces')
                  setFavoritesOnly(false)
                }}
                type="button"
              >
                {favoritesOnly ? 'Browse all pieces' : 'Clear your search'}
              </button>
            </div>
          )}
        </section>

        <section className="story-section" id="story">
          <div className="story-image-wrap">
            <img
              alt="A quiet corner filled with natural light and tactile materials"
              loading="lazy"
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
            />
            <span className="story-stamp">MADE FOR<br />THE EVERYDAY</span>
          </div>
          <div className="story-copy">
            <p className="eyebrow">A note from us</p>
            <h2>WANTAm<br />It’s a feeling MUST GO.</h2>
            <p>
              The best things don’t ask for attention. They just make your
              everyday feel a little more like your own. That’s what we’re
              here for.
            </p>
            <a className="text-link" href="#collections">
              A little about Mwachy Enterprice <Icon name="arrow" size={17} />
            </a>
            <span className="story-signoff">With care, the Mwachy Enterprice team</span>
          </div>
        </section>

        <section className="newsletter">
          <p className="eyebrow">A good thing in your inbox</p>
          <h2>Stay a little longer.</h2>
          <p>First looks, thoughtful notes, and 10% off your first order.</p>
          <form
            className="newsletter-form"
            onSubmit={(event) => {
              event.preventDefault()
              setNotice('You’re on the list. Keep an eye on your inbox.')
              event.currentTarget.reset()
            }}
          >
            <label className="visually-hidden" htmlFor="newsletter-email">Your email address</label>
            <input id="newsletter-email" placeholder="Your email address" required type="email" />
            <button aria-label="Sign up for the newsletter" type="submit">
              <Icon name="arrow" size={19} />
            </button>
          </form>
          <span className="newsletter-note">No noise, just the nice things.</span>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="wordmark" href="#">mwachy enterprice<span>.</span></a>
            <p>Make a little room<br />for the good.</p>
          </div>
          <div className="footer-column">
            <h3>Come on in</h3>
            <a href="#shop">Shop all</a>
            <a href="#collections">New arrivals</a>
            <a href="#collections">Best sellers</a>
          </div>
          <div className="footer-column">
            <h3>Here to help</h3>
            <a href="#story">Shipping & returns</a>
            <a href="#story">Care guide</a>
            <a href="#story">Get in touch</a>
          </div>
          <div className="footer-note">
            <p>Objects with a little more meaning.<br />For wherever you call home.</p>
            <a href="#top">Instagram ↗</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Mwachy Enterprice</span>
          <span>Made for living, wherever you are.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      {notice && (
        <div aria-live="polite" className="notice">
          <span>{notice}</span>
          <button aria-label="Dismiss notification" onClick={() => setNotice('')} type="button">
            <Icon name="close" size={17} />
          </button>
        </div>
      )}

      {cartOpen && (
        <div className="cart-overlay" onClick={() => setCartOpen(false)} role="presentation">
          <aside
            aria-labelledby="cart-title"
            aria-modal="true"
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
          >
            <div className="cart-header">
              <div>
                <p className="eyebrow">A little goodness</p>
                <h2 id="cart-title">Your bag <span>({cartCount})</span></h2>
              </div>
              <button
                aria-label="Close bag"
                className="icon-button"
                onClick={() => setCartOpen(false)}
                type="button"
              >
                <Icon name="close" />
              </button>
            </div>
            {cartItems.length > 0 ? (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img alt={item.name} src={item.image} />
                      <div className="cart-item-details">
                        <p className="product-category">{item.category}</p>
                        <h3>{item.name}</h3>
                        <div className="quantity-control">
                          <button
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => changeQuantity(item.id, -1)}
                            type="button"
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => changeQuantity(item.id, 1)}
                            type="button"
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                      </div>
                      <div className="cart-item-end">
                        <span>${item.price * item.quantity}</span>
                        <button
                          aria-label={`Remove ${item.name} from bag`}
                          className="remove-item"
                          onClick={() =>
                            setCart((currentCart) =>
                              currentCart.filter((cartItem) => cartItem.id !== item.id),
                            )
                          }
                          type="button"
                        >
                          <Icon name="trash" size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="shipping-note">
                    {subtotal >= 100
                      ? 'Lovely — your order ships on us.'
                      : `You’re $${100 - subtotal} away from complimentary shipping.`}
                  </div>
                  <div className="subtotal-row"><span>Subtotal</span><strong>${subtotal}</strong></div>
                  <p className="tax-note">Taxes and shipping are calculated at checkout.</p>
                  <button className="button checkout-button" onClick={handleCheckout} type="button">
                    Continue to checkout <Icon name="arrow" size={17} />
                  </button>
                  <button className="continue-shopping" onClick={() => setCartOpen(false)} type="button">
                    Keep looking around
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span className="empty-cart-icon"><Icon name="bag" size={30} /></span>
                <h3>Your bag is taking a breather.</h3>
                <p>Find something lovely to bring home.</p>
                <button
                  className="button"
                  onClick={() => {
                    setCartOpen(false)
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  type="button"
                >
                  Explore the shop <Icon name="arrow" size={17} />
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}

export default App
