export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-8">
        Welcome to React Starter Kit
      </h1>
      <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-12">
        Modern, scalable React + Vite starter with feature-sliced architecture,
        TypeScript-ready structure and Tailwind CSS.
      </p>
      <div className="flex flex-wrap gap-6 justify-center">
        <a href="/chat" className="px-10 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl font-semibold hover:scale-105 transition-transform">
          Try the Chat →
        </a>
      </div>
    </div>
  )
}