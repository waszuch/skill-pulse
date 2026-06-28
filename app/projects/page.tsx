"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { ProjectDialog } from "@/components/project-dialog";
import { LoadingSpinner } from "@/components/loading-spinner";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import type { ProjectFormData } from "@/lib/schemas";
import type { Id } from "@/convex/_generated/dataModel";
import { Plus } from "lucide-react";

export default function ProjectsPage() {
  const projects = useQuery(api.projects.getProjects);
  const createProject = useMutation(api.projects.createProject);
  const updateProject = useMutation(api.projects.updateProject);
  const deleteProject = useMutation(api.projects.deleteProject);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<{
    id: Id<"projects">;
    title: string;
    description: string;
    techStack: string[];
    link?: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState<Id<"projects"> | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleOpenDialog = () => {
    setEditingProject(null);
    setDialogOpen(true);
  };

  const handleEdit = (id: Id<"projects">) => {
    const project = projects?.find((p) => p._id === id);
    if (project) {
      setEditingProject({
        id: project._id,
        title: project.title,
        description: project.description,
        techStack: project.techStack,
        link: project.link,
      });
      setDialogOpen(true);
    }
  };

  const handleDelete = async (id: Id<"projects">) => {
    setDeletingProjectId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deletingProjectId) return;

    setIsDeleting(true);
    try {
      await deleteProject({ id: deletingProjectId });
      setDeletingProjectId(null);
    } catch (error) {
      console.error("Nie udało się usunąć projektu:", error);
      alert("Nie udało się usunąć projektu. Spróbuj ponownie.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmit = async (data: ProjectFormData) => {
    setIsLoading(true);
    try {
      if (editingProject) {
        await updateProject({
          id: editingProject.id,
          title: data.title,
          description: data.description,
          techStack: data.techStack,
          link: data.link,
        });
      } else {
        await createProject({
          title: data.title,
          description: data.description,
          techStack: data.techStack,
          link: data.link,
        });
      }
    } catch (error) {
      console.error("Nie udało się zapisać projektu:", error);
      alert("Nie udało się zapisać projektu. Spróbuj ponownie.");
    } finally {
      setIsLoading(false);
    }
  };

  if (projects === undefined) {
    return (
      <div className="container py-10">
        <LoadingSpinner />
      </div>
    );
  }

  const deletingProject = projects.find((project) => project._id === deletingProjectId);

  return (
    <div className="container py-10">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Projekty</h1>
            <p className="text-muted-foreground mt-2">
              Prezentuj portfolio i swoje osiągnięcia
            </p>
          </div>
          <Button onClick={handleOpenDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Dodaj projekt
          </Button>
        </div>

        {projects.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Brak projektów</CardTitle>
              <CardDescription>
                Dodaj pierwszy projekt, aby zacząć budować portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleOpenDialog}>Dodaj pierwszy projekt</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project._id}
                id={project._id}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                link={project.link}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <ProjectDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          initialData={editingProject || undefined}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <DeleteConfirmDialog
          open={deletingProjectId !== null}
          onOpenChange={(open) => {
            if (!open) setDeletingProjectId(null);
          }}
          title="Usunąć projekt?"
          description={`Ta akcja jest nieodwracalna. ${
            deletingProject ? `Projekt "${deletingProject.title}"` : "Wybrany projekt"
          } zostanie trwale usunięty z Twojego portfolio.`}
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
}
