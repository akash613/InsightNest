export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold">InsightNest</h3>
            <p className="text-slate-400 mt-3">
              Your source for technology, education, finance and lifestyle insights.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Categories</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Technology</li>
              <li>Education</li>
              <li>Career</li>
              <li>Finance</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-slate-400">
              <li>About Us</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Newsletter</h4>
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 rounded bg-slate-900 border border-slate-700"
            />
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-500">
          © 2026 InsightNest. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}