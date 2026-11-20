import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Box, Check, Cpu, GraduationCap, Layers, Mail, MapPin, Menu, Network, Users, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { contactEmail, copy } from '../content'
import type { Language } from '../content'

export const Route = createFileRoute('/')({ component: Home })

const anchors = ['pillars', 'approach', 'impact', 'programs', 'footer-contact']
const pillarIcons = [Cpu, GraduationCap, Network]
const programIcons = [Layers, GraduationCap, Users]
type Inquiry = { type: 'inquiry'; subject: string; topic: number } | { type: 'scope'; index: number } | { type: 'legal'; index: number }

function Home() {
  const [language, setLanguage] = useState<Language>('en')
  const [filter, setFilter] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dialog, setDialog] = useState<Inquiry | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const top = useRef<HTMLSpanElement>(null)
  const t = copy[language]

  useEffect(() => {
    if (localStorage.getItem('gap-language') === 'fr') setLanguage('fr')
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    if (top.current) observer.observe(top.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function chooseLanguage(next: Language) {
    setLanguage(next)
    localStorage.setItem('gap-language', next)
  }

  function show(event: MouseEvent<HTMLButtonElement>, next: Inquiry) {
    opener.current = event.currentTarget
    setDialog(next)
  }

  function consult(event: MouseEvent<HTMLButtonElement>, subject = t.consult, topic = 0) {
    const mobileTrigger = menuOpen ? document.getElementById('mobile-menu-trigger') : null
    show(event, { type: 'inquiry', subject, topic })
    if (mobileTrigger) opener.current = mobileTrigger
    setMenuOpen(false)
  }

  const navigation = t.nav.map((label, index) => (
    <a key={anchors[index]} href={'#' + anchors[index]} onClick={() => setMenuOpen(false)}>{label}</a>
  ))
  const scope = dialog?.type === 'scope' ? t.pillars[dialog.index] : null

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <span className="top-marker" id="top" ref={top} />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="shell header-row">
          <Brand />
          <nav aria-label={t.menu} className="desktop-nav">{navigation}</nav>
          <div className="header-actions">
            <div className="languages" role="group" aria-label="English / Français">
              <Button type="button" variant="ghost" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</Button>
              <Button type="button" variant="ghost" lang="fr" aria-label="Français" aria-pressed={language === 'fr'} onClick={() => chooseLanguage('fr')}>FR</Button>
            </div>
            <Button type="button" className="header-cta" onClick={(event) => consult(event, t.partner, 3)}>{t.partner}</Button>
            <Button id="mobile-menu-trigger" type="button" variant="ghost" className="mobile-trigger" aria-label={menuOpen ? t.close : t.menu} aria-expanded={menuOpen} aria-controls={menuOpen ? 'mobile-nav' : undefined} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</Button>
          </div>
        </div>
        {menuOpen && <nav className="mobile-nav" id="mobile-nav" aria-label={t.menu}>
          {navigation}
          <Button type="button" onClick={(event) => consult(event, t.partner, 3)}>{t.partner}</Button>
        </nav>}
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <HeroNetwork />
          <div className="hero-inner">
            <p className="hero-label"><span />{t.heroLabel}</p>
            <h1 id="hero-title">{t.hero} <em>{t.heroEmphasis}</em></h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <Button asChild className="hero-primary"><a href="#pillars">{t.explore}<ArrowRight aria-hidden="true" /></a></Button>
              <Button type="button" variant="outline" className="hero-secondary" onClick={(event) => consult(event)}>{t.consult}</Button>
            </div>
            <dl className="hero-signals">{t.heroSignals.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
          </div>
        </section>
        <section className="section pillars" id="pillars">
          <div className="shell">
            <SectionHeading label={t.capabilityLabel} title={t.capabilityTitle} description={t.capabilityIntro} />
            <div className="pillar-grid">
              {t.pillars.map((pillar, index) => {
                const Icon = pillarIcons[index]
                return <article key={index} className="pillar">
                  <div>
                    <div className="pillar-icon"><Icon size={24} aria-hidden="true" /></div>
                    <p className="pillar-label">{pillar.label}</p>
                    <h3>{pillar.title}</h3>
                    <p className="pillar-description">{pillar.description}</p>
                    <ul>{pillar.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                  <Button type="button" variant="outline" className="scope-button" onClick={(event) => show(event, { type: 'scope', index })}>{t.scope}<ArrowRight aria-hidden="true" /></Button>
                </article>
              })}
            </div>
          </div>
        </section>
        <section className="section impact" id="impact">
          <div className="shell">
            <div className="impact-heading"><SectionHeading label={t.impactLabel} title={t.impactTitle} /><p>{t.impactIntro}</p></div>
            <dl className="impact-grid">{t.impactSignals.map(([value, label]) => (
              <div key={value}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </div>
        </section>
        <section className="section approach" id="approach">
          <div className="shell approach-layout">
            <div><SectionHeading label={t.approachLabel} title={t.approachTitle} description={t.approachIntro} /><blockquote>{t.quote}</blockquote></div>
            <ol className="phase-grid">
              {t.phases.map(([title, description], index) => (
                <li key={index}><span>Phase {String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section programs" id="programs">
          <div className="shell">
            <div className="programs-heading">
              <SectionHeading label={t.programsLabel} title={t.programsTitle} />
              <div className="filters" role="group" aria-label={t.programsTitle}>
                {t.filters.map((label, index) => <Button type="button" variant="ghost" key={index} aria-pressed={index === filter} onClick={() => setFilter(index)}>{label}</Button>)}
              </div>
            </div>
            <div className="program-grid">
              {t.programs.map((program, index) => {
                if (filter !== 0 && filter !== index + 1) return null
                const Icon = programIcons[index]
                return <article className="program" data-program={index} key={index}>
                  <div>
                    <div className="program-banner"><span>{program.category}</span><Icon size={112} strokeWidth={1.5} aria-hidden="true" /><h3>{program.title}</h3></div>
                    <div className="program-body"><p>{program.description}</p><div className="program-outcome"><small>{t.reported}</small><strong>{program.outcome}</strong></div></div>
                  </div>
                  <div className="program-action"><Button type="button" variant="link" onClick={(event) => consult(event, t.brief + ': ' + program.title, index)}>{t.brief}<ArrowRight aria-hidden="true" /></Button></div>
                </article>
              })}
            </div>
          </div>
        </section>
        <section className="section partnership">
          <div className="shell">
            <div className="contact-panel">
              <SectionHeading label={t.contactLabel} title={t.contactTitle} description={t.contactIntro} />
              <Button type="button" className="briefing-button" onClick={(event) => consult(event, t.briefing)}>{t.briefing}<ArrowRight aria-hidden="true" /></Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer" id="footer-contact">
        <div className="shell">
          <div className="footer-grid">
            <div><Brand /><p>{t.footer}</p><p>{t.location}</p></div>
            <div><h3>{t.nav[0]}</h3><ul>{t.footerCapabilities.map((label) => <li key={label}><a href="#pillars">{label}</a></li>)}</ul></div>
            <div><h3>{t.organizationLabel}</h3><ul>{t.footerOrganization.map((label, index) => <li key={label}><a href={'#' + anchors[index + 1]}>{label}</a></li>)}</ul>
              <Button type="button" variant="link" className="footer-link" onClick={(event) => consult(event, t.partnerInquiry, 3)}>{t.partnerInquiry}</Button></div>
            <div><h3>{t.desk}</h3><ul className="desk">
              <li><Mail size={15} aria-hidden="true" /><a href={'mailto:' + contactEmail}>{contactEmail}</a></li>
              <li><MapPin size={15} aria-hidden="true" />{t.deskLocation}</li></ul>
              <Button type="button" variant="outline" className="deck-button" onClick={(event) => consult(event, t.deck, 3)}>{t.deck}</Button></div>
          </div>
          <div className="footer-bottom"><p>{t.copyright}</p><div>{t.legal.map((label, index) =>
            <Button key={label} type="button" variant="link" onClick={(event) => show(event, { type: 'legal', index })}>{label}</Button>
          )}</div></div>
        </div>
      </footer>

      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null) }}>
        {dialog && <DialogContent className="gap-modal" overlayClassName="gap-overlay" showCloseButton={false} onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus() }}>
          <DialogClose asChild><Button type="button" variant="ghost" size="icon" className="modal-close" aria-label={t.close}><X /></Button></DialogClose>
          {dialog.type === 'inquiry' && <InquiryForm key={dialog.subject} language={language} subject={dialog.subject} initialTopic={dialog.topic} />}
          {dialog.type === 'scope' && scope && <>
            <div className="modal-header">
              <p className="kicker">{t.pillar} {String(dialog.index + 1).padStart(2, '0')} • {scope.title}</p>
              <DialogTitle>{scope.scopeTitle}</DialogTitle>
              <DialogDescription>{scope.scopeDescription}</DialogDescription>
            </div>
            <div className="modal-body">
              <h4>{t.deliverables}</h4>
              <ul className="scope-list">{scope.deliverables.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
              <div className="modal-actions">
                <DialogClose asChild><Button type="button" variant="outline">{t.close}</Button></DialogClose>
                <Button type="button" onClick={() => setDialog({ type: 'inquiry', subject: scope.title, topic: dialog.index })}>{t.inquirePractice}</Button>
              </div>
            </div>
          </>}
          {dialog.type === 'legal' && <div className="modal-header"><DialogTitle>{t.legal[dialog.index]}</DialogTitle><DialogDescription>{t.legalMessages[dialog.index]}</DialogDescription></div>}
        </DialogContent>}
      </Dialog>
    </>
  )
}

function Brand() {
  return <a className="brand" href="#top" aria-label="GAP International">
    <span className="brand-icon"><Box size={25} strokeWidth={1.6} aria-hidden="true" /></span>
    <span>GAP <small>International</small></span>
  </a>
}

function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="kicker">{label}</p><h2>{title}</h2>{description && <p className="section-intro">{description}</p>}</div>
}

function HeroNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const points = Array.from({ length: 32 }, (_, index) => ({
      x: ((index * 277 + 79) % 997) / 997,
      y: ((index * 463 + 163) % 991) / 991,
      phase: index * 0.78,
    }))
    let animation = 0
    let width = 0
    let height = 0

    function draw(time: number) {
      if (!context) return
      context.clearRect(0, 0, width, height)
      const nodes = points.map((point) => [
        point.x * width + Math.sin(time / 5200 + point.phase) * 14,
        point.y * height + Math.cos(time / 6100 + point.phase) * 12,
      ])
      nodes.forEach(([x, y], index) => {
        context.fillStyle = 'rgba(45, 212, 191, .25)'
        context.beginPath()
        context.arc(x, y, index % 3 === 0 ? 2.1 : 1.4, 0, Math.PI * 2)
        context.fill()
        for (const [nextX, nextY] of nodes.slice(index + 1)) {
          const distance = Math.hypot(nextX - x, nextY - y)
          if (distance > 120) continue
          context.strokeStyle = 'rgba(45, 212, 191, ' + ((1 - distance / 120) * .15) + ')'
          context.beginPath()
          context.moveTo(x, y)
          context.lineTo(nextX, nextY)
          context.stroke()
        }
      })
    }

    function animate(time: number) {
      if (reduced.matches || document.hidden) return
      draw(time)
      animation = requestAnimationFrame(animate)
    }

    function start() {
      cancelAnimationFrame(animation)
      draw(0)
      if (!reduced.matches && !document.hidden) animation = requestAnimationFrame(animate)
    }

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      const scale = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      start()
    })
    resize.observe(canvas)
    reduced.addEventListener('change', start)
    document.addEventListener('visibilitychange', start)

    return () => {
      cancelAnimationFrame(animation)
      resize.disconnect()
      reduced.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', start)
    }
  }, [])

  return <canvas className="hero-network" ref={canvasRef} aria-hidden="true" />
}

function InquiryForm({ language, subject, initialTopic }: { language: Language; subject: string; initialTopic: number }) {
  const t = copy[language]
  const [draft, setDraft] = useState('')
  const [copyFeedback, setCopyFeedback] = useState('')
  const emailLink = useRef<HTMLAnchorElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const body = [
      t.topic + ': ' + values.get('topic'),
      t.name + ': ' + values.get('name'),
      t.email + ': ' + values.get('email'),
      t.organization + ': ' + values.get('organization'),
      '',
      String(values.get('message')),
    ].join('\r\n')
    setDraft(body)
    setCopyFeedback('')
    if (emailLink.current) {
      emailLink.current.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('GAP International | ' + subject) + '&body=' + encodeURIComponent(body)
      emailLink.current.click()
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyFeedback(t.copied)
    } catch {
      setCopyFeedback(t.copyFailed)
    }
  }

  return <>
    <div className="modal-header">
      <p className="kicker">{t.desk}</p>
      <DialogTitle>{t.inquiry}</DialogTitle>
      <DialogDescription>{t.formIntro}</DialogDescription>
    </div>
    <form className="modal-body inquiry-form" onSubmit={submit}>
      <label>{t.name}<Input autoComplete="name" name="name" required maxLength={120} placeholder={t.placeholders[0]} /></label>
      <label>{t.email}<Input autoComplete="email" name="email" type="email" required maxLength={200} placeholder={t.placeholders[1]} /></label>
      <label>{t.organization}<Input autoComplete="organization" name="organization" required maxLength={160} placeholder={t.placeholders[2]} /></label>
      <div className="form-field">
        <label htmlFor="inquiry-topic">{t.topic}</label>
        <Select name="topic" defaultValue={t.topics[initialTopic]} required>
          <SelectTrigger id="inquiry-topic" className="inquiry-select"><SelectValue /></SelectTrigger>
          <SelectContent position="popper" className="inquiry-options">{t.topics.map((topic) => <SelectItem key={topic} value={topic}>{topic}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <label className="wide">{t.message}<Textarea name="message" rows={4} required maxLength={1200} placeholder={t.placeholders[3]} /></label>
      <Button className="wide inquiry-submit" type="submit">{t.draft}</Button>
      <a ref={emailLink} hidden tabIndex={-1} />
      {draft && <div className="draft wide">
        <p role="status">{t.draftStatus}</p>
        <Textarea aria-label={t.draft} readOnly rows={4} value={draft} />
        <Button type="button" variant="link" onClick={copyDraft}>{t.copy}</Button><span role="status">{copyFeedback}</span>
      </div>}
    </form>
  </>
}
