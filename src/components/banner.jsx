import BannerImg from '../assets/products/banner.png'
import PlayDemoImg from '../assets/products/Play.png'

function Banner() {
  return (
    <section id="home" className="bg-white">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 lg:py-16">
        <div className="max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-violet-100 px-3.5 py-2 text-xs font-medium text-violet-700 sm:text-sm">
            <span className="grid h-3 w-3 place-items-center rounded-full bg-violet-500 text-[8px] text-white" aria-hidden="true">●</span>
            New: AI-Powered Tools Available
          </div>
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem]">
            Supercharge Your<br />Digital Workflow
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
            Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
          </p>
          <a href="#products" className="mt-2 inline-block text-sm text-slate-500 hover:text-violet-700">Explore Products</a>
          <div className="mt-5 flex flex-col gap-3 min-[420px]:flex-row">
            <a href="#products" className="btn btn-primary rounded-full border-0 bg-gradient-to-r from-violet-700 to-purple-600 px-5 text-white shadow-sm hover:from-violet-800 hover:to-purple-700">Explore Products</a>
            <a href="#how-it-works" className="btn btn-outline rounded-full border-violet-600 px-5 text-violet-700 hover:bg-violet-50">
              <img src={PlayDemoImg} alt="" className="h-4 w-4 object-contain" /> Watch Demo
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[400px] lg:mx-0">
          <img src={BannerImg} alt="A hand interacting with connected digital tools" className="aspect-[4/5] w-full rounded-md object-cover" />
        </div>
      </div>
    </section>
  )
}

export default Banner
