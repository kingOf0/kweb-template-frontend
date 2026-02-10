import {Label} from "@/components/ui/label.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import type {Control, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";

export interface RHFTextareaProps<TFieldValues extends FieldValues = FieldValues> {
    control: Control<TFieldValues>;
    id: Path<TFieldValues>;
    errors?: any;
    label?: string;
    placeholder?: string;
    className?: string;
    defaultValue?: any;
    helperText?: string;
}

export function RHFTextarea<TFieldValues extends FieldValues = FieldValues>(props: RHFTextareaProps<TFieldValues>) {
    const {
        id,
        control,
        errors = {},
        label = "",
        placeholder = "",
        className = "",
        defaultValue = undefined,
        helperText
    } = props;

    if (!id || !control) {
        return <div className="bg-destructive text-black">RHFTextarea bileşeni için "id" ve "control" propsları
            gereklidir.</div>;
    }

    const helperId = `${String(id)}-helper`;
    const errorId = `${String(id)}-error`;

    return (
        <div>
            {label && <Label htmlFor={String(id)} className="text-sm">{label}</Label>}
            {helperText && (
                <p id={helperId} className="text-xs text-muted-foreground mt-1">{helperText}</p>
            )}
            <Controller<TFieldValues, Path<TFieldValues>>
                name={id as any}
                control={control}
                defaultValue={defaultValue as any}
                render={({field}) => (
                    <Textarea
                        id={String(id)}
                        {...field}
                        placeholder={placeholder}
                        className={className}
                        aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
                        aria-invalid={!!errors?.[id as any]}
                    />
                )}
            />
            {errors?.[id as any] && (
                <p id={errorId} className="text-sm text-red-600">{errors?.[id as any]?.message || "Hata"}</p>
            )}
        </div>
    );
}
