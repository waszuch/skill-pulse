"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SkillLevelsChart } from "@/components/skill-levels-chart";
import { ProjectsTechChart } from "@/components/projects-tech-chart";
import { LoadingSpinner } from "@/components/loading-spinner";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user } = useUser();
  const skills = useQuery(api.skills.getSkills);
  const projects = useQuery(api.projects.getProjects);

  if (skills === undefined || projects === undefined) {
    return (
      <div className="container py-10">
        <LoadingSpinner />
      </div>
    );
  }

  const totalSkills = skills.length;
  const totalProjects = projects.length;
  const averageLevel =
    totalSkills > 0
      ? (skills.reduce((sum, skill) => sum + skill.level, 0) / totalSkills).toFixed(1)
      : "-";

  const allTags = skills.flatMap((skill) => skill.tags);
  const uniqueTags = new Set(allTags).size;

  return (
    <div className="container py-10">
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Witaj ponownie, {user?.firstName || "użytkowniku"}! 👋
          </h1>
          <p className="text-muted-foreground mt-2">
            Tu zobaczysz podsumowanie swoich umiejętności i projektów
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Umiejętności</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalSkills}</div>
              <p className="text-xs text-muted-foreground">Śledzone pozycje</p>
            </CardContent>
          </Card>

          <Card className="border-chart-2/30 bg-chart-2/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Projekty</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalProjects}</div>
              <p className="text-xs text-muted-foreground">W portfolio</p>
            </CardContent>
          </Card>

          <Card className="border-chart-3/30 bg-chart-3/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Średni poziom</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{averageLevel}</div>
              <p className="text-xs text-muted-foreground">
                {totalSkills === 0 ? "Brak umiejętności" : "W skali do 5.0"}
              </p>
            </CardContent>
          </Card>

          <Card className="border-chart-4/30 bg-chart-4/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unikalne tagi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{uniqueTags}</div>
              <p className="text-xs text-muted-foreground">Różne kategorie</p>
            </CardContent>
          </Card>
        </div>

        {totalSkills === 0 && totalProjects === 0 ? (
          <Card className="border-accent/40 bg-accent/20">
            <CardHeader>
              <CardTitle>Szybki start</CardTitle>
              <CardDescription>
                Dodaj pierwszą umiejętność albo projekt, żeby zbudować dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <Link href="/skills">Dodaj pierwszą umiejętność</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/projects">Dodaj pierwszy projekt</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {totalSkills > 0 && <SkillLevelsChart skills={skills} />}
            {totalProjects > 0 && <ProjectsTechChart projects={projects} />}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Szybkie akcje</CardTitle>
              <CardDescription>Zarządzaj umiejętnościami i projektami</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Button asChild>
                <Link href="/skills">Zarządzaj umiejętnościami</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/projects">Zarządzaj projektami</Link>
              </Button>
            </CardContent>
          </Card>

          {totalSkills > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Podsumowanie umiejętności</CardTitle>
                <CardDescription>Przekrój Twoich poziomów</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Najwyższy poziom:</span>
                  <span className="font-medium">
                    {Math.max(...skills.map((s) => s.level))} / 5
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Najniższy poziom:</span>
                  <span className="font-medium">
                    {Math.min(...skills.map((s) => s.level))} / 5
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Liczba tagów:</span>
                  <span className="font-medium">{allTags.length}</span>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
