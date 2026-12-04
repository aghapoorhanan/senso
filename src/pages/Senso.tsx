import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Leaf } from 'lucide-react'
import { Navigation, Footer } from '../layouts/Navigation'
import { Hero } from '../sections/Hero'
import { DigitalMenu, Signatures } from '../sections/Menu'
import { Editorial, gallery } from '../sections/Editorial'
import { Cart } from '../components/Cart'
import { Dialog } from '../components/Dialog'
import { InquiryForm } from '../components/Forms'
import { useCart } from '../store/cart'
import { asset, money } from '../utils/format'
import type { Dish } from '../types/menu'

type Overlay = { kind: 'cart' | 'story' | 'inquiry' } | { kind: 'dish'; dish: Dish } | { kind: 'gallery'; index: number }

export function Senso() {
  const { pathname } = useLocation()
  const quantity = useCart(state => Object.values(state.quantities).reduce((total, count) => total + count, 0))
  const add = useCart(state => state.add)
  const [overlay, setOverlay] = useState<Overlay>()
  const [toast, setToast] = useState<{ message: string; token: number }>()
  const close = () => setOverlay(undefined)
  const details = (dish: Dish) => setOverlay({ kind: 'dish', dish })
  const addDish = (dish: Dish) => {
    const count = useCart.getState().quantities[dish.id] ?? 0
    add(dish.id)
    setToast(previous => ({ message: count >= 25 ? 'Limit reached for ' + dish.name : dish.name + ' added to your order', token: (previous?.token ?? 0) + 1 }))
  }

  useEffect(() => {
    const id = pathname === '/' ? 'home' : pathname.slice(1)
    if (id === 'home') window.scrollTo({ top: 0 })
    else document.getElementById(id)?.scrollIntoView()
  }, [pathname])

  useEffect(() => {
    if (!toast) return
    const timeout = window.setTimeout(() => setToast(undefined), 2600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  return <>
    <a className="skip" href="#content">Skip to content</a>
    <div className="site-wrap" id="home">
      <div className="intro-shell">
        <Navigation quantity={quantity} onCart={() => setOverlay({ kind: 'cart' })}/>
        <main id="content" tabIndex={-1}>
          <div className="opening"><Hero onStory={() => setOverlay({ kind: 'story' })}/></div>
          <div className="main-content"><Signatures onDetails={details} onAdd={addDish}/><DigitalMenu onDetails={details} onAdd={addDish}/><Editorial onInquiry={() => setOverlay({ kind: 'inquiry' })} onGallery={index => setOverlay({ kind: 'gallery', index })}/></div>
        </main>
        <Footer/>
      </div>
    </div>
    <div className="toast-region" role="status" aria-live="polite">{toast && <span key={toast.token}>{toast.message}</span>}</div>
    {overlay?.kind === 'cart' && <Cart onClose={close}/>}
    {overlay?.kind === 'story' && <Dialog title="The Senso story" onClose={close}>
      <video className="story-film" controls playsInline muted poster={asset('videos/hero-poster.webp')} aria-label="A silent film of rosemary filet and rising steam"><source src={asset('videos/hero.webm')} type="video/webm"/><source src={asset('videos/hero.mp4')} type="video/mp4"/></video>
      <p className="muted">A moment at the pass. A rosemary filet rests in shallot jus as steam rises from the plate.</p><a className="text-button underlined" href="#about" onClick={close}>Read our story</a>
    </Dialog>}
    {overlay?.kind === 'inquiry' && <Dialog title="Private dining inquiry" onClose={close}><InquiryForm/></Dialog>}
    {overlay?.kind === 'dish' && <Dialog title={overlay.dish.name} onClose={close}>
      {overlay.dish.photo && <img className="detail-photo" src={asset(overlay.dish.photo)} alt={overlay.dish.alt}/>}
      <p className="muted">{overlay.dish.description}</p>
      <dl className="detail-list"><div><dt>Ingredients</dt><dd>{overlay.dish.ingredients}</dd></div><div><dt>Allergens</dt><dd>{overlay.dish.allergens}</dd></div></dl>
      {overlay.dish.vegetarian && <p className="vegetarian"><Leaf size={17}/> Vegetarian</p>}
      <button className="button gold" type="button" onClick={() => {addDish(overlay.dish); close()}}>Add to order · {money(overlay.dish.price)}</button>
    </Dialog>}
    {overlay?.kind === 'gallery' && <Dialog title="The Senso gallery" className="lightbox" onClose={close}>
      <figure><img src={asset('images/' + gallery[overlay.index].path + '.webp')} alt={gallery[overlay.index].alt}/><figcaption>{gallery[overlay.index].alt}</figcaption></figure>
      <div className="lightbox-controls">
        <button type="button" className="icon-button" aria-label="Previous photo" onClick={() => setOverlay({ kind: 'gallery', index: (overlay.index + gallery.length - 1) % gallery.length })}><ChevronLeft/></button>
        <span aria-live="polite">{overlay.index + 1} / {gallery.length}</span>
        <button type="button" className="icon-button" aria-label="Next photo" onClick={() => setOverlay({ kind: 'gallery', index: (overlay.index + 1) % gallery.length })}><ChevronRight/></button>
      </div>
    </Dialog>}
  </>
}
