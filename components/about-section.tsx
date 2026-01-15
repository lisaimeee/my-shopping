export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 px-6 lg:px-8 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-sm tracking-widest text-muted-foreground uppercase">About Us</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground leading-tight">
              패션의 본질을
              <br />
              재정의하다
            </h2>
            <p className="mt-8 text-muted-foreground leading-relaxed text-lg">
              2010년 서울에서 시작된 MAISON은 한국의 감성과 글로벌 트렌드를 조화롭게 융합한 프리미엄 패션 브랜드입니다.
              우리는 단순한 옷을 넘어, 입는 사람의 개성과 라이프스타일을 표현하는 패션을 추구합니다.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              최고급 원단 선별부터 정교한 패턴 제작, 섬세한 마감까지 모든 과정에서 품질에 대한 타협 없는 기준을
              지켜왔습니다.
            </p>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=600&fit=crop"
              alt="MAISON 아틀리에"
              className="w-full h-[500px] lg:h-[600px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 lg:p-8">
              <span className="font-serif text-4xl lg:text-5xl">15+</span>
              <p className="text-sm mt-2">년의 패션 전문성</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
