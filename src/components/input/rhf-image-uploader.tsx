import {Label} from "@/components/ui/label.tsx";
import {Button} from "@/components/ui/button.tsx";
import type {Control, FieldPathValue, FieldValues, Path} from "react-hook-form";
import {Controller} from "react-hook-form";
import {Dialog, DialogTrigger} from "@/components/ui/dialog.tsx";
import {ImageUploaderDialog} from "@/components/common/image-uploader-dialog.tsx";

export interface RHFImageUploaderProps<TFieldValues extends FieldValues = FieldValues> {
    control: Control<TFieldValues>;
    id: Path<TFieldValues> | string;
    errors?: any;
    label?: string;
    helperText?: string;
    multiple?: boolean;
    defaultValue?: number[];
}

export function RHFImageUploader<TFieldValues extends FieldValues = FieldValues>(props: RHFImageUploaderProps<TFieldValues>) {
    const {id, control, errors = {}, label = "", helperText, multiple = true, defaultValue = []} = props;

    if (!id || !control) return <div className="bg-destructive text-black">RHFImageUploader için id ve control
        gereklidir.</div>;

    const helperId = `${String(id)}-helper`;
    const errorId = `${String(id)}-error`;

    return (
        <Controller<TFieldValues, Path<TFieldValues>>
            name={id as any}
            control={control}
            defaultValue={defaultValue as any}
            render={({field}) => {
                const vals = (field.value as number[] | undefined) ?? [];
                return (
                    <div className="space-y-2">
                        {label && <Label className="text-sm">{label}</Label>}
                        {helperText && (
                            <p id={helperId} className="text-xs text-muted-foreground mt-1">{helperText}</p>
                        )}

                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2" aria-hidden>
                                {vals.slice(0, 5).map((imgId: number) => (
                                    <div key={imgId}
                                         className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground ring-2 ring-background">
                                        <span className="truncate">#{imgId}</span>
                                    </div>
                                ))}
                                {vals.length > 5 && (
                                    <div
                                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground ring-2 ring-background">
                                        +{vals.length - 5}
                                    </div>
                                )}
                            </div>

                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm">Resimleri Yönet</Button>
                                </DialogTrigger>
                                <ImageUploaderDialog
                                    initialValues={vals || []}
                                    multiple={multiple}
                                    onSave={(ids) => {
                                        field.onChange(ids as FieldPathValue<TFieldValues, Path<TFieldValues>>);
                                    }}
                                />
                            </Dialog>
                        </div>

                        {errors?.[id as any] && (
                            <p id={errorId}
                               className="text-sm text-red-600">{errors?.[id as any]?.message || "Hata"}</p>
                        )}
                    </div>
                );
            }}
        />
    );
}
