import { ArrowRight, Maximize2 } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { ReservationForm } from '../components/Forms'
import { asset } from '../utils/format'

export const gallery = [
  { path: 'restaurant/interior', alt: 'The softly lit Senso dining room with olive seating and warm walnut' },
  { path: 'restaurant/private', alt: 'A candlelit private dining table dressed in white linen' },
  { path: 'dishes/ravioli', alt: 'Hand-folded lobster ravioli in shellfish butter' },
  { path: 'restaurant/kitchen', alt: 'A chef shaving black truffle over fresh pasta' },
  { path: 'restaurant/ambience', alt: 'Glassware, ceramic plates, and cutlery set for dinner' },
  { path: 'restaurant/chef', alt: 'A chef in an ivory jacket plating dinner at the pass' },
]

export function Photo({ path, alt, sizes = '(max-width: 700px) 90vw, 45vw' }: { path: string; alt: string; sizes?: string }) {
  const full = asset('images/' + path + '.webp')
  return <img src={full} srcSet={path.endsWith('ambience') ? undefined : asset('images/' + path + '-400.webp') + ' 400w, ' + full + (path.includes('dishes/') || path.endsWith('interior') ? ' 508w' : path.endsWith('private') ? ' 627w' : ' 626w')} sizes={sizes} alt={alt} loading="lazy" decoding="async" width="650" height="570"/>
}

export function Editorial({ onInquiry, onGallery }: { onInquiry: () => void; onGallery: (index: number) => void }) {
  return <>
    <section className="section editorial" id="about" aria-labelledby="about-title">
      <Reveal className="image-frame about-photo"><Photo path="restaurant/chef" alt="A Senso chef placing the final garnish at the kitchen pass"/></Reveal>
      <Reveal className="section-heading"><p className="eyebrow">Our philosophy</p><h2 id="about-title">Where Passion Meets <em>the Art of Dining.</em></h2><p>We start with what the season brings. Tomatoes at their sweetest, porcini just in from the woods, and the patient work of turning flour and eggs into pasta by hand.</p><p>At SENSO, dinner takes its time. From the first plate shared between friends to the last espresso, we want the table to feel like yours for the evening.</p><a className="text-button underlined" href="#reservations">Find your table <ArrowRight size={16}/></a></Reveal>
    </section>
    <section className="section reservation-section" id="reservations" aria-labelledby="reservation-title">
      <Reveal className="section-heading"><p className="eyebrow">An evening at Senso</p><h2 id="reservation-title">A table <em>for you.</em></h2><p>Choose an evening and tell us who’s coming. This is a demo reservation form with sample times.</p><p className="reservation-hours">Tuesday–Sunday · 17:30–23:00</p></Reveal>
      <Reveal className="reservation-form"><ReservationForm/></Reveal>
    </section>
    <section className="section editorial private-section" id="private-dining" aria-labelledby="private-title">
      <Reveal className="section-heading"><p className="eyebrow">Private dining</p><h2 id="private-title">Make the evening <em>your own.</em></h2><p>A room of your own for a milestone birthday, an intimate celebration, or a business dinner. Gather up to 24 guests around a seasonal menu prepared for the occasion.</p><button className="button outline" type="button" onClick={onInquiry}>Inquire about private dining</button></Reveal>
      <Reveal className="image-frame private-photo"><Photo path="restaurant/private" alt="A long private dining table lit with candles"/></Reveal>
    </section>
    <section className="section gallery-section" id="gallery" aria-labelledby="gallery-title">
      <Reveal className="section-heading centered"><p className="eyebrow">Inside Senso</p><h2 id="gallery-title">From the room <em>to the plate.</em></h2></Reveal>
      <div className="gallery-grid">{gallery.map((image, index) => <Reveal className={'gallery-cell gallery-' + index} key={image.path}><button type="button" className="image-frame gallery-img" onClick={() => onGallery(index)} aria-label={'Enlarge photo: ' + image.alt}><Photo {...image}/><span><Maximize2 size={17}/></span></button></Reveal>)}</div>
    </section>
  </>
}
