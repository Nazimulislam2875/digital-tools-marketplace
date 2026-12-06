import BannerImg from '../assets/products/banner.png'
import PlayDemoImg from '../assets/products/Play.png'
import userIcon from '../assets/products/user.png'
import socialIcon from '../assets/products/social-media.png'
import portfolioIcon from '../assets/products/portfolio.png'

function Banner() {
  return (
    <section id="home" className="overflow-hidden bg-gradient-to-b from-indigo-50/70 to-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-2 text-xs font-semibold text-indigo-800 shadow-sm sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-indigo-500" /> Your toolkit for getting great work done
          </div>
          <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Make room for your <span className="text-indigo-600">best ideas.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Find the creative software, practical templates, and digital resources that help turn your next big idea into finished work—all in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#products" className="btn btn-primary rounded-full border-0 bg-indigo-600 px-7 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700">Explore the collection <span aria-hidden="true">→</span></a>
            <a href="#how-it-works" className="btn btn-outline rounded-full border-slate-300 bg-white px-6 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700">
              <img src={PlayDemoImg} alt="" className="h-4 w-4 object-contain" /> See how it works
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm text-slate-500">
            <div className="flex -space-x-2" aria-hidden="true">
              <img src={userIcon} alt="" className="h-8 w-8 rounded-full border-2 border-white bg-indigo-100 object-cover" />
              <img src={socialIcon} alt="" className="h-8 w-8 rounded-full border-2 border-white bg-violet-100 object-cover p-1" />
              <img src={portfolioIcon} alt="" className="h-8 w-8 rounded-full border-2 border-white bg-amber-100 object-cover p-1" />
            </div>
            <span><strong className="text-slate-800">Tools for every kind of maker</strong><br />Find a better way to bring it together.</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-5 rounded-[2rem] bg-indigo-200/40 blur-2xl" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-2xl shadow-indigo-200/60">
            <img src={BannerImg} alt="A preview of the DigiTools digital workspace" className="aspect-[6/5] w-full rounded-[1.3rem] object-cover" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg backdrop-blur sm:bottom-8 sm:left-8 sm:right-8 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div><p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">Your next project</p><p className="mt-1 font-bold text-slate-900">Everything starts with one idea.</p></div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-600 text-xl text-white" aria-hidden="true">✦</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
