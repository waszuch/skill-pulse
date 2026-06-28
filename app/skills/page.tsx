"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SkillCard } from "@/components/skill-card";
import { SkillDialog } from "@/components/skill-dialog";
import { LoadingSpinner } from "@/components/loading-spinner";
import { DeleteConfirmDialog } from "@/components/delete-confirm-dialog";
import type { SkillFormData } from "@/lib/schemas";
import type { Id } from "@/convex/_generated/dataModel";
import { Plus } from "lucide-react";

export default function SkillsPage() {
  const skills = useQuery(api.skills.getSkills);
  const createSkill = useMutation(api.skills.createSkill);
  const updateSkill = useMutation(api.skills.updateSkill);
  const deleteSkill = useMutation(api.skills.deleteSkill);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<{
    id: Id<"skills">;
    name: string;
    level: number;
    tags: string[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [deletingSkillId, setDeletingSkillId] = useState<Id<"skills"> | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleOpenDialog = () => {
    setEditingSkill(null);
    setDialogOpen(true);
  };

  const handleEdit = (id: Id<"skills">) => {
    const skill = skills?.find((s) => s._id === id);
    if (skill) {
      setEditingSkill({
        id: skill._id,
        name: skill.name,
        level: skill.level,
        tags: skill.tags,
      });
      setDialogOpen(true);
    }
  };

  const handleDelete = async (id: Id<"skills">) => {
    setDeletingSkillId(id);
  };

  const handleConfirmDelete = async () => {
    if (!deletingSkillId) return;

    setIsDeleting(true);
    try {
      await deleteSkill({ id: deletingSkillId });
      setDeletingSkillId(null);
    } catch (error) {
      console.error("Nie udało się usunąć umiejętności:", error);
      alert("Nie udało się usunąć umiejętności. Spróbuj ponownie.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmit = async (data: SkillFormData) => {
    setIsLoading(true);
    try {
      if (editingSkill) {
        await updateSkill({
          id: editingSkill.id,
          name: data.name,
          level: data.level,
          tags: data.tags,
        });
      } else {
        await createSkill({
          name: data.name,
          level: data.level,
          tags: data.tags,
        });
      }
    } catch (error) {
      console.error("Nie udało się zapisać umiejętności:", error);
      alert("Nie udało się zapisać umiejętności. Spróbuj ponownie.");
    } finally {
      setIsLoading(false);
    }
  };

  if (skills === undefined) {
    return (
      <div className="container py-10">
        <LoadingSpinner />
      </div>
    );
  }

  const deletingSkill = skills.find((skill) => skill._id === deletingSkillId);

  return (
    <div className="container py-10">
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Umiejętności</h1>
            <p className="text-muted-foreground mt-2">
              Zarządzaj umiejętnościami technicznymi i śledź postępy
            </p>
          </div>
          <Button onClick={handleOpenDialog}>
            <Plus className="mr-2 h-4 w-4" />
            Dodaj umiejętność
          </Button>
        </div>

        {skills.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Brak umiejętności</CardTitle>
              <CardDescription>
                Dodaj pierwszą umiejętność, aby zacząć śledzić postępy
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleOpenDialog}>Dodaj pierwszą umiejętność</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <SkillCard
                key={skill._id}
                id={skill._id}
                name={skill.name}
                level={skill.level}
                tags={skill.tags}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <SkillDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          initialData={editingSkill || undefined}
          onSubmit={handleSubmit}
          isLoading={isLoading}
        />
        <DeleteConfirmDialog
          open={deletingSkillId !== null}
          onOpenChange={(open) => {
            if (!open) setDeletingSkillId(null);
          }}
          title="Usunąć umiejętność?"
          description={`Ta akcja jest nieodwracalna. ${
            deletingSkill ? `Umiejętność "${deletingSkill.name}"` : "Wybrana umiejętność"
          } zostanie trwale usunięta z Twojej listy.`}
          isLoading={isDeleting}
          onConfirm={handleConfirmDelete}
        />
      </div>
    </div>
  );
}
