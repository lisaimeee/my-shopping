export function ValuesSection() {
  const values = [
    {
      number: "01",
      title: "품질",
      description:
        "최상급 소재만을 엄선하여 오래도록 사랑받는 옷을 만듭니다. 모든 제품은 엄격한 품질 검사를 통과해야 합니다.",
    },
    {
      number: "02",
      title: "지속가능성",
      description: "환경을 생각하는 지속가능한 패션을 실천합니다. 친환경 소재 사용과 윤리적 생산 과정을 준수합니다.",
    },
    {
      number: "03",
      title: "혁신",
      description: "전통적인 장인 정신에 현대적 기술을 더해 새로운 패션의 가능성을 탐구합니다.",
    },
    {
      number: "04",
      title: "고객 중심",
      description: "고객의 목소리에 귀 기울이며, 개인화된 스타일링 서비스로 최고의 경험을 선사합니다.",
    },
  ]

  return (
    <section id="values" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 lg:mb-20">
          <span className="text-sm tracking-widest text-muted-foreground uppercase">Our Values</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-foreground">우리가 추구하는 가치</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {values.map((value) => (
            <div
              key={value.number}
              className="group p-8 lg:p-10 border border-border hover:border-foreground transition-colors"
            >
              <span className="font-serif text-5xl lg:text-6xl text-muted-foreground/30 group-hover:text-accent transition-colors">
                {value.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl lg:text-3xl text-foreground">{value.title}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
