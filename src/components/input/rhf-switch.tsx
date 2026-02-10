import {Label} from "@/components/ui/label.tsx";
import type {Control, FieldPathValue, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";

export interface RHFSwitchProps<TFieldValues extends FieldValues = FieldValues> {
  control: Control<TFieldValues>;
  id: Path<TFieldValues> | string;
  errors?: any;
  label?: string;
  description?: string;
  helperText?: string;
  defaultValue?: boolean;
}

export function RHFSwitch<TFieldValues extends FieldValues = FieldValues>(props: RHFSwitchProps<TFieldValues>) {
  const { id, control, errors = {}, label = "", description = "", helperText, defaultValue = false } = props;

  if (!id || !control) return <div className="bg-destructive text-black">RHFSwitch için id ve control gereklidir.</div>;

  const helperId = `${String(id)}-helper`;
  const errorId = `${String(id)}-error`;

  const SwitchVisual = ({ checked }: { checked: boolean }) => (
    <span
      className={[
        "inline-flex h-6 w-11 items-center rounded-full p-0.5 transition-colors",
        checked ? "bg-primary" : "bg-border",
      ].join(" ")}
    >
      <span
        className={[
          "inline-block h-5 w-5 transform rounded-full bg-background shadow-sm transition-transform",
          checked ? "translate-x-5" : "translate-x-0",
        ].join(" ")}
      />
    </span>
  );

  return (
    <div className="flex items-center gap-3">
      <Controller<TFieldValues, Path<TFieldValues>>
        name={id as any}
        control={control}
        defaultValue={defaultValue as any}
        render={({ field }) => (
          <div>
            <button
              type="button"
              onClick={() => field.onChange((!field.value) as FieldPathValue<TFieldValues, Path<TFieldValues>>)}
              aria-pressed={!!field.value}
              aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
              aria-invalid={!!errors?.[id as any]}
              className="flex items-center gap-2 rounded-md p-1"
            >
              <SwitchVisual checked={!!field.value} />
            </button>
          </div>
        )}
      />

      <div>
        {label && <Label htmlFor={String(id)} className="text-sm">{label}</Label>}
        {description && <div className="text-xs text-muted-foreground">{description}</div>}
        {helperText && <p id={helperId} className="text-xs text-muted-foreground mt-1">{helperText}</p>}
        {errors?.[id as any] && (
          <p id={errorId} className="text-sm text-red-600">{errors?.[id as any]?.message || "Hata"}</p>
        )}
      </div>
    </div>
  );
}
