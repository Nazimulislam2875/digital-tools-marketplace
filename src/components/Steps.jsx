import userIcon from '../assets/products/user.png'
import packageIcon from '../assets/products/package.png'
import rocketIcon from '../assets/products/rocket.png'

const steps = [
  { number: '01', title: 'Create Account', text: 'Sign up for free in seconds. No credit card required to get started.', image: userIcon },
  { number: '02', title: 'Choose Products', text: 'Browse our catalog and select the tools that fit your needs.', image: packageIcon },
  { number: '03', title: 'Start Creating', text: 'Download and start using your premium tools immediately.', image: rocketIcon },
]

function Steps() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Get Started In 3 Steps</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">Start using premium digital tools in minutes, not hours.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map(({ number, title, text, image }) => (
            <article key={number} className="card relative min-h-[270px] rounded-xl border border-slate-200 bg-white shadow-sm sm:min-h-[300px]">
              <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-violet-700 to-purple-600 text-xs font-semibold text-white">{number}</span>
              <div className="card-body items-center justify-center px-5 py-8 text-center sm:px-6">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-violet-100"><img src={image} alt="" className="h-10 w-10 object-contain" /></span>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{title}</h3>
                <p className="max-w-[245px] text-sm leading-5 text-slate-500">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Steps
