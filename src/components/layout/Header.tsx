"use client";

import Link from "next/link";
import { Printer, UserCog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from 'next/navigation';
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-card border-b sticky top-0 z-10">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-primary rounded-lg text-primary-foreground group-hover:bg-primary/90 transition-colors">
              <Printer className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold font-headline text-foreground tracking-tight">
              CampusPrintHub
            </h1>
          </Link>
          <nav>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className={cn(
                "gap-2",
                pathname === '/admin' && 'text-primary bg-primary/10'
              )}
            >
              <Link href="/admin">
                <UserCog />
                Admin
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
