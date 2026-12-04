import { useEffect, useState } from 'react'
import { ArrowUp, Menu, ShoppingBag, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'

export const links = [['home','Home'],['about','About'],['menu','Menu'],['reservations','Reservations'],['private-dining','Private Dining'],['contact','Contact']]

export function Navigation({ quantity, onCart }: { quantity: number; onCart: () => void }) {
  const [mobile, setMobile] = useState(false)
  const [scroll, setScroll] = useState(false)
  const location = useLocation()
  const active = location.pathname === '/' ? 'home' : location.pathname.slice(1)
  useEffect(() => {
    const sync = () => setScroll(window.scrollY > 66)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])
  return <header className={'site-header' + (scroll ? ' scrolled' : '')} onKeyDown={(event) => {
    if (event.key === 'Escape' && mobile) {
      setMobile(false)
      document.getElementById('mobile-toggle')?.focus()
    }
  }}>
    <a className="wordmark" href="#home" aria-label="Senso home">SENSO</a>
    <nav id="primary-navigation" aria-label="Primary navigation" className={mobile ? 'open' : ''}>
      {links.map(([id, name]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={() => setMobile(false)}>{name}</a>)}
      <a className="button gold mobile-reserve" href="#reservations" onClick={() => setMobile(false)}>Reserve a Table</a>
    </nav>
    <div className="nav-actions">
      <a className="button gold nav-reserve" href="#reservations">Reserve a Table</a>
      <button className="icon-button bag" type="button" aria-label={`Open order bag, ${quantity} ${quantity === 1 ? 'item' : 'items'}`} onClick={() => { setMobile(false); onCart() }}><ShoppingBag size={21} strokeWidth={1.4}/><span aria-hidden="true">{quantity}</span></button>
      <button id="mobile-toggle" className="icon-button mobile-toggle" aria-label={mobile ? 'Close navigation' : 'Open navigation'} aria-controls="primary-navigation" aria-expanded={mobile} type="button" onClick={() => setMobile(!mobile)}>{mobile ? <X size={25}/> : <Menu size={25}/>}</button>
    </div>
  </header>
}

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)
  return <footer id="contact" className="footer">
    <div className="footer-main">
      <div><a className="wordmark" href="#home">SENSO</a><p>Modern Italian dining.<br/>A fictional restaurant in Milan.</p></div>
      <div><h2>Explore</h2><ul>{[...links.filter(([id]) => !['home', 'contact'].includes(id)), ['gallery', 'Gallery']].map(([id, name]) => <li key={id}><a href={'#' + id}>{name}</a></li>)}</ul></div>
      <div><h2>Visit <span className="footer-demo">(demo)</span></h2><address>Brera, 20121 Milano, Italia<br/><a href="mailto:hello@senso.example">hello@senso.example</a></address><p>Tue–Sun · 17:30–23:00<br/>Closed Monday</p></div>
      <div><h2>Notes from Senso</h2><p>Seasonal menus and news from the kitchen.</p>
        {subscribed ? <p className="newsletter-status" role="status">Demo signup complete.</p> : <form className="newsletter" onSubmit={(event) => { event.preventDefault(); setSubscribed(true) }}><label className="sr-only" htmlFor="newsletter-email">Email for demo newsletter</label><input id="newsletter-email" name="email" type="email" required placeholder="Email address"/><button className="button gold" type="submit">Join demo</button></form>}
        <div className="social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest</a></div>
      </div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} SENSO · Fictional restaurant portfolio demo</p><a href="#home"><ArrowUp size={15}/> Back to top</a></div>
  </footer>
}
