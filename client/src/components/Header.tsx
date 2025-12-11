import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "@assets/sprintiq-logo.png";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const navigation = [
    { name: "Features", href: "/features" },
    { name: "Use Cases", href: "/use-cases" },
    { name: "Pricing", href: "/pricing" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faq" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" data-testid="link-home">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center rounded-md px-2 py-1 -ml-2 transition-opacity hover:opacity-80"
            >
              <img
                src={logoImage}
                alt="SprintiQ Logo"
                className="h-10 w-auto"
                data-testid="img-logo"
              />
            </motion.div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
                <Button
                  variant="ghost"
                  className={`relative px-4 py-2 text-sm font-medium transition-colors no-default-hover-elevate no-default-active-elevate hover:!bg-transparent active:!bg-transparent ${
                    isActive(item.href)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onMouseEnter={() => setHoveredItem(item.href)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {item.name}
                  {isActive(item.href) && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                  <AnimatePresence>
                    {!isActive(item.href) && hoveredItem === item.href && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary/60 rounded-full"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        exit={{ scaleX: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </AnimatePresence>
                </Button>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/contact">
              <Button
                variant="ghost"
                className="text-sm font-medium"
                data-testid="button-contact"
              >
                Contact
              </Button>
            </Link>
            <Link href="/pricing">
              <Button
                className="text-sm font-semibold shadow-sm hover:shadow-md transition-shadow"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </Link>
          </div>

          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                data-testid="button-menu-toggle"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="mb-6">
                  <img
                    src={logoImage}
                    alt="SprintiQ Logo"
                    className="h-8 w-auto"
                  />
                </div>
                <nav className="flex flex-col gap-1 flex-1">
                  {navigation.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start h-11 ${
                          isActive(item.href)
                            ? "bg-accent text-accent-foreground font-medium"
                            : "text-muted-foreground"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-link-${item.name
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {item.name}
                      </Button>
                    </Link>
                  ))}
                </nav>
                <div className="pt-4 mt-auto border-t border-border space-y-2">
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="mobile-button-contact"
                    >
                      Contact
                    </Button>
                  </Link>
                  <Link href="/pricing">
                    <Button
                      className="w-full font-semibold"
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="mobile-button-get-started"
                    >
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
