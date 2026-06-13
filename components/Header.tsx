export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
       
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
  InsightNest
</h1>
        </div>

        <nav className="hidden md:flex gap-6 text-slate-300">
           <a href="/technology">Technology</a>
        <a href="/education">Education</a>
        <a href="/career">Career</a>
        <a href="/finance">Finance</a>
          <a href="#">Health</a>
          <a href="#">Travel</a>

        </nav>

        <input
          type="text"
          placeholder="Search articles..."
          className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm w-56"
        />
      </div>
    </header>
  );
}