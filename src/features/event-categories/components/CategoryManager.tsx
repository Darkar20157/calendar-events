import { zodResolver } from "@hookform/resolvers/zod";
import { Pencil, Tags, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CATEGORY_COLORS } from "@/app/config/app.config";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Field, Input } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/state";
import {
  useCategories,
  useDeleteCategory,
  useSaveCategory,
} from "../hooks/useCategories";
import { categorySchema } from "../schemas/category.schema";
import type { CategoryInput, EventCategory } from "../types";

const EMPTY: CategoryInput = { name: "", color: CATEGORY_COLORS[0] };

export function CategoryManager() {
  const { data, isPending, isError } = useCategories();
  const save = useSaveCategory();
  const remove = useDeleteCategory();
  const [editing, setEditing] = useState<EventCategory | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
    defaultValues: EMPTY,
  });

  const startEdit = (category: EventCategory | null) => {
    setEditing(category);
    reset(category ? { name: category.name, color: category.color } : EMPTY);
  };
  const submit = handleSubmit((input) =>
    save.mutate(
      { id: editing?.id, input },
      { onSuccess: () => startEdit(null) },
    ),
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 md:items-start">
      <form
        onSubmit={submit}
        noValidate
        className="space-y-4 rounded-3xl border bg-surface p-5"
      >
        <h2 className="text-xl font-bold">
          {editing ? `Editar "${editing.name}"` : "Nuevo tipo de evento"}
        </h2>
        <Field label="Nombre" error={errors.name?.message}>
          {(p) => (
            <Input {...p} {...register("name")} placeholder="Baloncesto" />
          )}
        </Field>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">
            Color en el calendario
          </legend>
          <div className="flex flex-wrap gap-3">
            {CATEGORY_COLORS.map((color, i) => (
              <input
                key={color}
                type="radio"
                value={color}
                {...register("color")}
                aria-label={`Color ${i + 1}`}
                style={{ background: color }}
                className="size-9 cursor-pointer appearance-none rounded-full checked:ring-4 checked:ring-foreground/60"
              />
            ))}
          </div>
        </fieldset>
        <div className="flex gap-2">
          <Button type="submit" loading={save.isPending}>
            {editing ? "Guardar cambios" : "Crear tipo"}
          </Button>
          {editing && (
            <Button variant="outline" onClick={() => startEdit(null)}>
              Cancelar
            </Button>
          )}
        </div>
      </form>

      {isPending ? (
        <Skeleton className="h-60" />
      ) : isError ? (
        <p role="alert" className="text-danger">
          No pudimos cargar los tipos.
        </p>
      ) : data.length === 0 ? (
        <EmptyState
          icon={Tags}
          title="No hay tipos de evento"
          description="Crea el primero para poder publicar planes."
        />
      ) : (
        <ul className="divide-y rounded-3xl border bg-surface">
          {data.map((c) => (
            <li key={c.id} className="flex items-center gap-3 px-4 py-2">
              <span
                className="size-4 rounded-full"
                style={{ background: c.color }}
                aria-hidden
              />
              <span className="flex-1 font-semibold">{c.name}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => startEdit(c)}
                aria-label={`Editar ${c.name}`}
              >
                <Pencil aria-hidden />
              </Button>
              <ConfirmDialog
                title="Eliminar tipo de evento"
                description={`Se eliminará "${c.name}". Solo es posible si ningún plan lo usa.`}
                confirmLabel="Eliminar"
                onConfirm={() =>
                  remove.mutate(c.id, {
                    onSuccess: () => editing?.id === c.id && startEdit(null),
                  })
                }
                trigger={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Eliminar ${c.name}`}
                  >
                    <Trash2 aria-hidden />
                  </Button>
                }
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
