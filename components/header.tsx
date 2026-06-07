"use client";

import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu,Sun,Moon } from 'lucide-react';
import Link from 'next/link';
import { useTheme} from 'next-themes';
import DialogDemo from '@/components/dialog';
import { DropdownMenu, DropdownMenuContent,DropdownMenuItem, DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";

export function Header() {
  const { setTheme } = useTheme();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="" />
            <img className='w-8 h-8' src="./logo.png" alt="Super Store Logo" />
            <span className="text-lg font-bold text-foreground">Super Store</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#product" className="text-sm text-foreground hover:text-primary transition">
              Products
            </Link>
            <Link href="#categories" className="text-sm text-foreground hover:text-primary transition">
              Categories
            </Link>
            <Link href="#about" className="text-sm text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="#contact" className="text-sm text-foreground hover:text-primary transition">
              Contact
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          
          <DialogDemo />
          
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
       
        <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

        </div>
      </div>
    </header>
  );
}
