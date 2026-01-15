import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="py-16 lg:py-20 px-6 lg:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 lg:gap-12">
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-3xl tracking-wider text-foreground">
              MAISON
            </Link>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-md">
              세련된 스타일과 품격 있는 패션으로 당신의 일상을 특별하게 만듭니다.
            </p>
            <div className="flex gap-4 mt-6">
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">회사</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                회사소개
              </Link>
              <Link href="#values" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                핵심가치
              </Link>
              <Link href="#team" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                팀 소개
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                채용안내
              </Link>
            </nav>
          </div>

          <div>
            <h4 className="font-medium text-foreground mb-4">고객지원</h4>
            <nav className="flex flex-col gap-3">
              <Link href="#contact" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                문의하기
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                배송안내
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                교환/반품
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                이용약관
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2025 MAISON. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              개인정보처리방침
            </Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
