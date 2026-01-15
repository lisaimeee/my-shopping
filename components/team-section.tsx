export function TeamSection() {
  const team = [
    {
      name: "김서연",
      role: "CEO & 창립자",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    },
    {
      name: "이준호",
      role: "크리에이티브 디렉터",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    },
    {
      name: "박민지",
      role: "디자인 총괄",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    },
    {
      name: "최현우",
      role: "마케팅 총괄",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    },
  ]

  return (
    <section id="team" className="py-24 lg:py-32 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 lg:mb-20">
          <span className="text-sm tracking-widest text-muted-foreground uppercase">Our Team</span>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight text-foreground">
            MAISON을 이끄는 사람들
          </h2>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            패션에 대한 열정과 전문성을 갖춘 우리 팀이 최고의 제품과 서비스를 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-[280px] lg:h-[350px] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-serif text-lg lg:text-xl text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
