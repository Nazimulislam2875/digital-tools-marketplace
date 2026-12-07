function CallToAction() {
  return (
    <section id="cta" className="bg-gradient-to-r from-[#602ff7] to-[#9515fa] px-4 py-20 text-center text-white sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Ready To Transform Your Workflow?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-violet-100">Join thousands of professionals who are already using DigiTools to work smarter.<br className="hidden sm:block" /> Start your free trial today.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 min-[380px]:flex-row">
          <a href="#products" className="btn min-h-10 h-10 rounded-full border-0 bg-white px-5 text-sm font-medium text-violet-700 hover:bg-violet-50">Explore Products</a>
          <a href="#pricing" className="btn min-h-10 h-10 rounded-full border border-white/80 bg-transparent px-5 text-sm font-medium text-white hover:bg-white/10">View Pricing</a>
        </div>
        <p className="mt-4 text-xs text-violet-100">14-day free trial • No credit card required • Cancel anytime</p>
      </div>
    </section>
  )
}

export default CallToAction
