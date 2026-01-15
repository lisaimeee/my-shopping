"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link href="/" className="font-serif text-2xl lg:text-3xl tracking-wider text-foreground">
            MAISON
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#about"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              회사소개
            </Link>
            <Link
              href="#values"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              핵심가치
            </Link>
            <Link
              href="#collection"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              컬렉션
            </Link>
            <Link
              href="#team"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              팀 소개
            </Link>
            <Link
              href="#contact"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              문의하기
            </Link>
            <Link
              href="/careers"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              채용정보
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col p-6 gap-4">
            <Link
              href="#about"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              회사소개
            </Link>
            <Link
              href="#values"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              핵심가치
            </Link>
            <Link
              href="#collection"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              컬렉션
            </Link>
            <Link
              href="#team"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              팀 소개
            </Link>
            <Link
              href="#contact"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              문의하기
            </Link>
            <Link
              href="/careers"
              className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsOpen(false)}
            >
              채용정보
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
