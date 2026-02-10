import {Label} from "@/components/ui/label.tsx";
import type {Control, FieldPathValue, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";

export interface RHFRadioOption {
  label: string;
  value: string | number;
}

export interface RHFRadioGroupProps<TFieldValues extends FieldValues = FieldValues> {
  control: Control<TFieldValues>;
  id: Path<TFieldValues> | string;
  errors?: any;
  label?: string;
  options: RHFRadioOption[];
  defaultValue?: string | number;
  helperText?: string;
  isClearable?: boolean;
}

export function RHFRadioGroup<TFieldValues extends FieldValues = FieldValues>(props: RHFRadioGroupProps<TFieldValues>) {
  const { id, control, errors = {}, label = "", options = [], defaultValue = undefined, helperText, isClearable = false } = props;

  if (!id || !control) return <div className="bg-destructive text-black">RHFRadioGroup için id ve control gereklidir.</div>;

  const helperId = `${String(id)}-helper`;
  const errorId = `${String(id)}-error`;

  return (
    <div className="space-y-2">
      {label && <Label className="text-sm">{label}</Label>}
      {helperText && <p id={helperId} className="text-xs text-muted-foreground mt-1">{helperText}</p>}

      <Controller<TFieldValues, Path<TFieldValues>>
        name={id as any}
        control={control}
        defaultValue={defaultValue as any}
        render={({ field }) => (
          <div className="flex flex-col gap-2" role="radiogroup" aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)} aria-invalid={!!errors?.[id as any]}>
            {options.map((opt) => (
              <label key={String(opt.value)} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name={String(id)}
                  value={String(opt.value)}
                  checked={String(field.value) === String(opt.value)}
                  onChange={() => field.onChange(opt.value as FieldPathValue<TFieldValues, Path<TFieldValues>>)}
                  className="h-4 w-4 rounded border-input bg-background"
                />
                <span className="text-sm">{opt.label}</span>
              </label>
            ))}

            {isClearable && field.value !== undefined && field.value !== null && (
              <button
                type="button"
                className="text-sm text-muted-foreground rounded px-2 py-1 hover:bg-muted/50"
                onClick={() => field.onChange(undefined as unknown as FieldPathValue<TFieldValues, Path<TFieldValues>>)}
                aria-label={`Clear ${String(id)}`}
              >
                Temizle
              </button>
            )}
          </div>
        )}
      />

      {errors?.[id as any] && (
        <p id={errorId} className="text-sm text-red-600">{errors?.[id as any]?.message || "Hata"}</p>
      )}
    </div>
  );
}
