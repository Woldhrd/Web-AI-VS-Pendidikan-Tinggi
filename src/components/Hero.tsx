interface HeroProps {
  onNavigate: (page: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-40 w-48 h-48 bg-pink-500/10 rounded-full blur-3xl"></div>
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span className="text-purple-200 text-sm font-medium">Blog Terbaru — AI & Pendidikan</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            AI vs{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
              Pendidikan Tinggi
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-purple-200 leading-relaxed mb-10 max-w-2xl">
            Eksplorasi mendalam tentang dampak kecerdasan buatan terhadap dunia pendidikan tinggi. 
            Temukan perspektif, analisis, dan diskusi seputar transformasi akademik di era digital.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate("blog")}
              className="px-8 py-3.5 bg-white text-purple-900 font-semibold rounded-xl hover:bg-purple-50 transition-all shadow-xl shadow-purple-900/30 hover:shadow-purple-900/40 cursor-pointer"
            >
              Baca Blog →
            </button>
            <button
              onClick={() => onNavigate("about")}
              className="px-8 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition-all cursor-pointer"
            >
              Tentang Saya
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-14 pt-8 border-t border-white/10">
            {[
              { number: "5+", label: "Artikel" },
              { number: "4", label: "Kategori" },
              { number: "∞", label: "Diskusi" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-bold text-white">{stat.number}</div>
                <div className="text-purple-300 text-sm mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
