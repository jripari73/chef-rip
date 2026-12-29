import { useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, ChefHat, Leaf, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { dishes, featuredImage, services, type Category, type Dish } from '@/data/portfolio'
import './App.css'

const filters = ['All', 'Antipasti', 'Pasta', 'Secondi', 'American'] as const
type Filter = 'All' | Category

function DishPhoto({ dish }: { dish: Dish }) {
  return dish.image ? (
    <img src={dish.image} alt={dish.title} className="dish-image" />
  ) : (
    <div className={`photo-placeholder photo-${dish.id}`} aria-label="Sample photo placeholder">
      <span className="placeholder-circle"><ChefHat size={28} strokeWidth={1} aria-hidden="true" /></span>
      <span>YOUR PHOTO HERE</span>
    </div>
  )
}

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="dish-card group" type="button" aria-label={`View ${dish.title}`}>
          <div className="dish-photo">
            <DishPhoto dish={dish} />
            <span className="photo-open"><ArrowUpRight size={19} aria-hidden="true" /></span>
          </div>
          <div className="dish-meta"><span>{dish.category}</span><span>{String(index + 1).padStart(2, '0')} / {String(dishes.length).padStart(2, '0')}</span></div>
          <div className="dish-heading"><h3>{dish.title}</h3><ArrowUpRight size={18} aria-hidden="true" /></div>
          <p>{dish.description}</p>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <div className="dialog-photo"><DishPhoto dish={dish} /></div>
        <DialogTitle className="font-display text-3xl">{dish.title}</DialogTitle>
        <DialogDescription>{dish.category} · {dish.description}</DialogDescription>
      </DialogContent>
    </Dialog>
  )
}

function ContactForm() {
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; message: string }>({ type: 'idle', message: '' })

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus({ type: 'loading', message: 'Sending your inquiry…' })
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.get('name'), email: data.get('email'), message: data.get('message') }),
      })
      if (!response.ok) {
        const result: unknown = await response.json().catch(() => null)
        const message = result && typeof result === 'object' && 'error' in result && typeof result.error === 'string'
          ? result.error : 'Your inquiry could not be sent. Please try again later.'
        setStatus({ type: 'error', message })
        return
      }
      form.reset()
      setStatus({ type: 'success', message: 'Thank you! Your inquiry has been received.' })
    } catch {
      setStatus({ type: 'error', message: 'Could not connect. Please check your connection and try again.' })
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="field"><Label htmlFor="name">Your name</Label><Input id="name" name="name" autoComplete="name" placeholder="How should I address you?" required maxLength={100} /></div>
      <div className="field"><Label htmlFor="email">Email address</Label><Input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></div>
      <div className="field"><Label htmlFor="message">Tell me a little more</Label><Textarea id="message" name="message" placeholder="Your occasion, ideas, or anything else you'd like to share..." rows={4} required maxLength={5000} /></div>
      <Button type="submit" className="send-button" disabled={status.type === 'loading'}>
        {status.type === 'loading' ? 'Sending...' : 'Send inquiry'} <ArrowUpRight size={17} aria-hidden="true" />
      </Button>
      <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>
    </form>
  )
}

function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const visibleDishes = filter === 'All' ? dishes : dishes.filter(dish => dish.category === filter)

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Chef Rips home"><span className="brand-mark">cr<span>.</span></span><span className="brand-name">CHEF RIPS<small>ITALIAN-INSPIRED COOKING</small></span></a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a><a href="#creations">Creations</a><a href="#services">Services</a>
          </nav>
          <Button asChild variant="outline" className="header-contact"><a href="#contact">Let's connect <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> ITALIAN AT HEART</p>
              <h1>Italian flavors.<br /><em>Made to share.</em><br />Made with heart<span className="period">.</span></h1>
              <p className="hero-description">Italian-inspired cooking and American favorites, made with seasonal ingredients and meant to bring everyone to the table. Benvenuti.</p>
              <div className="hero-actions"><Button asChild className="primary-button"><a href="#creations">Explore the creations <ArrowRight aria-hidden="true" /></a></Button><a className="text-link" href="#about">A little about me <ArrowDown size={16} aria-hidden="true" /></a></div>
              <div className="hero-footnote"><span className="mini-star">✳</span><span>FRESH, SEASONAL<br /><strong>ALWAYS MEANT TO SHARE</strong></span></div>
            </div>
            <div className="hero-art">
              <div className="hero-art-inner">{featuredImage ? <img src={featuredImage} alt="A featured Chef Rips creation" className="hero-featured-image" /> : <div className="hero-plate" aria-label="Placeholder for a featured food photograph"><ChefHat size={42} strokeWidth={0.8} aria-hidden="true" /><span>YOUR FEATURED<br />PHOTO HERE</span></div>}</div>
              <div className="hero-badge"><Sparkles size={16} aria-hidden="true" /><span>UN PO' DI<br /><strong>ITALIA</strong></span></div>
              <span className="hero-art-caption">A TASTE OF ITALY, MADE FOR YOUR TABLE &nbsp; / &nbsp; 01</span>
            </div>
          </div>
          <div className="hero-bottom"><span>GOOD FOOD. BELLA COMPAGNIA.</span><a href="#creations">SCROLL TO EXPLORE <ArrowDown size={14} aria-hidden="true" /></a></div>
        </section>

        <section className="intro-section section-wrap" id="about">
          <div className="section-label"><span>01 / THE STORY</span><Leaf size={17} aria-hidden="true" /></div>
          <div className="intro-content">
            <div><p className="eyebrow">BENVENUTI A TAVOLA</p><h2>A little Italy,<br /><em>around the table.</em></h2></div>
            <div className="intro-text"><p>Chef Rips brings Italian-inspired cooking to the table, along with American favorites like steak, chicken, and pork chops. Expect fresh ingredients and generous hospitality for every gathering.</p><p className="muted">A personal story is coming soon. This is just the beginning.</p><a className="underlined-link" href="#contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a></div>
          </div>
        </section>

        <section className="creations-section" id="creations">
          <div className="section-wrap">
            <div className="section-label"><span>02 / THE PORTFOLIO</span><span>MADE TO BE ENJOYED</span></div>
            <div className="section-heading"><div><p className="eyebrow">DALLA CUCINA</p><h2>A few <em>favorites.</em></h2><p className="section-description">A preview of Italian-inspired dishes and American favorites. The dishes and photos below are examples.</p></div><div className="filters" aria-label="Filter dishes by category">{filters.map(item => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={filter === item ? 'active' : ''}>{item}</button>)}</div></div>
            <p className="sample-note">SAMPLE MENU · Replace these examples with your own dishes and photos.</p>
            <div className="dish-grid">{visibleDishes.map(dish => <DishCard key={dish.id} dish={dish} index={dishes.indexOf(dish)} />)}</div>
          </div>
        </section>

        <section className="services-section section-wrap" id="services">
          <div className="section-label"><span>03 / WORK TOGETHER</span><span>LET'S MAKE IT SPECIAL</span></div>
          <div className="services-layout">
            <div><p className="eyebrow">A TAVOLA, INSIEME</p><h2>Something worth<br /><em>gathering for.</em></h2><p className="section-description">Italian-inspired menus and American favorites for long lunches, lively celebrations, and evenings around the table.</p><a className="underlined-link" href="#contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></a></div>
            <div><p className="sample-note">EXAMPLE SERVICES · Update these to reflect your offerings.</p>{services.map(service => <div className="service-row" key={service.number}><span>{service.number}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><ArrowUpRight size={18} aria-hidden="true" /></div>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap">
            <div className="section-label"><span>04 / SAY HELLO</span><span>YOUR SEAT IS WAITING</span></div>
            <div className="contact-layout"><div><p className="eyebrow">PARLIAMONE</p><h2>Have something<br /><em>in mind?</em></h2><p>Planning a celebration or craving Italian or American favorites? Tell me what you're dreaming up, and let's bring everyone to the table.</p><div className="contact-signoff"><span className="mini-star">✳</span> EVERY GOOD MEAL STARTS WITH A CONVERSATION.</div></div><ContactForm /></div>
          </div>
        </section>
      </main>
      <footer><div className="section-wrap footer-inner"><a className="footer-brand" href="#top">chef rips<span>.</span></a><p>ITALIAN-INSPIRED. MADE TO SHARE.</p><a href="#top">BACK TO TOP ↑</a></div></footer>
    </>
  )
}

export default App
