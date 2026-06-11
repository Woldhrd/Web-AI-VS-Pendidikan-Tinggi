import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BlogCard from "./components/BlogCard";
import BlogPostView from "./components/BlogPostView";
import About from "./components/About";
import Footer from "./components/Footer";
import { blogPosts, type BlogPost } from "./data/posts";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPost = (post: BlogPost) => {
    setSelectedPost(post);
    setCurrentPage("post");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Featured post (first post)
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* HOME PAGE */}
      {currentPage === "home" && (
        <>
          <Hero onNavigate={handleNavigate} />

          {/* Featured Post */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-purple-800 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-purple-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                Artikel Pilihan
              </h2>
            </div>

            <div
              onClick={() => handleSelectPost(featuredPost)}
              className="group bg-white rounded-2xl border border-purple-100 overflow-hidden hover:border-purple-300 hover:shadow-2xl hover:shadow-purple-100/50 transition-all duration-300 cursor-pointer"
            >
              <div className="grid lg:grid-cols-2">
                <div className="bg-gradient-to-br from-purple-100 to-indigo-100 p-12 flex items-center justify-center">
                  <span className="text-8xl group-hover:scale-110 transition-transform duration-500">
                    {featuredPost.image}
                  </span>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-800">
                      {featuredPost.category}
                    </span>
                    <span className="text-xs text-gray-400">{featuredPost.readTime}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-400">{featuredPost.date}</span>
                    <span className="text-sm font-medium text-purple-600 group-hover:text-purple-800 transition-colors flex items-center gap-1">
                      Baca selengkapnya
                      <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Latest Posts */}
          <section className="bg-gradient-to-b from-purple-50/50 to-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-purple-600 to-purple-800 rounded-full"></div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-purple-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Artikel Terbaru
                  </h2>
                </div>
                <button
                  onClick={() => handleNavigate("blog")}
                  className="hidden sm:flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-800 transition-colors cursor-pointer"
                >
                  Lihat Semua
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {otherPosts.map((post) => (
                  <BlogCard key={post.id} post={post} onSelect={handleSelectPost} />
                ))}
              </div>

              <div className="mt-8 text-center sm:hidden">
                <button
                  onClick={() => handleNavigate("blog")}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-medium rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all cursor-pointer"
                >
                  Lihat Semua Artikel →
                </button>
              </div>
            </div>
          </section>

          {/* Newsletter / CTA */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="bg-gradient-to-br from-purple-700 to-purple-900 rounded-3xl p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
              </div>
              <div className="relative">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Tertarik dengan Diskusi Ini?
                </h2>
                <p className="text-purple-200 text-lg mb-8 max-w-2xl mx-auto">
                  Baca artikel-artikel lengkap tentang AI dan pendidikan tinggi. Mari berdiskusi dan berbagi pemikiran bersama!
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => handleNavigate("blog")}
                    className="px-8 py-3.5 bg-white text-purple-900 font-semibold rounded-xl hover:bg-purple-50 transition-all shadow-xl cursor-pointer"
                  >
                    Baca Semua Artikel
                  </button>
                  <button
                    onClick={() => handleNavigate("about")}
                    className="px-8 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-white font-semibold rounded-xl hover:bg-white/20 transition-all cursor-pointer"
                  >
                    Lihat Biodata
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* BLOG PAGE */}
      {currentPage === "blog" && (
        <div className="bg-gradient-to-b from-purple-50 to-white min-h-screen">
          {/* Blog Header */}
          <div className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 relative overflow-hidden">
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl"></div>
            </div>
            <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Semua Artikel
              </h1>
              <p className="text-purple-200 text-lg max-w-2xl mx-auto">
                Kumpulan artikel, opini, dan analisis tentang AI dan pendidikan tinggi
              </p>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <BlogCard key={post.id} post={post} onSelect={handleSelectPost} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BLOG POST VIEW */}
      {currentPage === "post" && selectedPost && (
        <BlogPostView
          post={selectedPost}
          onBack={() => handleNavigate("blog")}
        />
      )}

      {/* ABOUT / BIODATA PAGE */}
      {currentPage === "about" && <About />}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
