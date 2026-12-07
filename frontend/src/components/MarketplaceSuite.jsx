import { useMemo, useState } from 'react'
import './MarketplaceSuite.css'

const trendingSeed = [
  { id: 'tr-01', name: 'Artisan sourdough loaf', shop: 'The Daily Loaf', category: 'Bakery', price: 180, oldPrice: 220, icon: '🍞', tag: "TODAY'S TRENDING", rank: 1, views: '2.4k', reason: 'Loved for its slow-fermented flavour and fresh daily batches.' },
  { id: 'tr-02', name: 'Mini indoor plant', shop: 'Earth & Essence', category: 'Plants', price: 249, oldPrice: 320, icon: '🪴', tag: "TEAM'S TOP PICK", rank: 2, views: '1.9k', reason: 'A thoughtful little green addition to desks and homes.' },
  { id: 'tr-03', name: 'Handcrafted gift box', shop: 'The Gift Nook', category: 'Gifts', price: 399, oldPrice: 499, icon: '🎁', tag: 'RISING STAR', rank: 3, views: '1.6k', reason: 'Locally assembled gifts with a personal touch.' },
  { id: 'tr-04', name: 'Handwoven tote bag', shop: 'Indie Threads', category: 'Fashion', price: 349, oldPrice: 449, icon: '👜', tag: 'COMMUNITY FAVOURITE', rank: 4, views: '1.2k', reason: 'A practical everyday essential made by a local maker.' },
  { id: 'tr-05', name: 'Organic vegetable basket', shop: 'Bengaluru Basket', category: 'Groceries', price: 150, oldPrice: 190, icon: '🥕', tag: 'BEST VALUE', rank: 5, views: '980', reason: 'Seasonal produce sourced for neighbourhood kitchens.' },
  { id: 'tr-06', name: 'Handmade ceramic vase', shop: 'Willow Home Studio', category: 'Home & Living', price: 449, oldPrice: 599, icon: '🏺', tag: 'NEW & NOTICED', rank: 6, views: '760', reason: 'A small-batch decor piece with a handcrafted finish.' },
]

const resaleSeed = [
  { id: 'sl-01', name: 'Bluetooth headphones', shop: 'Loop Electronics', price: 1199, original: 2499, condition: 'Like New', icon: '🎧', note: 'Customer return · Tested audio and charging' },
  { id: 'sl-02', name: 'Study desk lamp', shop: 'Namma Home Store', price: 499, original: 899, condition: 'Excellent', icon: '💡', note: 'Open-box item · All functions checked' },
  { id: 'sl-03', name: 'Everyday backpack', shop: 'Thread & Needle', price: 599, original: 1199, condition: 'Good', icon: '🎒', note: 'Pre-owned · Cleaned and quality checked' },
]

const initialReviews = [
  { id: 1, name: 'Handmade ceramic mug', seller: 'Clay Corner Studio', category: 'Home & Living', price: 299, status: 'Pending review', trending: false },
  { id: 2, name: 'Cold brew coffee kit', seller: 'Brew District', category: 'Food & Drink', price: 549, status: 'Pending review', trending: false },
  { id: 3, name: 'Indoor money plant', seller: 'Earth & Essence', category: 'Plants', price: 199, status: 'Approved', trending: true },
]

const money = (value) => `₹${Number(value).toLocaleString('en-IN')}`

export default function MarketplaceSuite({ onAddToCart, onOpenSeller }) {
  const [trending, setTrending] = useState(trendingSeed)
  const [activeTrendTab, setActiveTrendTab] = useState('All picks')
  const [wishlist, setWishlist] = useState([])
  const [compare, setCompare] = useState([])
  const [resaleFilter, setResaleFilter] = useState('All conditions')
  const [reviews, setReviews] = useState(initialReviews)
  const [returnQueue, setReturnQueue] = useState([{ id: 1, name: 'Wireless headphones', condition: 'Like New', status: 'Awaiting inspection' }, { id: 2, name: 'Desk lamp', condition: 'Excellent', status: 'Approved' }])
  const [accounts, setAccounts] = useState([{ id: 1, name: 'The Daily Loaf', type: 'Seller', status: 'Active' }, { id: 2, name: 'Earth & Essence', type: 'Seller', status: 'Active' }, { id: 3, name: 'Demo customer 014', type: 'Customer', status: 'Active' }])
  const [sellerProducts, setSellerProducts] = useState([
    { id: 11, name: 'Handmade tote bag', price: 349, views: 1240, status: 'Trending' },
    { id: 12, name: 'Cotton cushion cover', price: 299, views: 840, status: 'Under review' },
  ])
  const [uploadName, setUploadName] = useState('')
  const [uploadPrice, setUploadPrice] = useState('')
  const [uploadCategory, setUploadCategory] = useState('Fashion')
  const [uploadStock, setUploadStock] = useState('10')
  const [uploadDescription, setUploadDescription] = useState('')
  const [uploadImage, setUploadImage] = useState('')
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMode, setChatMode] = useState('customer')
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([{ from: 'bot', text: 'Hey there! I can help you discover local finds or grow your business. What are you looking for?' }])
  const [teamPhotos, setTeamPhotos] = useState({})
  const [notice, setNotice] = useState('')

  const visibleTrending = useMemo(() => {
    if (activeTrendTab === 'All picks') return trending
    if (activeTrendTab === 'Top picks') return trending.filter((item) => item.tag.includes('TEAM') || item.rank <= 3)
    if (activeTrendTab === 'Best value') return trending.filter((item) => item.tag === 'BEST VALUE' || item.oldPrice - item.price >= 100)
    return trending.filter((item) => item.tag.includes('TODAY') || item.tag.includes('RISING'))
  }, [activeTrendTab, trending])

  const filteredResale = resaleSeed.filter((item) => resaleFilter === 'All conditions' || item.condition === resaleFilter)

  const addToWishlist = (id) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const addToCompare = (id) => setCompare((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length >= 3 ? current : [...current, id])

  const sendMessage = (event) => {
    event.preventDefault()
    const value = chatInput.trim()
    if (!value) return
    const lower = value.toLowerCase()
    let reply
    if (chatMode === 'seller') {
      if (lower.includes('price')) reply = 'Try comparing similar local listings, then test a clear introductory price. Highlight what makes your product different instead of competing only on price.'
      else if (lower.includes('photo') || lower.includes('image')) reply = 'Use bright natural light, a clean background and 3–5 angles. Show scale and close-up details so shoppers know exactly what they are getting.'
      else if (lower.includes('description')) reply = 'Start with the customer benefit, add materials or ingredients, mention dimensions and finish with care or delivery details.'
      else reply = 'A good next step is to improve your product photos, write a benefit-led description and ask happy customers for honest reviews.'
    } else {
      if (lower.includes('budget') || lower.includes('under')) reply = 'Tell me your budget and category, and I can help narrow down the demo picks. You can also sort by Best Value in the Trending section.'
      else if (lower.includes('compare')) reply = 'Use the compare heart on product cards to shortlist up to three products. The comparison tray will appear at the bottom of the page.'
      else if (lower.includes('trend')) reply = 'Start with Today’s Trending and Team’s Top Picks. Those are manually curated demo selections, not an automatic popularity ranking.'
      else reply = 'Explore the Trending picks for team-reviewed products, or visit Second Life for inspected returned and pre-owned finds.'
    }
    setMessages((current) => [...current, { from: 'user', text: value }, { from: 'bot', text: reply }])
    setChatInput('')
  }

  const addSellerProduct = (event) => {
    event.preventDefault()
    if (!uploadName.trim() || !uploadPrice || Number(uploadPrice) <= 0) return
    setSellerProducts((current) => [...current, { id: Date.now(), name: uploadName.trim(), price: Number(uploadPrice), category: uploadCategory, stock: Number(uploadStock), description: uploadDescription, image: uploadImage, views: 0, status: 'Under review' }])
    setUploadName('')
    setUploadPrice('')
    setUploadStock('10')
    setUploadDescription('')
    setUploadImage('')
    setNotice('Your demo product has been submitted for team review.')
  }

  const reviewProduct = (id, status) => setReviews((current) => current.map((item) => item.id === id ? { ...item, status } : item))
  const toggleTrending = (id) => setReviews((current) => current.map((item) => item.id === id ? { ...item, trending: !item.trending } : item))

  return (
    <div className="marketplace-suite">
      <section className="trend-section suite-section" id="trending">
        <div className="suite-heading trend-heading">
          <div>
            <p className="suite-eyebrow"><span className="live-dot" /> CURATED BY THE LOCAL LANE TEAM</p>
            <h2>What's <em>trending</em> right now?</h2>
            <p className="suite-subtitle">Not just what is selling. Discover the local finds our team thinks deserve the spotlight.</p>
          </div>
          <div className="curation-stamp"><span>✳</span><strong>HUMAN<br />CURATED</strong><small>Reviewed by our team</small></div>
        </div>
        <div className="trend-tabs" role="tablist" aria-label="Trending product filters">
          {['All picks', 'Today', 'Top picks', 'Best value'].map((tab) => <button key={tab} className={activeTrendTab === tab ? 'active' : ''} onClick={() => setActiveTrendTab(tab)}>{tab}</button>)}
        </div>
        <div className="trend-grid">
          {visibleTrending.map((item) => (
            <article className="trend-card" key={item.id}>
              <div className={`trend-art trend-art-${item.rank % 3}`}>
                <span className="trend-rank">#{item.rank}</span>
                <button className={`wish-button ${wishlist.includes(item.id) ? 'is-wished' : ''}`} aria-label="Toggle wishlist" onClick={() => addToWishlist(item.id)}>{wishlist.includes(item.id) ? '♥' : '♡'}</button>
                <span className="trend-emoji">{item.icon}</span>
                <span className="trend-tag">{item.tag}</span>
              </div>
              <div className="trend-card-body">
                <div className="trend-meta"><span>{item.category}</span><span>↗ {item.views} views</span></div>
                <h3>{item.name}</h3>
                <p className="trend-shop">{item.shop}</p>
                <p className="trend-reason">{item.reason}</p>
                <div className="trend-card-bottom"><div><strong>{money(item.price)}</strong><del>{money(item.oldPrice)}</del></div><button onClick={() => onAddToCart?.({ name: item.name, shop: item.shop, price: money(item.price), unit: 'per item', icon: item.icon })}>Add to cart <span>+</span></button></div>
                <button className={`compare-link ${compare.includes(item.id) ? 'selected' : ''}`} onClick={() => addToCompare(item.id)}>{compare.includes(item.id) ? '✓ Added to compare' : '+ Add to compare'}</button>
              </div>
            </article>
          ))}
        </div>
        <div className="curation-flow">
          <div className="curation-flow-intro"><span className="flow-icon">✳</span><div><strong>How a product becomes a trend</strong><p>Every featured product earns its place through a simple team review process.</p></div></div>
          {['Seller submits a product', 'Team reviews quality & value', 'Shortlist and rank', 'Featured on Trending'].map((step, index) => <div className="flow-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong>{index < 3 && <i>→</i>}</div>)}
        </div>
      </section>

      <section className="secondlife-section suite-section" id="second-life">
        <div className="suite-heading">
          <div><p className="suite-eyebrow">A SECOND CHANCE, A SMARTER CHOICE</p><h2>Good finds deserve a <em>second life.</em></h2><p className="suite-subtitle">Quality-checked returns and eligible pre-owned products, thoughtfully priced and ready for a new home.</p></div>
          <div className="secondlife-mark">↻<small>REUSE · RELOVE · REHOME</small></div>
        </div>
        <div className="resale-toolbar"><span>INSPECTION-APPROVED FINDS</span><select value={resaleFilter} onChange={(event) => setResaleFilter(event.target.value)} aria-label="Filter by product condition"><option>All conditions</option><option>Like New</option><option>Excellent</option><option>Good</option></select></div>
        <div className="resale-grid">
          {filteredResale.map((item) => <article className="resale-card" key={item.id}><div className="resale-art"><span className="inspection-badge">✓ INSPECTED</span><span>{item.icon}</span></div><div className="resale-body"><span className="condition-pill">{item.condition} condition</span><h3>{item.name}</h3><p>{item.shop}</p><div className="resale-prices"><strong>{money(item.price)}</strong><del>{money(item.original)}</del><span>{Math.round((1 - item.price / item.original) * 100)}% off</span></div><small>{item.note}</small><button onClick={() => onAddToCart?.({ name: item.name, shop: item.shop, price: money(item.price), unit: 'per item', icon: item.icon })}>Add to cart ↗</button></div></article>)}
          {filteredResale.length === 0 && <p className="empty-resale">No items in this condition yet. Try another filter.</p>}
        </div>
        <div className="inspection-steps"><div><span>01</span><strong>Return received</strong><small>Item is logged and separated for review.</small></div><div><span>02</span><strong>Quality inspection</strong><small>Condition and functionality are checked.</small></div><div><span>03</span><strong>Graded & approved</strong><small>Clear condition notes and photos are added.</small></div><div><span>04</span><strong>Listed again</strong><small>New owner gets a better-value find.</small></div></div>
      </section>

      <section className="seller-suite-section suite-section" id="seller-hub">
        <div className="suite-heading"><div><p className="suite-eyebrow">YOUR BUSINESS, WITH MORE POSSIBILITIES</p><h2>Make your next customer <em>closer.</em></h2><p className="suite-subtitle">A sample seller workspace to manage listings, watch product interest and submit products for the team's consideration.</p></div><button className="suite-primary" onClick={onOpenSeller}>Register your business ↗</button></div>
        <div className="seller-dashboard">
          <div className="seller-dash-top"><div><span className="dash-kicker">SELLER WORKSPACE / DEMO ACCOUNT</span><h3>Good afternoon, local maker 👋</h3><p>Here’s how your storefront is doing.</p></div><span className="demo-status">● DEMO DATA</span></div>
          <div className="seller-stats"><div><small>Product views</small><strong>12,840</strong><span>↑ 18.4% this month</span></div><div><small>Active listings</small><strong>{sellerProducts.length + 12}</strong><span>Across your storefront</span></div><div><small>Trending products</small><strong>{sellerProducts.filter((item) => item.status === 'Trending').length + 2}</strong><span>Team-featured</span></div><div><small>Demo sales</small><strong>₹24,650</strong><span>Illustrative analytics</span></div></div>
          <div className="seller-work-grid"><div className="seller-list-panel"><div className="panel-title"><h4>Your product listings</h4><span>{sellerProducts.length} recent</span></div>{sellerProducts.map((item) => <div className="seller-product-row" key={item.id}><span className="seller-product-icon">{item.image ? <img src={item.image} alt="" /> : item.name.toLowerCase().includes('cushion') ? '🛋️' : '👜'}</span><div><strong>{item.name}</strong><small>{item.category || 'Fashion'} · {money(item.price)} · {item.views.toLocaleString('en-IN')} views · {item.stock ?? '—'} in stock</small></div><span className={`listing-status ${item.status === 'Trending' ? 'status-trending' : ''}`}>{item.status}</span></div>)}</div>
            <form className="seller-upload-panel" onSubmit={addSellerProduct}><div className="panel-title"><h4>Quick product upload</h4><span>DEMO</span></div><label>Product name<input value={uploadName} onChange={(event) => setUploadName(event.target.value)} placeholder="e.g. Hand-painted planter" required /></label><div className="upload-fields"><label>Price (₹)<input type="number" min="1" value={uploadPrice} onChange={(event) => setUploadPrice(event.target.value)} placeholder="499" required /></label><label>Category<select value={uploadCategory} onChange={(event) => setUploadCategory(event.target.value)}><option>Fashion</option><option>Home & Living</option><option>Food & Drink</option><option>Plants</option><option>Gifts</option></select></label><label>Stock quantity<input type="number" min="0" value={uploadStock} onChange={(event) => setUploadStock(event.target.value)} /></label><label>Product photo<input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setUploadImage(URL.createObjectURL(file)) }} /></label></div><label>Short description<textarea rows="2" value={uploadDescription} onChange={(event) => setUploadDescription(event.target.value)} placeholder="What makes this product special?" /></label><button className="suite-primary" type="submit">Submit for review ↗</button>{notice && <p className="seller-notice">{notice}</p>}</form></div>
        </div>
      </section>

      <section className="admin-suite-section suite-section" id="team-admin">
        <div className="suite-heading"><div><p className="suite-eyebrow">THE PEOPLE BEHIND THE PICKS</p><h2>Review. Select. <em>Spotlight.</em></h2><p className="suite-subtitle">A sample admin workspace showing how the LocalLane team moderates listings and manages the Trending page.</p></div><span className="admin-label">ADMIN / TEAM VIEW</span></div>
        <div className="admin-dashboard"><div className="admin-overview"><div><small>SUBMISSIONS</small><strong>{reviews.length + 18}</strong><span>Demo queue</span></div><div><small>APPROVED</small><strong>{reviews.filter((item) => item.status === 'Approved').length + 42}</strong><span>Ready to list</span></div><div><small>TRENDING PICKS</small><strong>{reviews.filter((item) => item.trending).length + trending.length}</strong><span>Team selected</span></div><div><small>SELLERS</small><strong>86</strong><span>Demo accounts</span></div></div>
          <div className="review-table-wrap"><div className="panel-title"><h4>Product review queue</h4><span>Take a demo action</span></div><table className="review-table"><thead><tr><th>Product / Seller</th><th>Price</th><th>Status</th><th>Trending</th><th>Review action</th></tr></thead><tbody>{reviews.map((item) => <tr key={item.id}><td><strong>{item.name}</strong><small>{item.seller} · {item.category}</small></td><td>{money(item.price)}</td><td><span className={`review-status ${item.status === 'Approved' ? 'approved' : item.status === 'Rejected' ? 'rejected' : ''}`}>{item.status}</span></td><td><button className={`trend-toggle ${item.trending ? 'on' : ''}`} onClick={() => toggleTrending(item.id)} disabled={item.status !== 'Approved'}>{item.trending ? '★ Featured' : '☆ Feature'}</button></td><td><div className="review-actions"><button onClick={() => reviewProduct(item.id, 'Approved')} disabled={item.status === 'Approved'}>Approve</button><button onClick={() => reviewProduct(item.id, 'Rejected')} disabled={item.status === 'Rejected'}>Reject</button></div></td></tr>)}</tbody></table></div>
          <div className="admin-extra-grid">
            <div className="admin-extra-panel">
              <div className="panel-title"><h4>Second Life inspection queue</h4><span>RETURNED / PRE-OWNED</span></div>
              {returnQueue.map((item) => <div className="admin-return-row" key={item.id}><div><strong>{item.name}</strong><small>{item.condition} condition</small></div><span className={item.status === 'Approved' ? 'return-approved' : 'return-pending'}>{item.status}</span><button disabled={item.status === 'Approved'} onClick={() => setReturnQueue((current) => current.map((entry) => entry.id === item.id ? { ...entry, status: 'Approved' } : entry))}>Approve</button></div>)}
            </div>
            <div className="admin-extra-panel">
              <div className="panel-title"><h4>Seller & customer accounts</h4><span>DEMO DIRECTORY</span></div>
              {accounts.map((account) => <div className="admin-account-row" key={account.id}><div><strong>{account.name}</strong><small>{account.type}</small></div><span>{account.status}</span><button onClick={() => setAccounts((current) => current.map((entry) => entry.id === account.id ? { ...entry, status: entry.status === 'Active' ? 'Paused' : 'Active' } : entry))}>{account.status === 'Active' ? 'Pause' : 'Activate'}</button></div>)}
            </div>
          </div>
          <div className="admin-footnote">Demo workflow only: approval, inspection, account and trending changes are held in local component state and are not sent to a server.</div>
        </div>
      </section>

      <section className="about-suite-section suite-section" id="about-us">
        <div className="about-copy"><p className="suite-eyebrow">A LOCAL IDEA WITH A BIGGER PURPOSE</p><h2>Every neighbourhood has a story. <em>We help it get discovered.</em></h2><p>LocalLane brings local businesses, independent sellers and curious customers into one digital marketplace. We believe great products shouldn't stay hidden just because a business is small.</p><div className="about-pillars"><div><span>01</span><strong>Our mission</strong><small>Help local businesses reach more people and make discovery easier for customers.</small></div><div><span>02</span><strong>Our vision</strong><small>A connected local economy where good products, fair value and community come first.</small></div></div></div>
        <div className="team-panel"><div className="team-panel-heading"><div><p className="suite-eyebrow">MEET THE TEAM</p><h3>Built by curious minds.</h3></div><span>OUR PEOPLE</span></div><div className="team-grid">{['Project Lead', 'Product & Design', 'Technology', 'Research & Growth'].map((role, index) => <label className="team-member" key={role}><div className="team-photo">{teamPhotos[index] ? <img src={teamPhotos[index]} alt={`${role} team member`} /> : <span>{['AL', 'PD', 'TE', 'RG'][index]}</span>}</div><strong>{role}</strong><small>LocalLane team</small><span className="team-upload-label">{teamPhotos[index] ? 'Change photo' : 'Add real photo'}</span><input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (file) setTeamPhotos((current) => ({ ...current, [index]: URL.createObjectURL(file) })) }} /></label>)}</div><p className="team-photo-note">Replace these placeholders with your team's actual photographs. Photos stay in this browser session in this static demo.</p></div>
      </section>

      <section className="contact-suite-section suite-section" id="contact-faq"><div><p className="suite-eyebrow">LET'S BUILD LOCAL TOGETHER</p><h2>Questions? <em>We're listening.</em></h2><p className="suite-subtitle">This is a frontend demonstration. Use the sample contact and FAQ interactions to explore the experience.</p><a className="suite-primary contact-link" href="mailto:hello@locallane.demo">Contact the LocalLane team ↗</a></div><div className="faq-list"><details><summary>How are trending products selected?</summary><p>Products are reviewed by the internal team for quality, value, presentation and customer interest. The team then shortlists and ranks selected products.</p></details><details><summary>What is Second Life?</summary><p>A dedicated space for eligible returned and pre-owned products that have been inspected and graded before being listed again.</p></details><details><summary>Can any local business join?</summary><p>Local businesses can submit a demo registration. In a real platform, the team would review business details before approval.</p></details><details><summary>Can I buy products here?</summary><p>This version demonstrates browsing and cart interactions only. It does not process real orders or payments.</p></details></div></section>

      {compare.length > 0 && <div className="compare-tray"><div><strong>Compare shortlist</strong><span>{compare.length} of 3 selected</span></div>{trending.filter((item) => compare.includes(item.id)).map((item) => <span className="compare-chip" key={item.id}>{item.icon} {item.name}</span>)}<button onClick={() => setCompare([])}>Clear</button></div>}
      <div className="chat-widget"><button className={`chat-launcher ${chatOpen ? 'chat-launcher-open' : ''}`} onClick={() => setChatOpen((value) => !value)} aria-label="Open LocalLane assistant">{chatOpen ? '×' : '✦'}{!chatOpen && <span>Ask LocalLane</span>}</button>{chatOpen && <div className="chat-panel"><div className="chat-header"><div><span className="chat-avatar">✦</span><div><strong>LocalLane Assistant</strong><small>Here to help · Demo AI</small></div></div><button onClick={() => setChatOpen(false)} aria-label="Close chat">×</button></div><div className="chat-modes"><button className={chatMode === 'customer' ? 'active' : ''} onClick={() => setChatMode('customer')}>Customer help</button><button className={chatMode === 'seller' ? 'active' : ''} onClick={() => setChatMode('seller')}>Seller help</button></div><div className="chat-messages">{messages.map((message, index) => <div key={`${index}-${message.from}`} className={`chat-message ${message.from}`}>{message.text}</div>)}</div><form className="chat-form" onSubmit={sendMessage}><input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder={chatMode === 'seller' ? 'Ask about pricing, growth...' : 'Find something for me...'} /><button type="submit">↑</button></form></div>}</div>
    </div>
  )
}
