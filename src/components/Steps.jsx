import writingIcon from '../assets/products/writing_2327400 1.png'
import designIcon from '../assets/products/design-tool.png'
import operationIcon from '../assets/products/operation.png'

const steps = [
  { number: '01', title: 'Find your fit', text: 'Browse a considered collection of tools for design, writing, planning, and more.', image: writingIcon, tint: 'bg-amber-50' },
  { number: '02', title: 'Choose with confidence', text: 'Clear details help you compare options and pick the right resource for your work.', image: designIcon, tint: 'bg-indigo-50' },
  { number: '03', title: 'Get straight to creating', text: 'Bring your new digital tools into your workflow and start making progress.', image: operationIcon, tint: 'bg-emerald-50' },
]

function Steps() {
  return (
    <section id="how-it-works" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-indigo-600">A simpler way to shop</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">From searching to doing, in three steps</h2>
          <p className="mt-4 leading-7 text-slate-600">Spend less time piecing together your toolkit and more time doing work you’re proud of.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14">
          {steps.map(({ number, title, text, image, tint }) => (
            <article key={number} className="card border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-100/60">
              <div className="card-body p-6 sm:p-8">
                <div className="flex items-center justify-between"><span className="text-sm font-bold tracking-widest text-indigo-600">STEP {number}</span><span className={`grid h-14 w-14 place-items-center rounded-2xl ${tint}`}><img src={image} alt="" className="h-7 w-7 object-contain" /></span></div>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Steps
