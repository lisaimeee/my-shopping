import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20">
      <div className="text-center max-w-4xl mx-auto relative z-10">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-foreground leading-tight text-balance">
          스타일이 만나는
          <br />
          <span className="italic">완벽한 순간</span>
        </h1>
        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          MAISON은 당신만의 스타일을 완성하는 프리미엄 패션 브랜드입니다.
          <br className="hidden md:block" />
          최고급 소재와 섬세한 디테일로 일상을 특별하게 만듭니다.
        </p>
      </div>

      <div className="absolute bottom-20 left-0 right-0 flex items-center justify-between px-6 lg:px-16 z-20">
        <Link
          href="#about"
          className="group flex items-center gap-2 text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>브랜드 스토리</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>

        <div className="h-64 w-px bg-border hidden lg:block" />

        <Link
          href="#collection"
          className="group flex items-center gap-2 text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors"
        >
          <span>컬렉션 보기</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-0">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&h=600&fit=crop"
          alt="MAISON 패션 컬렉션"
          className="w-80 md:w-96 lg:w-[500px] h-auto object-cover"
        />
      </div>
    </section>
  )
}
