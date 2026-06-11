const PepeMuka = new URL ('/Foto_Saya.jpg', import.meta.url).href;
export default function About(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Biodata Penulis
          </h1>
          <p className="text-purple-200 text-lg">
            Kenali lebih dekat orang di balik blog ini
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="bg-white rounded-2xl shadow-xl shadow-purple-100/30 border border-purple-100 overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-purple-100 to-indigo-100 px-8 py-10 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full mx-auto flex items-center justify-center shadow-xl shadow-purple-200 border-4 border-white overflow-hidden">
              <img src={PepeMuka} className="w-full h-full object-cover rounded-full" />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-purple-900">
              Nama Anda
            </h2>
            <p className="text-purple-600 mt-1">
              Mahasiswa / Penulis / Peneliti AI
            </p>
          </div>

          {/* Bio Details */}
          <div className="px-8 py-8 sm:px-12">
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: "🎓", label: "Pendidikan", value: "Universitas Widyatama — S1 Akuntansi" },
                { icon: "📍", label: "Lokasi", value: "Bandung, Indonesia" },
                { icon: "💼", label: "Pekerjaan", value: "Polri" },
                { icon: "📧", label: "Email", value: "affanabdghafar@gmail.com" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="text-xs font-medium text-purple-400 uppercase tracking-wider">{item.label}</div>
                    <div className="text-sm text-gray-700 font-medium mt-0.5">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bio Text */}
            <div className="mt-8 pt-8 border-t border-purple-100">
              <h3 className="text-lg font-bold text-purple-900 mb-4">Tentang Saya</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Halo! Saya adalah seorang mahasiswa yang tertarik dengan perkembangan teknologi AI dan dampaknya terhadap dunia pendidikan. 
                Melalui blog ini, saya berbagi pemikiran, analisis, dan diskusi seputar topik yang semakin relevan ini.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Saya percaya bahwa dialog terbuka antara teknologi dan pendidikan adalah kunci untuk membangun masa depan yang lebih baik. 
                Jangan ragu untuk menghubungi saya jika ingin berdiskusi lebih lanjut!
              </p>
            </div>

            {/* Skills/Interests */}
            <div className="mt-8 pt-8 border-t border-purple-100">
              <h3 className="text-lg font-bold text-purple-900 mb-4">Minat & Keahlian</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Kecerdasan Buatan",
                  "Pendidikan Tinggi",
                  "Machine Learning",
                  "Etika Teknologi",
                  "Transformasi Digital",
                  "Penulisan Akademik",
                  "Analisis Data",
                  "Berpikir Kritis",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-purple-100 text-purple-700 text-sm font-medium rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* External Links */}
            <div className="mt-8 pt-8 border-t border-purple-100">
              <h3 className="text-lg font-bold text-purple-900 mb-4">Link Biodata & Sosial Media</h3>
              <p className="text-gray-500 text-sm mb-4">Klik link di bawah untuk melihat biodata lengkap saya di platform lain:</p>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  {
                    name: "LinkedIn",
                    url: "https://linkedin.com",
                    icon: "💼",
                    desc: "Profil profesional saya",
                    color: "from-blue-500 to-blue-700",
                  },
                  {
                    name: "Instagram",
                    url: "https://www.instagram.com/affanabdghafar/",
                    icon: "📸",
                    desc: "Kehidupan sehari-hari",
                    color: "from-pink-500 to-purple-600",
                  },
                  {
                    name: "GitHub",
                    url: "https://github.com/Woldhrd",
                    icon: "💻",
                    desc: "Project & kontribusi kode",
                    color: "from-gray-700 to-gray-900",
                  },
                  {
                    name: "Twitter / X",
                    url: "https://x.com/Affanabdghafar",
                    icon: "🐦",
                    desc: "Pemikiran & thread",
                    color: "from-sky-500 to-sky-700",
                  },
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-purple-50 rounded-xl border border-gray-200 hover:border-purple-300 transition-all group"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${link.color} rounded-xl flex items-center justify-center text-white text-xl shadow-lg`}>
                      {link.icon}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                        {link.name}
                      </div>
                      <div className="text-xs text-gray-400">{link.desc}</div>
                    </div>
                    <svg className="w-5 h-5 text-gray-300 group-hover:text-purple-500 group-hover:translate-x-1 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm">
            Ingin berkolaborasi atau berdiskusi? Jangan ragu untuk menghubungi saya melalui sosial media di atas!
          </p>
        </div>
      </div>
    </div>
  );
}
