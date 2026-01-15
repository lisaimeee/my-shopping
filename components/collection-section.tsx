import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CollectionSection() {
  const collections = [
    {
      title: "여성 컬렉션",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=500&fit=crop",
      count: "128 제품",
    },
    {
      title: "남성 컬렉션",
      image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=500&h=500&fit=crop",
      count: "96 제품",
    },
    {
      title: "액세서리",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop",
      count: "64 제품",
    },
  ]

  return (
    <section id="collection" className="py-24 lg:py-32 px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <span className="text-sm tracking-widest text-muted-foreground uppercase">Collection</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-foreground">시그니처 컬렉션</h2>
          </div>
          <Link
            href="#"
            className="group flex items-center gap-2 text-sm tracking-wide text-foreground hover:text-accent transition-colors"
          >
            <span>전체 컬렉션 보기</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((collection) => (
            <Link key={collection.title} href="#" className="group relative overflow-hidden">
              <img
                src={collection.image || "/placeholder.svg"}
                alt={collection.title}
                className="w-full h-[400px] lg:h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-foreground/80 to-transparent">
                <h3 className="font-serif text-xl lg:text-2xl text-card">{collection.title}</h3>
                <p className="text-card/80 text-sm mt-1">{collection.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
