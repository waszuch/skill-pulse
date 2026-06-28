"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectForm } from "@/components/project-form";
import type { ProjectFormData } from "@/lib/schemas";
import type { Id } from "@/convex/_generated/dataModel";

interface ProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: {
    id: Id<"projects">;
    title: string;
    description: string;
    techStack: string[];
    link?: string;
  };
  onSubmit: (data: ProjectFormData) => Promise<void>;
  isLoading?: boolean;
}

export function ProjectDialog({
  open,
  onOpenChange,
  initialData,
  onSubmit,
  isLoading = false,
}: ProjectDialogProps) {
  const handleSubmit = async (data: ProjectFormData) => {
    await onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edytuj projekt" : "Dodaj nowy projekt"}</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Zaktualizuj informacje o projekcie."
              : "Dodaj projekt, aby pokazać go w portfolio."}
          </DialogDescription>
        </DialogHeader>
        <ProjectForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={() => onOpenChange(false)}
          isLoading={isLoading}
        />
      </DialogContent>
    </Dialog>
  );
}

