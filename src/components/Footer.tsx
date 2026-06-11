interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-purple-950 to-indigo-950 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white text-lg font-bold">AI</span>
              </div>
              <div>
                <h3 className="font-bold text-white">AI vs Pendidikan</h3>
                <p className="text-xs text-purple-400">Blog & Diskusi</p>
              </div>
            </div>
            <p className="text-sm text-purple-300 leading-relaxed">
              Blog tentang dampak kecerdasan buatan terhadap pendidikan tinggi di Indonesia.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-purple-200 mb-4 text-sm uppercase tracking-wider">Navigasi</h4>
            <ul className="space-y-2">
              {[
                { id: "home", label: "Beranda" },
                { id: "blog", label: "Blog" },
                { id: "about", label: "Biodata" },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-sm text-purple-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold text-purple-200 mb-4 text-sm uppercase tracking-wider">Kategori</h4>
            <ul className="space-y-2">
              {["Opini", "Analisis", "Kebijakan", "Etika", "Visi"].map((cat) => (
                <li key={cat}>
                  <span className="text-sm text-purple-400">{cat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* External Links */}
          <div>
            <h4 className="font-semibold text-purple-200 mb-4 text-sm uppercase tracking-wider">Link Luar</h4>
            <ul className="space-y-2">
              {[
                { name: "LinkedIn", url: "https://linkedin.com" },
                { name: "Instagram", url: "https://instagram.com" },
                { name: "GitHub", url: "https://github.com" },
                { name: "Twitter / X", url: "https://twitter.com" },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-400 hover:text-white transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-purple-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-purple-500">
            © 2025 Affan Abdul Ghafar. Semua hak dilindungi.
          </p>
          <p className="text-sm text-purple-500">
            Dibuat dengan 💜 dan React
          </p>
        </div>
      </div>
    </footer>
  );
}
