import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full bg-background text-foreground/70 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 mb-12 md:grid-cols-4 sm:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary" />
              <span className="font-bold">StoreLux</span>
            </div>
            <p className="text-sm text-foreground/70">
              Premium products for modern living delivered straight to your door.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition">All Products</a></li>
              <li><a href="#" className="hover:text-primary transition">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary transition">Sale</a></li>
              <li><a href="#" className="hover:text-primary transition">Best Sellers</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition">FAQs</a></li>
              <li><a href="#" className="hover:text-primary transition">Shipping</a></li>
              <li><a href="#" className="hover:text-primary transition">Returns</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Newsletter</h4>
            <p className="text-sm text-background/70">Get exclusive offers delivered to your inbox.</p>
            <div className="flex gap-2">
              <Input 
                placeholder="Enter your email" 
                className="bg-background text-foreground placeholder:text-muted-foreground border-background/20 h-10"
              />
              <Button className="px-6 h-10 bg-primary hover:bg-primary/90">
                Sign Up
              </Button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <p className="text-sm text-black/70">
            © 2024 StoreLux. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-background/70 hover:text-primary transition">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" className="text-background/70 hover:text-primary transition">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-background/70 hover:text-primary transition">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="text-background/70 hover:text-primary transition">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
