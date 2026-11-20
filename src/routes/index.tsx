import { createFileRoute } from '@tanstack/react-router'
import { ArrowDown, ArrowRight, ArrowUpRight, Box, Cpu, Globe2, GraduationCap, Menu, Network, X } from 'lucide-react'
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

const anchors = ['capabilities', 'approach', 'impact', 'programs', 'contact']
const pillarIcons = [Cpu, GraduationCap, Network]
type Inquiry = { type: 'inquiry'; subject: string } | { type: 'scope'; index: number } | { type: 'privacy' }

function Home() {
  const [language, setLanguage] = useState<Language>('en')
  const [filter, setFilter] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dialog, setDialog] = useState<Inquiry | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const t = copy[language]

  useEffect(() => {
    const saved = localStorage.getItem('gap-language')
    if (saved === 'fr') setLanguage(saved)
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

  function consult(event: MouseEvent<HTMLButtonElement>, subject = t.consult) {
    show(event, { type: 'inquiry', subject })
  }

  const navigation = t.nav.map((label, index) => (
    <a key={anchors[index]} href={'#' + anchors[index]} onClick={() => setMenuOpen(false)}>{label}</a>
  ))

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <span id="top" />
      <header className="site-header">
        <div className="shell header-row">
          <a className="brand" href="#top" aria-label="GAP International">
            <span className="brand-icon"><Box size={23} aria-hidden="true" /></span>
            <span>GAP <small>INTERNATIONAL</small></span>
          </a>
          <nav aria-label={t.menu} className="desktop-nav">{navigation}</nav>
          <div className="header-actions">
            <div className="languages" role="group" aria-label="English / Français">
              <Button variant="ghost" type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</Button>
              <Button variant="ghost" type="button" lang="fr" aria-label="Français" aria-pressed={language === 'fr'} onClick={() => chooseLanguage('fr')}>FR</Button>
            </div>
            <Button type="button" className="button primary header-cta" onClick={(event) => consult(event, t.partner)}>{t.partner}<ArrowUpRight size={16} aria-hidden="true" /></Button>
            <Button type="button" variant="ghost" className="icon-button mobile-trigger" aria-label={menuOpen ? t.close : t.menu} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</Button>
          </div>
        </div>
        {menuOpen && <nav className="shell mobile-nav" id="mobile-nav" aria-label={t.menu}>{navigation}</nav>}
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow"><Globe2 size={16} aria-hidden="true" />{t.heroLabel}</p>
              <h1 id="hero-title">{t.hero} <em>{t.heroEmphasis}</em></h1>
              <p className="hero-intro">{t.intro}</p>
              <div className="actions">
                <Button asChild className="button primary"><a href="#capabilities">{t.explore}<ArrowDown size={17} aria-hidden="true" /></a></Button>
                <Button type="button" variant="outline" className="button secondary" onClick={(event) => consult(event)}>{t.consult}<ArrowUpRight size={17} aria-hidden="true" /></Button>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="art-crosshair" />
              <div className="orbit orbit-outer" />
              <div className="orbit orbit-middle" />
              <div className="orbit orbit-inner" />
              <div className="art-core"><Box size={76} strokeWidth={1.15} /></div>
              <span className="art-label art-first">{t.art[0]}</span>
              <span className="art-label art-second">{t.art[1]}</span>
              <span className="art-label art-third">{t.art[2]}</span>
            </div>
          </div>
        </section>
        <section className="section shell" id="capabilities">
          <SectionHeading title={t.capabilityTitle} description={t.capabilityIntro} />
          <div className="pillar-grid">
            {t.pillars.map((pillar, index) => {
              const Icon = pillarIcons[index]
              return <article key={index} className="pillar">
                <Icon className="pillar-icon" size={32} strokeWidth={1.5} aria-hidden="true" />
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <ul>{pillar.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Button type="button" variant="link" className="text-button" onClick={(event) => show(event, { type: 'scope', index })}>{t.scope}<ArrowUpRight size={16} aria-hidden="true" /></Button>
              </article>
            })}
          </div>
        </section>
        <section className="section approach" id="approach">
          <div className="shell approach-layout">
            <SectionHeading title={t.approachTitle} description={t.approachIntro} />
            <ol className="timeline">
              {t.phases.map(([title, text], index) => (
                <li key={index}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section impact" id="impact">
          <div className="shell">
            <SectionHeading title={t.impactTitle} description={t.impactIntro} />
            <dl className="impact-grid">{t.impactSignals.map(([value, label]) => (
              <div key={value}><dt>{label}</dt><dd>{value}</dd></div>
            ))}</dl>
          </div>
        </section>
        <section className="section shell" id="programs">
          <SectionHeading title={t.programsTitle} description={t.programsIntro} />
          <div className="filters" role="group" aria-label={t.programsTitle}>
            {t.filters.map((label, index) => <Button variant="outline" type="button" key={index} aria-pressed={index === filter} onClick={() => setFilter(index)}>{label}</Button>)}
          </div>
          <div className="program-list">
            {t.programs.map((program, index) => (filter === 0 || filter === index + 1) && (
              <article className="program" key={index}>
                <div><p className="category">{t.filters[index + 1]}</p><h3>{program.title}</h3><p>{program.description}</p></div>
                <div className="program-outcome"><strong>{program.outcome}</strong><small>{t.reported}</small></div>
                <Button type="button" variant="link" className="text-button" onClick={(event) => consult(event, t.brief + ': ' + program.title)}>{t.brief}<ArrowUpRight size={16} aria-hidden="true" /></Button>
              </article>
            ))}
          </div>
        </section>
        <section className="shell" id="contact">
          <div className="contact-panel">
            <SectionHeading title={t.contactTitle} description={t.contactIntro} />
            <div className="actions">
              <Button type="button" className="button primary" onClick={(event) => consult(event)}>{t.consult}<ArrowUpRight size={16} aria-hidden="true" /></Button>
              <Button type="button" variant="outline" className="button secondary" onClick={(event) => consult(event, t.deck)}>{t.deck}<ArrowUpRight size={16} aria-hidden="true" /></Button>
            </div>
          </div>
        </section>
      </main>
      <footer className="shell footer">
        <div><a className="brand" href="#top"><span className="brand-icon"><Box size={23} aria-hidden="true" /></span><span>GAP <small>INTERNATIONAL</small></span></a><p>{t.footer}</p></div>
        <div className="footer-contact"><a href={'mailto:' + contactEmail}>{contactEmail}</a><span>Dakar, Sénégal</span></div>
        <Button type="button" variant="link" className="text-button" onClick={(event) => show(event, { type: 'privacy' })}>{t.legal}</Button>
      </footer>

      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null) }}>
        {dialog && <DialogContent className="dialog block max-w-none ring-0 sm:max-w-none" overlayClassName="overlay" showCloseButton={false} onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus() }}>
            <DialogClose asChild><Button type="button" variant="ghost" className="icon-button dialog-close" aria-label={t.close}><X size={22} /></Button></DialogClose>
            {dialog.type === 'inquiry' && <InquiryForm key={dialog.subject} language={language} subject={dialog.subject} />}
            {dialog.type === 'scope' && <>
              <DialogTitle>{t.pillars[dialog.index].title}</DialogTitle>
              <DialogDescription>{t.pillars[dialog.index].description}</DialogDescription>
              <ul className="scope-list">{t.pillars[dialog.index].items.map((item) => <li key={item}>{item}</li>)}</ul>
              <Button className="button primary" type="button" onClick={() => setDialog({ type: 'inquiry', subject: t.pillars[dialog.index].title })}>{t.consult}<ArrowRight size={16} aria-hidden="true" /></Button>
            </>}
            {dialog.type === 'privacy' && <><DialogTitle>{t.legal}</DialogTitle><DialogDescription>{t.privacy}</DialogDescription></>}
          </DialogContent>}
      </Dialog>
    </>
  )
}

function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div className="section-heading"><h2>{title}</h2><p>{description}</p></div>
}

function InquiryForm({ language, subject }: { language: Language; subject: string }) {
  const t = copy[language]
  const [draft, setDraft] = useState('')
  const [copyFeedback, setCopyFeedback] = useState('')
  const emailLink = useRef<HTMLAnchorElement>(null)
  const topics = Array.from(new Set([subject, t.consult, t.partner, ...t.pillars.map((pillar) => pillar.title)]))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const topic = String(values.get('topic'))
    const body = [
      t.topic + ': ' + topic,
      t.name + ': ' + values.get('name'),
      t.email + ': ' + values.get('email'),
      t.organization + ': ' + values.get('organization'),
      '',
      String(values.get('message')),
    ].join('\r\n')
    setDraft(body)
    setCopyFeedback('')
    if (emailLink.current) {
      emailLink.current.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('GAP International | ' + topic) + '&body=' + encodeURIComponent(body)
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
    <DialogTitle>{t.inquiry}</DialogTitle>
    <DialogDescription>{t.formIntro} <span className="block">{contactEmail}</span></DialogDescription>
    <form className="inquiry-form" onSubmit={submit}>
      <label>{t.name}<Input autoComplete="name" name="name" required maxLength={120} /></label>
      <label>{t.email}<Input autoComplete="email" name="email" type="email" required maxLength={200} /></label>
      <label>{t.organization}<Input autoComplete="organization" name="organization" required maxLength={160} /></label>
      <div className="form-field">
        <label htmlFor="inquiry-topic">{t.topic}</label>
        <Select name="topic" defaultValue={subject}>
          <SelectTrigger id="inquiry-topic" className="inquiry-select"><SelectValue /></SelectTrigger>
          <SelectContent position="popper" className="inquiry-options">{topics.map((topic) => (
            <SelectItem key={topic} value={topic}>{topic}</SelectItem>
          ))}</SelectContent>
        </Select>
      </div>
      <label className="wide">{t.message}<Textarea name="message" rows={4} required maxLength={1200} /></label>
      <Button className="button primary wide" type="submit">{t.draft}<ArrowUpRight size={16} aria-hidden="true" /></Button>
      <a ref={emailLink} hidden tabIndex={-1} />
      {draft && <div className="draft wide">
        <p role="status">{t.draftStatus}</p>
        <Textarea aria-label={t.draft} readOnly rows={4} value={draft} />
        <Button type="button" variant="link" className="text-button" onClick={copyDraft}>{t.copy}</Button>
        <span role="status">{copyFeedback}</span>
      </div>}
    </form>
  </>
}
