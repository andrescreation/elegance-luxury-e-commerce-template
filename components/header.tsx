"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, Search, User, Trash2 } from "lucide-react";

interface CartItem {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

const initialCartItems: CartItem[] = [
  { id: 1, name: "Duchess Bag", category: "Leather Goods", price: 2450, quantity: 1 },
  { id: 2, name: "Eternity Necklace", category: "Fine Jewelry", price: 4890, quantity: 1 },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCartItems);

  useEffect(() => {
    const handleAddToCart = (event: Event) => {
      const customEvent = event as CustomEvent<{ id: number; name: string; category: string; price: number }>;
      const item = customEvent.detail;
      if (!item) return;
      setCartItems((prev) => {
        const existing = prev.find((i) => i.id === item.id);
        if (existing) {
          return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      setIsCartOpen(true);
    };
    window.addEventListener("maison:add-to-cart", handleAddToCart);
    return () => window.removeEventListener("maison:add-to-cart", handleAddToCart);
  }, []);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <nav className="max-w-[1800px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo - Left */}
            <Link href="/" className="flex-shrink-0">
              <h1 className="font-serif text-xl md:text-2xl tracking-[0.15em] text-foreground">
                MAISON
                <span className="block text-center text-[0.6em] tracking-[0.3em] text-muted-foreground">
                  ÉLÉGANCE
                </span>
              </h1>
            </Link>

            {/* Desktop Navigation - Right */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#collections"
                className="text-sm tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Collections
              </a>
              <a
                href="#selection"
                className="text-sm tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("selection")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Selection
              </a>
              <a
                href="#heritage"
                className="text-sm tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("heritage")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Heritage
              </a>
              <a
                href="#services"
                className="text-sm tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Services
              </a>
              <a
                href="#boutiques"
                className="text-sm tracking-[0.2em] uppercase hover:text-accent transition-colors duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("boutiques")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Boutiques
              </a>

              {/* Icons - Desktop */}
              <div className="flex items-center gap-4 ml-4 pl-4 border-l border-border/50">
                <button
                  type="button"
                  onClick={() => document.getElementById("selection")?.scrollIntoView({ behavior: "smooth" })}
                  className="p-2 min-h-11 min-w-11 flex items-center justify-center hover:text-accent transition-colors duration-300"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
                <a
                  href="mailto:andrescreation1@gmail.com"
                  className="p-2 min-h-11 min-w-11 flex items-center justify-center hover:text-accent transition-colors duration-300"
                  aria-label="Account"
                >
                  <User className="w-5 h-5" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className="p-2 min-h-11 min-w-11 flex items-center justify-center hover:text-accent transition-colors duration-300 relative"
                  aria-label="Cart"
                  aria-expanded={isCartOpen}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] flex items-center justify-center">
                    {totalCount}
                  </span>
                </button>
              </div>
            </div>

            {/* Mobile Icons and Menu Button - Right */}
            <div className="md:hidden flex items-center gap-2">
              <button
                type="button"
                onClick={() => document.getElementById("selection")?.scrollIntoView({ behavior: "smooth" })}
                className="p-2 min-h-11 min-w-11 flex items-center justify-center hover:text-accent transition-colors duration-300"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="p-2 min-h-11 min-w-11 flex items-center justify-center hover:text-accent transition-colors duration-300 relative"
                aria-label="Cart"
                aria-expanded={isCartOpen}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-accent text-accent-foreground text-[10px] flex items-center justify-center">
                  {totalCount}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 min-h-11 min-w-11 flex items-center justify-center"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border py-8 px-6 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex flex-col gap-6">
                <a
                  href="#collections"
                  className="text-sm tracking-[0.2em] uppercase"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Collections
                </a>
                <a
                  href="#selection"
                  className="text-sm tracking-[0.2em] uppercase"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    document.getElementById("selection")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Selection
                </a>
                <a
                  href="#heritage"
                  className="text-sm tracking-[0.2em] uppercase"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    document.getElementById("heritage")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Heritage
                </a>
                <a
                  href="#services"
                  className="text-sm tracking-[0.2em] uppercase"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Services
                </a>
                <a
                  href="#boutiques"
                  className="text-sm tracking-[0.2em] uppercase"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    document.getElementById("boutiques")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Boutiques
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Cart Drawer Modal */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-foreground/40 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <div className="w-full max-w-md bg-background h-full p-6 md:p-8 flex flex-col justify-between border-l border-border shadow-2xl">
            <div className="space-y-6 overflow-y-auto">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <h2 className="font-serif text-2xl tracking-wider">Your Selection ({totalCount})</h2>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:text-accent transition-colors"
                  aria-label="Close cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p className="text-muted-foreground text-sm py-12 text-center">
                  Your shopping bag is currently empty.
                </p>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between py-4 border-b border-border/60"
                    >
                      <div>
                        <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                          {item.category}
                        </p>
                        <h3 className="font-serif text-lg">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity} × ${item.price.toLocaleString("en-US")}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-border space-y-4">
              <div className="flex items-center justify-between text-lg">
                <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground">Total</span>
                <span className="font-serif text-2xl">${totalAmount.toLocaleString("en-US")}</span>
              </div>
              <a
                href="mailto:andrescreation1@gmail.com?subject=Maison%20Elegance%20Private%20Order%20Inquiry"
                className="w-full bg-primary text-primary-foreground py-4 text-sm tracking-[0.2em] uppercase flex items-center justify-center hover:bg-primary/90 transition-colors"
              >
                Request Private Concierge Checkout
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
