import {Label} from "@/components/ui/label.tsx";
import type {Control, FieldPathValue, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";

export interface RHFCheckboxProps<TFieldValues extends FieldValues = FieldValues> {
    control: Control<TFieldValues>;
    id: Path<TFieldValues> | string;
    errors?: any;
    label?: string;
    description?: string;
    helperText?: string;
    defaultValue?: boolean;
}

export function RHFCheckbox<TFieldValues extends FieldValues = FieldValues>(props: RHFCheckboxProps<TFieldValues>) {
    const {id, control, errors = {}, label = "", description = "", helperText, defaultValue = false} = props;

    if (!id || !control) return <div className="bg-destructive text-black">RHFCheckbox için id ve control
        gereklidir.</div>;

    const helperId = `${String(id)}-helper`;
    const errorId = `${String(id)}-error`;

    return (
        <div className="flex items-start gap-2">
            <Controller<TFieldValues, Path<TFieldValues>>
                name={id as any}
                control={control}
                defaultValue={defaultValue as any}
                render={({field}) => (
                    <input
                        id={String(id)}
                        type="checkbox"
                        className="peer mt-1 h-4 w-4 rounded border-input bg-background text-primary focus-visible:ring-ring"
                        checked={!!field.value}
                        onChange={(e) => field.onChange(e.target.checked as FieldPathValue<TFieldValues, Path<TFieldValues>>)}
                        aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
                        aria-invalid={!!errors?.[id as any]}
                    />
                )}
            />

            <div className="flex-1">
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
