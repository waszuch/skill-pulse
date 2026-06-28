import { z } from "zod";

export const skillSchema = z.object({
  name: z.string().min(1, "Nazwa umiejętności jest wymagana").max(50, "Nazwa musi mieć mniej niż 50 znaków"),
  level: z.number().min(1, "Poziom musi wynosić co najmniej 1").max(5, "Poziom może wynosić maksymalnie 5"),
  tags: z.array(z.string().min(1)).min(1, "Dodaj co najmniej jeden tag"),
});

export type SkillFormData = z.infer<typeof skillSchema>;

export const projectSchema = z.object({
  title: z.string().min(1, "Tytuł projektu jest wymagany").max(100, "Tytuł musi mieć mniej niż 100 znaków"),
  description: z.string().min(1, "Opis jest wymagany").max(1000, "Opis musi mieć mniej niż 1000 znaków"),
  techStack: z.array(z.string().min(1)).min(1, "Dodaj co najmniej jedną technologię"),
  link: z.union([z.string().url("Podaj poprawny adres URL"), z.literal("")]).optional(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

