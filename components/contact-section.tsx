import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 lg:py-32 px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <span className="text-sm tracking-widest text-primary-foreground/70 uppercase">Contact</span>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl tracking-tight">문의하기</h2>
            <p className="mt-6 text-primary-foreground/80 leading-relaxed text-lg">
              MAISON에 대해 궁금한 점이 있으시거나, 협업 제안이 있으시면 언제든 연락해 주세요.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 text-primary-foreground/70" />
                <div>
                  <p className="font-medium">본사</p>
                  <p className="text-primary-foreground/70 text-sm mt-1">
                    서울특별시 강남구 압구정로 123
                    <br />
                    MAISON 빌딩 5층
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 mt-1 text-primary-foreground/70" />
                <div>
                  <p className="font-medium">전화</p>
                  <p className="text-primary-foreground/70 text-sm mt-1">02-1234-5678</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 mt-1 text-primary-foreground/70" />
                <div>
                  <p className="font-medium">이메일</p>
                  <p className="text-primary-foreground/70 text-sm mt-1">hello@maison.co.kr</p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="text-sm font-medium">
                  이름
                </label>
                <Input
                  id="name"
                  placeholder="홍길동"
                  className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="text-sm font-medium">
                제목
              </label>
              <Input
                id="subject"
                placeholder="문의 제목을 입력해주세요"
                className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium">
                내용
              </label>
              <Textarea
                id="message"
                placeholder="문의 내용을 입력해주세요"
                rows={5}
                className="mt-2 bg-transparent border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary-foreground resize-none"
              />
            </div>
            <Button type="submit" className="w-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              문의 보내기
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
