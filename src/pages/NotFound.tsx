import { Link, useLocation } from "react-router-dom";
import SEOHead from "../components/feature/SEOHead";
import Navbar from "@/pages/home/components/Navbar";
import Footer from "@/pages/home/components/Footer";
import { Button } from "@/components/ui/button";
import { useDemoModal } from "../hooks/useDemoModal";

const links = [
  { to: "/features", label: "Features" },
  { to: "/resources", label: "Resources" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact us" },
];

export default function NotFound() {
  const location = useLocation();
  const { openDemo } = useDemoModal();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SEOHead
        title="404 – Page Not Found | VerifyAfrica"
        description="The page you requested could not be found on verifyafrica.io. Explore VerifyAfrica's KYC, AML and KYB compliance platform or return to the homepage."
        canonical="/"
        noIndex
        imageAlt="VerifyAfrica – Page Not Found"
      />
      <Navbar onRequestDemo={openDemo} variant="solid" />
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 pt-40 pb-24">
        <p className="text-sm font-semibold text-teal-700">404</p>
        <h1 className="mt-3 text-3xl md:text-5xl font-bold text-secondary">Page not found</h1>
        <p className="mt-4 max-w-md text-base md:text-lg text-gray-600">
          There is no page at this address. It may have moved, or the link may be wrong.
        </p>
        <p className="mt-2 max-w-full break-all text-sm text-gray-500 font-mono">{location.pathname}</p>
        <Button asChild className="mt-8">
          <Link to="/">Back to home</Link>
        </Button>
        <nav aria-label="Popular pages" className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-teal-700 underline underline-offset-4 hover:text-teal-800"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </main>
      <Footer />
    </div>
  );
}
