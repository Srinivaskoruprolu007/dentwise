import Image from "next/image";
import Link from "next/link";

function AppFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 py-12 border-t bg-gradient-to-br  backdrop-blur-sm">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="DentWise Logo"
                width={32}
                height={32}
                className="w-8 h-8"
              />
              <span className="font-semibold text-lg bg-gradient-to-r from-[oklch(0.78_0.12_210)] to-[oklch(0.75_0.14_160)] bg-clip-text text-transparent">
                DentWise
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered dental assistance that actually helps.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-medium mb-3 text-foreground">Product</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["How it works", "Pricing", "FAQ"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-[oklch(0.75_0.14_160)] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium mb-3 text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Help center", "Contact us", "Status"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-[oklch(0.78_0.12_210)] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-medium mb-3 text-foreground">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {["Privacy", "Terms", "Security"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="hover:text-[oklch(0.75_0.14_160)] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {year}{" "}
            <span className="font-medium text-foreground">DentWise</span>. Built
            for real people with real dental questions.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default AppFooter;
