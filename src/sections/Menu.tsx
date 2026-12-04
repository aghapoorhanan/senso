import { useMemo, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { Leaf, Plus, Search, X } from 'lucide-react'
import { dishes, signatures } from '../data/menu'
import { categories, type Category, type Dish } from '../types/menu'
import { asset, money } from '../utils/format'
import { Reveal } from '../components/Reveal'

type Actions = { onDetails: (dish: Dish) => void; onAdd: (dish: Dish) => void }

export function Signatures({ onDetails, onAdd }: Actions) {
  return <section className="section signatures" aria-labelledby="signature-title">
    <Reveal className="section-heading centered"><p className="eyebrow">From the Senso kitchen</p><h2 id="signature-title">Signature <em>plates</em></h2><p>Six dishes that tell the story of our kitchen, from the first bite to the last spoonful.</p></Reveal>
    <div className="signature-grid">
      {signatures.map((dish) => <Reveal key={dish.id} className={'signature-' + dish.id}>
        <article className="dish-card">
          <button type="button" className="dish-photo image-frame" onClick={() => onDetails(dish)} aria-label={'View details for ' + dish.name}>
            <img src={asset(dish.photo!)} alt={dish.alt} loading="lazy" width="600" height="450"/>
          </button>
          <div className="dish-heading"><h3>{dish.name}</h3><span>{money(dish.price)}</span></div>
          <p>{dish.description}</p>
          <div className="dish-actions"><button type="button" className="text-button" onClick={() => onDetails(dish)}>View details</button><button type="button" className="text-button add-action" onClick={() => onAdd(dish)}><Plus size={15}/> Add to order</button></div>
        </article>
      </Reveal>)}
    </div>
  </section>
}

export function DigitalMenu({ onDetails, onAdd }: Actions) {
  const [category, setCategory] = useState<Category>('All')
  const [query, setQuery] = useState('')
  const reduced = useReducedMotion()
  const results = useMemo(() => {
    const terms = query.toLowerCase().trim().split(/\s+/)
    return dishes.filter(dish => (category === 'All' || dish.category === category) && terms.every(term => [dish.name, dish.description, dish.ingredients, dish.category].join(' ').toLowerCase().includes(term)))
  }, [category, query])
  return <section className="section menu-section" id="menu" aria-labelledby="menu-title">
    <Reveal className="section-heading"><p className="eyebrow">À la carte</p><h2 id="menu-title">The <em>Menu</em></h2><p>Seasonal plates, handmade pasta, and Italian classics worth lingering over.</p></Reveal>
    <div className="menu-tools">
      <div className="filters" role="group" aria-label="Menu categories">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label className="menu-search"><Search size={18}/><span className="sr-only">Search menu</span><input type="search" value={query} placeholder="Search dishes" onChange={event => setQuery(event.target.value)} />{query && <button className="icon-button" aria-label="Clear search" onClick={() => setQuery('')} type="button"><X size={16}/></button>}</label>
    </div>
    <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'item' : 'items'}</p>
    <AnimatePresence mode="wait" initial={false}>
      <m.div key={category} className="menu-grid" initial={reduced ? false : { opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: .18 }}>
        {results.map((dish) => <article className="menu-item" key={dish.id}>
          <div className="dish-heading"><h3><button type="button" onClick={() => onDetails(dish)}>{dish.name}</button>{dish.vegetarian && <span className="veg" role="img" aria-label="Vegetarian"><Leaf size={15}/></span>}</h3><span>{money(dish.price)}</span></div>
          <p>{dish.description}</p>
          <div className="dish-actions"><button className="text-button" type="button" onClick={() => onDetails(dish)}>View details</button><button className="text-button add-action" type="button" onClick={() => onAdd(dish)} aria-label={'Add ' + dish.name + ' to order'}><Plus size={16}/> Add to order</button></div>
        </article>)}
        {!results.length && <div className="empty"><h3>No matching dishes</h3><p>Try a different ingredient or browse the full menu.</p><button className="button outline" type="button" onClick={() => { setCategory('All'); setQuery('') }}>Reset filters</button></div>}
      </m.div>
    </AnimatePresence>
  </section>
}
