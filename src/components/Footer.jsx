function Footer() {
  return (
    <footer id="footer" className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-14">
        <div className="md:col-span-2 lg:col-span-2">
          <a href="#home" className="text-2xl font-extrabold tracking-tight text-white">Digi<span className="text-indigo-300">Tools.</span></a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">A thoughtful place to discover digital tools and resources that make good ideas easier to bring to life.</p>
        </div>
        <div><h2 className="text-sm font-bold text-white">Explore</h2><ul className="mt-4 space-y-3 text-sm"><li><a href="#products" className="hover:text-white">Collection</a></li><li><a href="#how-it-works" className="hover:text-white">How it works</a></li><li><a href="#pricing" className="hover:text-white">Pricing</a></li></ul></div>
        <div><h2 className="text-sm font-bold text-white">Start exploring</h2><p className="mt-4 text-sm leading-6 text-slate-400">Find practical tools for your next project.<br /><a href="#products" className="mt-2 inline-block text-indigo-300 hover:text-white">Browse the collection</a></p></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><p>© {new Date().getFullYear()} DigiTools. Made for people who make things.</p><p>Digital resources for your next good idea.</p></div></div>
    </footer>
  )
}

export default Footer
