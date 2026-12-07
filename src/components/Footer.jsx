const footerGroups = [
  { title: 'Product', links: ['Features', 'Pricing', 'Templates', 'Integrations'] },
  { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
  { title: 'Resources', links: ['Documentation', 'Help Center', 'Community', 'Contact'] },
]

function SocialIcon({ kind }) {
  if (kind === 'instagram') {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" /></svg>
  }
  if (kind === 'facebook') {
    return <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.4Z" /></svg>
  }
  return <span className="text-base leading-none" aria-hidden="true">𝕏</span>
}

function Footer() {
  return (
    <footer id="footer" className="bg-[#111827] text-slate-300">
      <div className="mx-auto grid max-w-5xl gap-9 px-4 py-12 sm:px-8 sm:py-14 lg:grid-cols-[2.2fr_0.8fr_0.8fr_1fr_1fr] lg:gap-7">
        <div>
          <a href="#home" className="text-3xl font-bold tracking-tight text-white">DigiTools</a>
          <p className="mt-3 max-w-[290px] text-sm leading-6 text-slate-300">Premium digital tools for creators, professionals, and businesses. Work smarter with our suite of powerful tools.</p>
        </div>
        {footerGroups.map(({ title, links }) => (
          <div key={title}>
            <h2 className="text-base font-medium text-white">{title}</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
              {links.map((label) => <li key={label}><a href={label === 'Pricing' ? '#pricing' : label === 'Features' ? '#how-it-works' : '#footer'} className="hover:text-white">{label}</a></li>)}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="text-base font-medium text-white">Social Links</h2>
          <div className="mt-3 flex gap-2.5" aria-label="Social links">
            {['instagram', 'facebook', 'x'].map((kind) => <span key={kind} className="grid h-8 w-8 place-items-center rounded-full bg-white text-slate-900"><SocialIcon kind={kind} /></span>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 text-xs text-slate-400 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Digitools. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Legal links">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((label) => <a key={label} href="#footer" className="hover:text-white">{label}</a>)}
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer
