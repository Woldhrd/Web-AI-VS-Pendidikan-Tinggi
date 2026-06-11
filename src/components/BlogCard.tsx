import type { BlogPost } from "../data/posts";

interface BlogCardProps {
  post: BlogPost;
  onSelect: (post: BlogPost) => void;
}

export default function BlogCard({ post, onSelect }: BlogCardProps) {
  const categoryColors: Record<string, string> = {
    Opini: "bg-purple-100 text-purple-800",
    Analisis: "bg-blue-100 text-blue-800",
    Kebijakan: "bg-amber-100 text-amber-800",
    Etika: "bg-green-100 text-green-800",
    Visi: "bg-pink-100 text-pink-800",
  };

  return (
    <article
      onClick={() => onSelect(post)}
      className="group bg-white rounded-2xl border border-purple-100 overflow-hidden hover:border-purple-300 hover:shadow-xl hover:shadow-purple-100/50 transition-all duration-300 cursor-pointer"
    >
      {/* Card Header */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 px-6 py-10 flex items-center justify-center">
        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
          {post.image}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[post.category] || "bg-purple-100 text-purple-800"}`}>
            {post.category}
          </span>
          <span className="text-xs text-gray-400">{post.readTime}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-700 transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400">{post.date}</span>
          <span className="text-sm font-medium text-purple-600 group-hover:text-purple-800 transition-colors flex items-center gap-1">
            Baca
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
