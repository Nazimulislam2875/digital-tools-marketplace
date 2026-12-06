import packageIcon from '../assets/products/package.png'
import userIcon from '../assets/products/user.png'
import portfolioIcon from '../assets/products/portfolio.png'
import rocketIcon from '../assets/products/rocket.png'

const stats = [
  { value: 'One place', label: 'For your digital toolkit', image: packageIcon },
  { value: 'Three steps', label: 'From discovery to doing', image: userIcon },
  { value: 'Your choice', label: 'Tools to fit your workflow', image: portfolioIcon },
  { value: 'Clear prices', label: 'Before you make a decision', image: rocketIcon },
]

function Stats() {
  return (
    <section id="stats" className="border-y border-slate-100 bg-white" aria-label="DigiTools at a glance">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-4 lg:px-8">
        {stats.map(({ value, label, image }) => (
          <div key={label} className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-indigo-50 sm:h-12 sm:w-12"><img src={image} alt="" className="h-6 w-6 object-contain" /></span>
            <div><p className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">{value}</p><p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{label}</p></div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
