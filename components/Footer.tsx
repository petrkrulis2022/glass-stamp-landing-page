export default function Footer() {
  return (
    <footer className="bg-primary text-white/40 py-12 text-center text-sm">
      <div className="container mx-auto px-6">
        <div className="flex justify-center items-center gap-2 mb-4">
          <span className="text-2xl">🇪🇺</span>
          <span>EU Innovation Support</span>
        </div>
        <p className="mb-4">© 2026 Glassstamp. All rights reserved.</p>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
