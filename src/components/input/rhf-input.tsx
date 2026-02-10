import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import type {Control, FieldPathValue, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";

export interface RHFInputProps<TFieldValues extends FieldValues = FieldValues> {
    control: Control<TFieldValues>;
    id: Path<TFieldValues>;
    errors?: any;
    label?: string;
    type?: React.ComponentProps<typeof Input>["type"];
    placeholder?: string;
    className?: string;
    defaultValue?: any;
    valueAsNumber?: boolean;
    helperText?: string;
    isClearable?: boolean;
}

export function RHFInput<TFieldValues extends FieldValues = FieldValues>(props: RHFInputProps<TFieldValues>) {
    const {
        id,
        control,
        errors = {},
        label = "",
        type = "text",
        placeholder = "",
        className = "",
        defaultValue = undefined,
        valueAsNumber = false,
        helperText,
        isClearable = false,
    } = props;

    if (!id || !control) {
        return <div className="bg-destructive text-black">RHFInput bileşeni için "id" ve "control" propsları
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
                render={({field}) => {
                    const value = field.value === undefined || field.value === null ? "" : String(field.value);

                    return (
                        <div className="flex items-center gap-2">
                            <Input
                                id={String(id)}
                                type={type}
                                placeholder={placeholder}
                                className={className}
                                value={value}
                                aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
                                aria-invalid={!!errors?.[id as any]}
                                onChange={(e: any) => {
                                    const raw = e?.target?.value;
                                    if ((valueAsNumber || type === "number") && raw !== "") {
                                        const num = Number(raw);
                                        field.onChange(Number.isNaN(num) ? raw : (num as FieldPathValue<TFieldValues, Path<TFieldValues>>));
                                    } else {
                                        field.onChange(raw as FieldPathValue<TFieldValues, Path<TFieldValues>>);
                                    }
                                }}
                            />

                            {isClearable && value !== "" && (
                                <button
                                    type="button"
                                    aria-label={`Clear ${String(id)}`}
                                    className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted/50"
                                    onClick={() => field.onChange((type === "number" ? undefined : "") as FieldPathValue<TFieldValues, Path<TFieldValues>>)}
                                >
                                    Temizle
                                </button>
                            )}
                        </div>
                    );
                }}
            />

            {errors?.[id as any] && (
                <p id={errorId} className="text-sm text-red-600 mt-1">{errors?.[id as any]?.message || "Hata"}</p>
            )}
        </div>
    );
}
