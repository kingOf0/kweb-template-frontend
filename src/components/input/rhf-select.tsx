import {Label} from "@/components/ui/label.tsx";
import type {Control, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select.tsx";
import {CheckIcon} from "lucide-react";
import {cn} from "@/lib/utils.ts";

export interface RHFSelectProps<T, TFieldValues extends FieldValues = FieldValues> {
    control: Control<TFieldValues>;
    errors?: any;
    options: T[];
    id: Path<TFieldValues>; // field name (and html id) — enforce typed field name
    isMultiple?: boolean;
    label: string;
    helperText?: string;
    triggerLabel?: string;
    selectLabel?: string;
    isClearable?: boolean;
    type?: "number" | "string";
    getOptionKey?: (item: T) => string | number;
    getOptionLabel?: (item: T) => string;
    getOptionValue?: (item: T) => string | number;

    triggerClassName?: string;
}

function valueFormatter(value: any, type: "number" | "string") {
    if (type === "number") {
        return value !== undefined && value !== null && value !== "" ? Number(value) : undefined;
    }
    return value;
}

export function RHFSelect<T, TFieldValues extends FieldValues = FieldValues>(props: RHFSelectProps<T, TFieldValues>) {
    const {
        id,
        control,
        errors = {},
        options = [],
        label = "",
        isMultiple = false,
        helperText,
        triggerLabel = "Seçim için tıklayın",
        selectLabel = "Seçiniz",
        isClearable = false,
        type = "string",
        getOptionKey = (item) => (item as any).value,
        getOptionLabel = (item) => String((item as any).label),
        getOptionValue = (item) => (item as any).value,
        triggerClassName,
    } = props;

    const missing = [!id, !control];
    if (missing.some((item) => item)) {
        return <div className={"bg-destructive text-black"}>
            RHFSelect bileşeni için "{id ? "" : "id, "} {control ? "" : "control, "} propsları gereklidir.
        </div>
    }

    const helperId = `${String(id)}-helper`;
    const errorId = `${String(id)}-error`;

    return (<>
        <Label htmlFor={String(id)} className="text-sm">{label}</Label>
        {helperText && (
            <p id={helperId} className="text-xs text-muted-foreground mt-1">{helperText}</p>
        )}
        <Controller<TFieldValues, Path<TFieldValues>>
            name={id as any}
            control={control}
            render={({field}) => {
                const rawValue = field.value;

                if (!isMultiple) {
                    const selectedOption = options?.find((opt) => String(getOptionValue(opt)) === String(rawValue));
                    const selectedLabel = selectedOption ? getOptionLabel(selectedOption) : undefined;
                    return (
                        <div className="flex items-center gap-2">
                            <Select
                                onValueChange={(val) => field.onChange(valueFormatter(val, type) as any)}
                                value={rawValue !== undefined && rawValue !== null ? String(rawValue) : ""}
                            >
                                <SelectTrigger
                                    className={triggerClassName}
                                    aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
                                    aria-invalid={!!errors?.[id as any]}
                                >
                                    <div className="flex items-center gap-2 max-w-[280px]">
                                        {selectedLabel ? (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground truncate">
                                                {selectedLabel}
                                            </span>
                                        ) : (
                                            <SelectValue placeholder={triggerLabel}/>
                                        )}
                                    </div>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>{selectLabel}</SelectLabel>
                                        {options?.map((item) => (
                                            <SelectItem key={getOptionKey(item)} value={String(getOptionValue(item))}>
                                                {getOptionLabel(item)}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>

                            {isClearable && (rawValue !== undefined && rawValue !== null && rawValue !== "") && (
                                <button
                                    type="button"
                                    aria-label={`Clear ${String(id)}`}
                                    className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted/50"
                                    onClick={() => field.onChange((type === "number" ? undefined : "") as any)}
                                >
                                    Temizle
                                </button>
                            )}
                        </div>
                    );
                }

                // Multiple select: treat value as array
                const currentVals: string[] = Array.isArray(rawValue)
                    ? rawValue.map((v: any) => String(v))
                    : [];

                const toggleValue = (optVal: string | number) => {
                    const optStr = String(optVal);
                    const included = currentVals.includes(optStr);
                    let newValsStr: string[];
                    if (included) {
                        newValsStr = currentVals.filter((v) => v !== optStr);
                    } else {
                        newValsStr = [...currentVals, optStr];
                    }

                    // convert to number if needed
                    const final = type === "number" ? newValsStr.map((s) => Number(s)) : newValsStr;
                    field.onChange(final as any);
                };

                const selectedLabels = options
                    .filter((opt) => currentVals.includes(String(getOptionValue(opt))))
                    .map((opt) => getOptionLabel(opt));

                return (
                    <div className="flex items-center gap-2">
                        <Select
                            onValueChange={() => undefined}
                            value={""}
                        >
                            <SelectTrigger
                                className={triggerClassName}
                                aria-describedby={helperText ? helperId : (errors?.[id as any] ? errorId : undefined)}
                                aria-invalid={!!errors?.[id as any]}
                            >
                                <div className="flex items-center gap-2 max-w-[280px] overflow-hidden">
                                    {selectedLabels.length === 0 ? (
                                        <span className="text-muted-foreground text-sm truncate">{triggerLabel}</span>
                                    ) : (
                                        <div className="flex items-center gap-2 overflow-hidden">
                                            {selectedLabels.slice(0, 3).map((lbl, i) => (
                                                <span key={i}
                                                      className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                                    {lbl}
                                                </span>
                                            ))}
                                            {selectedLabels.length > 3 && (
                                                <span
                                                    className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">+{selectedLabels.length - 3}</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>{selectLabel}</SelectLabel>
                                    {options?.map((item) => {
                                        const optVal = getOptionValue(item);
                                        const optStr = String(optVal);
                                        const checked = currentVals.includes(optStr);
                                        return (
                                            <div
                                                key={getOptionKey(item)}
                                                className={"focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"}
                                                onClick={() => toggleValue(optVal)}
                                                role="option"
                                                aria-selected={checked}
                                            >
                                                <span className={cn("flex-1",
                                                    checked ? "font-medium border-foreground " : "font-normal"
                                                )}>{getOptionLabel(item)}</span>
                                                <span
                                                    className="absolute right-2 flex size-3.5 items-center justify-center">
                                                    {checked && <CheckIcon className="size-4"/>}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </SelectGroup>
                            </SelectContent>
                        </Select>

                        {isClearable && currentVals.length > 0 && (
                            <button
                                type="button"
                                aria-label={`Clear ${String(id)}`}
                                className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted/50"
                                onClick={() => field.onChange([] as any)}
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
    </>)
}