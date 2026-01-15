import { Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-mint flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold">Minty</span>
          </div>

          {/* Tagline */}
          <p className="text-muted-foreground text-sm">
            The easiest way to wealth · Coming Soon
          </p>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Minty. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
