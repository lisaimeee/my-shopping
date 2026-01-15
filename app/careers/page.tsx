"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Briefcase, CheckCircle2 } from "lucide-react"
import Link from "next/link"

export default function CareersPage() {
  const [formData, setFormData] = useState({
    title: "",
    requirements: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 여기서 실제로는 서버로 데이터를 전송하거나 저장할 수 있습니다
    console.log("채용정보 제출:", formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ title: "", requirements: "" })
    }, 3000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-20 pb-24 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* 헤더 섹션 */}
          <div className="mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              홈으로 돌아가기
            </Link>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-serif text-4xl md:text-5xl tracking-tight text-foreground">
                  채용정보
                </h1>
                <p className="text-muted-foreground mt-2">
                  MAISON과 함께 성장할 인재를 찾습니다
                </p>
              </div>
            </div>
          </div>

          {/* 안내 섹션 */}
          <div className="bg-card border border-border rounded-2xl p-8 mb-12">
            <h2 className="font-serif text-2xl mb-4 text-foreground">채용 안내</h2>
            <div className="space-y-3 text-muted-foreground leading-relaxed">
              <p>
                MAISON은 패션 산업의 미래를 만들어갈 열정적인 인재를 찾고 있습니다.
                아래 양식을 작성하여 필요한 MD 자격요건을 등록해주세요.
              </p>
              <p>
                제출된 자격요건은 검토 후 채용 공고에 반영됩니다.
              </p>
            </div>
          </div>

          {/* 자격요건 입력 폼 */}
          <div className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-serif text-2xl mb-6 text-foreground">MD 자격요건 등록</h2>
            
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-green-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">제출 완료</h3>
                <p className="text-muted-foreground">
                  자격요건이 성공적으로 등록되었습니다.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium mb-2 text-foreground">
                    채용 포지션 제목 *
                  </label>
                  <Input
                    id="title"
                    type="text"
                    placeholder="예: 시니어 MD, 주니어 MD, 패션 MD 등"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="requirements" className="block text-sm font-medium mb-2 text-foreground">
                    자격요건 *
                  </label>
                  <Textarea
                    id="requirements"
                    placeholder="예:&#10;- 패션 관련 학사 학위 또는 동등한 경력&#10;- 3년 이상의 MD 경력&#10;- 트렌드 분석 및 상품 기획 능력&#10;- 협상 및 커뮤니케이션 능력&#10;- 영어 회화 가능자 우대"
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    required
                    rows={12}
                    className="w-full font-mono text-sm"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    마크다운 형식으로 작성하거나, 간단한 목록 형태로 작성해주세요.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <Button type="submit" className="flex-1">
                    자격요건 등록하기
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFormData({ title: "", requirements: "" })}
                  >
                    초기화
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* 등록된 자격요건 예시 (선택사항) */}
          <div className="mt-12 bg-card border border-border rounded-2xl p-8">
            <h2 className="font-serif text-2xl mb-6 text-foreground">등록된 채용 공고</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6 py-4">
                <h3 className="font-semibold text-lg mb-3 text-foreground">시니어 MD</h3>
                <div className="text-muted-foreground space-y-2">
                  <p className="font-medium text-foreground">자격요건:</p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>패션 관련 학사 학위 또는 동등한 경력</li>
                    <li>5년 이상의 MD 경력</li>
                    <li>트렌드 분석 및 상품 기획 능력</li>
                    <li>협상 및 커뮤니케이션 능력</li>
                    <li>영어 회화 가능자 우대</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
