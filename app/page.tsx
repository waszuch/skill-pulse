import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="flex-1 flex items-center justify-center bg-gradient-to-b from-primary/10 via-background to-accent/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-8 text-center">
            <Badge variant="secondary" className="px-4 py-1">
              🚀 Dla developerów
            </Badge>
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Zarządzaj umiejętnościami i projektami
                <span className="block text-primary mt-2">W jednym miejscu</span>
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground text-lg md:text-xl">
                SkillPulse pomaga śledzić umiejętności techniczne, porządkować projekty
                i obserwować rozwój na czytelnych dashboardach.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/sign-up">Zacznij za darmo</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features">Zobacz funkcje</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 bg-muted/30">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Wszystko, czego potrzebujesz
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
              Funkcje, które pomagają uporządkować i pokazać Twój rozwój jako developera
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-primary/20 bg-primary/5">
              <CardHeader>
                <div className="text-4xl mb-2">📚</div>
                <CardTitle>Zarządzanie umiejętnościami</CardTitle>
                <CardDescription>
                  Śledź umiejętności techniczne, oceniaj poziom 1-5 i porządkuj je tagami
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-chart-2/30 bg-chart-2/10">
              <CardHeader>
                <div className="text-4xl mb-2">🚀</div>
                <CardTitle>Portfolio projektów</CardTitle>
                <CardDescription>
                  Prezentuj projekty z opisami, technologiami i linkami do wersji live
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-chart-3/30 bg-chart-3/10">
              <CardHeader>
                <div className="text-4xl mb-2">📊</div>
                <CardTitle>Wizualny dashboard</CardTitle>
                <CardDescription>
                  Zobacz rozkład umiejętności i statystyki projektów na kolorowych wykresach
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-chart-4/30 bg-chart-4/10">
              <CardHeader>
                <div className="text-4xl mb-2">🔐</div>
                <CardTitle>Bezpieczne logowanie</CardTitle>
                <CardDescription>
                  Oparte o Clerk, aby logowanie było bezpieczne i bezproblemowe
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-chart-5/30 bg-chart-5/10">
              <CardHeader>
                <div className="text-4xl mb-2">⚡</div>
                <CardTitle>Synchronizacja na żywo</CardTitle>
                <CardDescription>
                  Błyskawiczne aktualizacje dzięki backendowi Convex
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-accent/40 bg-accent/20">
              <CardHeader>
                <div className="text-4xl mb-2">🎨</div>
                <CardTitle>Nowoczesny interfejs</CardTitle>
                <CardDescription>
                  Estetyczny, responsywny widok z obsługą trybu ciemnego
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Zbudowane na nowoczesnym stacku
            </h2>
            <p className="text-muted-foreground text-lg">
              SkillPulse korzysta ze sprawdzonych technologii webowych:
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-4">
              <Badge variant="secondary">Next.js 15</Badge>
              <Badge variant="secondary">React 19</Badge>
              <Badge variant="secondary">TypeScript</Badge>
              <Badge variant="secondary">TailwindCSS</Badge>
              <Badge variant="secondary">shadcn/ui</Badge>
              <Badge variant="secondary">Convex</Badge>
              <Badge variant="secondary">Clerk</Badge>
              <Badge variant="secondary">TanStack Form</Badge>
              <Badge variant="secondary">Zod</Badge>
              <Badge variant="secondary">Recharts</Badge>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-6 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Gotowy na kolejny poziom?
            </h2>
            <p className="max-w-2xl text-lg opacity-90">
              Dołącz do developerów, którzy śledzą umiejętności i budują portfolio w SkillPulse
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link href="/sign-up">Rozpocznij</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
