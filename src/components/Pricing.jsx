const plans = [
  {
    name: 'Starter',
    description: 'Perfect for getting started',
    price: '$0',
    period: '/Month',
    features: ['Access to 10 free tools', 'Basic templates', 'Community support', '1 project per month'],
    action: 'Get Started Free',
  },
  {
    name: 'Pro',
    description: 'Best for professionals',
    price: '$29',
    period: '/Month',
    features: ['Access to all premium tools', 'Unlimited templates', 'Priority support', 'Unlimited projects', 'Cloud sync', 'Advanced analytics'],
    action: 'Start Pro Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    description: 'For teams and businesses',
    price: '$99',
    period: '/Month',
    features: ['Everything in Pro', 'Team collaboration', 'Custom integrations', 'Dedicated support', 'SLA guarantee', 'Custom branding'],
    action: 'Contact Sales',
  },
]

function PricingCard({ plan }) {
  return (
    <article className={`relative card h-full rounded-xl border ${plan.featured ? 'border-violet-700 bg-gradient-to-br from-violet-700 to-purple-600 text-white shadow-lg shadow-violet-200' : 'border-slate-200 bg-slate-50 text-slate-900'}`}>
      {plan.featured && <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium text-amber-800">Most Popular</span>}
      <div className="card-body p-5 sm:p-6">
        <h3 className="text-xl font-semibold">{plan.name}</h3>
        <p className={`text-sm ${plan.featured ? 'text-violet-100' : 'text-slate-500'}`}>{plan.description}</p>
        <p className="mt-3 flex items-baseline gap-1"><span className="text-3xl font-bold tracking-tight">{plan.price}</span><span className={`text-sm ${plan.featured ? 'text-violet-100' : 'text-slate-500'}`}>{plan.period}</span></p>
        <ul className={`mt-2 flex-1 space-y-1.5 text-sm leading-5 ${plan.featured ? 'text-white' : 'text-slate-600'}`}>
          {plan.features.map((feature) => <li key={feature} className="flex gap-2"><span className={plan.featured ? 'text-white' : 'text-emerald-500'} aria-hidden="true">✓</span><span>{feature}</span></li>)}
        </ul>
        <a href="#products" className={`btn mt-4 min-h-10 h-10 w-full rounded-full border-0 text-sm font-medium ${plan.featured ? 'bg-white text-violet-700 hover:bg-violet-50' : 'bg-gradient-to-r from-violet-700 to-purple-600 text-white hover:from-violet-800 hover:to-purple-700'}`}>{plan.action}</a>
      </div>
    </article>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Simple, Transparent Pricing</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </div>
      </div>
    </section>
  )
}

export default Pricing
