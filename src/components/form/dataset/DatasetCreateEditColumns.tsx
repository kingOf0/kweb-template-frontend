import {Card} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Dialog, DialogContent, DialogTitle, DialogTrigger} from "@/components/ui/dialog.tsx";
import {useCallback, useEffect, useMemo} from "react";
import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import type {CellStyleFormValue, ColumnFormValue} from "./types.ts";
import {withForm} from "@/hooks/form/useAppForm.ts";
import {datasetFormOptions} from "./datasetFormOptions.ts";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {DataVariableTypeOptions} from "@/hooks/api/types/dataset/DataVariableType";

interface CategoricalDialogContentProps {
    field: ColumnFormValue;
    fieldIndex: number;
    rows: string[][];
    cellStyles: CellStyleFormValue[];
    onCellStylesChange: (newStyles: CellStyleFormValue[]) => void;
}

function CategoricalDialogContent({
                                      field,
                                      fieldIndex,
                                      rows,
                                      cellStyles,
                                      onCellStylesChange
                                  }: CategoricalDialogContentProps) {
    // Get unique values from this column
    const thisRows = useMemo(() => {
        const result = [...new Set(rows.map((row: string[]) => row[fieldIndex]))];
        return result.filter((value: string) => value !== undefined && value !== null && value !== '');
    }, [rows, fieldIndex]);

    // Sync cell styles with unique values
    useEffect(() => {
        const existingCellNames = cellStyles.map((cs: CellStyleFormValue) => cs.cellName);
        const missingCellNames = thisRows.filter((value: string) => !existingCellNames.includes(value));

        if (missingCellNames.length > 0) {
            const newCellStyles: CellStyleFormValue[] = [
                ...cellStyles,
                ...missingCellNames.map((name: string, idx: number) => ({
                    id: undefined,
                    orderIndex: cellStyles.length + idx,
                    cellName: name,
                    formattedName: name,
                }))
            ];
            onCellStylesChange(newCellStyles);
            return;
        }

        // Remove cell styles that no longer exist in rows
        const validCellStyles = cellStyles.filter((cs: CellStyleFormValue) => thisRows.includes(cs.cellName));
        if (validCellStyles.length !== cellStyles.length) {
            onCellStylesChange(validCellStyles);
        }
    }, [thisRows, cellStyles, onCellStylesChange]);

    const updateCellStyle = useCallback((cellStyleIndex: number, key: keyof CellStyleFormValue, value: string | number | undefined) => {
        const newCellStyles = [...cellStyles];
        newCellStyles[cellStyleIndex] = {
            ...newCellStyles[cellStyleIndex],
            [key]: value
        };
        onCellStylesChange(newCellStyles);
    }, [cellStyles, onCellStylesChange]);

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button type="button" variant="default" size="sm">
                    Değerleri Düzenle ({thisRows.length})
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>
                    Değerleri Düzenle - {field.name}
                </DialogTitle>
                <div className="space-y-4">
                    <div className="space-y-2 max-h-100 overflow-y-auto">
                        {cellStyles.map((cellStyleItem: CellStyleFormValue, cellStyleIndex: number) => (
                            <Card key={cellStyleItem.cellName + cellStyleIndex} className="p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-semibold">{cellStyleItem.formattedName || cellStyleItem.cellName}</h4>
                                        <div className="grid grid-cols-2 gap-4 mt-2">
                                            <div>
                                                <Label htmlFor={`cellName-${fieldIndex}-${cellStyleIndex}`}>Değer
                                                    Kodu</Label>
                                                <Input
                                                    id={`cellName-${fieldIndex}-${cellStyleIndex}`}
                                                    value={cellStyleItem.cellName}
                                                    onChange={(e) => updateCellStyle(cellStyleIndex, 'cellName', e.target.value)}
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor={`formattedName-${fieldIndex}-${cellStyleIndex}`}>Değer
                                                    Etiketi</Label>
                                                <Input
                                                    id={`formattedName-${fieldIndex}-${cellStyleIndex}`}
                                                    value={cellStyleItem.formattedName}
                                                    onChange={(e) => updateCellStyle(cellStyleIndex, 'formattedName', e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export const DatasetCreateEditColumns = withForm({
    ...datasetFormOptions,
    render: function Render({form}) {
        return (
            <form.Field name="columns">
                {(columnsField) => {
                    const columns = columnsField.state.value || [];

                    const appendColumn = () => {
                        const newColumn: ColumnFormValue = {
                            name: 'Yeni Kolon',
                            label: 'Yeni Kolon Etiketi',
                            type: 'NUMERIC',
                        };
                        columnsField.handleChange([...columns, newColumn]);
                    };

                    const removeColumn = (index: number) => {
                        const newColumns = columns.filter((_: ColumnFormValue, i: number) => i !== index);
                        columnsField.handleChange(newColumns);
                    };

                    return (
                        <div className="p-4">
                            <div className="space-y-2">
                                <form.Field
                                    name={"columns"}
                                    mode={"array"}
                                    children={(fieldColumns) => <>
                                        {columns.map((column: ColumnFormValue, index: number) => (
                                            <form.Field key={index} name={`columns[${index}]`}>
                                                {(columnField) => {
                                                    const columnValue = columnField.state.value;
                                                    const fieldType = columnValue?.type || 'NUMERIC';
                                                    const columnName = columnValue?.name || '.';

                                                    console.log("Rendering column:", index, columnValue);

                                                    //ID GÜNCELLENMEYECEK! ID BACKEND OLUŞTURUYO
                                                    //NAME VE LABEL GÜNCELLENEBİLİR.
                                                    //KULLANICI ID'Yİ GÖRMEYECEK
                                                    return (
                                                        <Card className="p-4">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex-1">
                                                                    <h4 className="font-semibold">
                                                                        {columnName}
                                                                    </h4>
                                                                    <div className="grid grid-cols-3 gap-4 mt-2">
                                                                        <div>
                                                                            <form.Field
                                                                                name={`columns[${index}].id`}
                                                                                children={(idField) => (<>
                                                                                    <Label
                                                                                        htmlFor={`column-id-${index}`}>
                                                                                        Değişken Kodu
                                                                                    </Label>
                                                                                    <Input
                                                                                        id={`column-id-${index}`}
                                                                                        value={idField.state.value !== undefined ? idField.state.value.toString() : ''}
                                                                                        onChange={(e) => idField.handleChange(e.target.value)}
                                                                                    />

                                                                                </>)}

                                                                            />
                                                                        </div>
                                                                        <div>
                                                                            <form.Field
                                                                                name={`columns[${index}].label`}
                                                                                children={(labelField) => (
                                                                                    <>
                                                                                        <Label
                                                                                            htmlFor={`column-name-${index}`}>Değişken
                                                                                            Etiketi</Label>

                                                                                        <Input
                                                                                            className="mt-2"
                                                                                            placeholder="Etiket"
                                                                                            value={labelField.state.value || ''}
                                                                                            onChange={(e) => labelField.handleChange(e.target.value)}
                                                                                        />
                                                                                    </>
                                                                                )}
                                                                            />
                                                                        </div>
                                                                        <div>
                                                                            <form.Field
                                                                                name={`columns[${index}].type`}
                                                                                children={(typeField) => (
                                                                                    <>
                                                                                        <Label
                                                                                            htmlFor={`column-type-${index}`}>Değişken
                                                                                            Türünü Seçiniz</Label>
                                                                                        <Select
                                                                                            value={typeField.state.value || ''}
                                                                                            onValueChange={(value) => typeField.handleChange(value)}
                                                                                        >
                                                                                            <SelectTrigger
                                                                                                className="w-full">
                                                                                                <SelectValue
                                                                                                    placeholder="Seçiniz"/>
                                                                                            </SelectTrigger>
                                                                                            <SelectContent>
                                                                                                {Object.entries(DataVariableTypeOptions).map(([value, label]) => (
                                                                                                    <SelectItem
                                                                                                        key={value}
                                                                                                        value={value}>
                                                                                                        {label}
                                                                                                    </SelectItem>
                                                                                                ))}
                                                                                            </SelectContent>
                                                                                        </Select>
                                                                                    </>
                                                                                )}
                                                                            />
                                                                        </div>
                                                                        {(fieldType === 'NOMINAL' || fieldType === 'ORDINAL') && columnValue && (
                                                                            <div>
                                                                                <form.Field name="rows">
                                                                                    {(rowsField) => (
                                                                                        <form.Field
                                                                                            name={`columns[${index}].cellStyles`}>
                                                                                            {(cellStylesField) => {
                                                                                                const rows = rowsField.state.value || [];
                                                                                                const cellStyles = cellStylesField.state.value || [];

                                                                                                return (
                                                                                                    <CategoricalDialogContent
                                                                                                        field={columnValue}
                                                                                                        fieldIndex={index}
                                                                                                        rows={rows}
                                                                                                        cellStyles={cellStyles}
                                                                                                        onCellStylesChange={(newStyles) => cellStylesField.handleChange(newStyles)}
                                                                                                    />
                                                                                                );
                                                                                            }}
                                                                                        </form.Field>
                                                                                    )}
                                                                                </form.Field>
                                                                            </div>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                                <Button type="button" variant="destructive" size="sm"
                                                                        onClick={() => removeColumn(index)}>
                                                                    Sil
                                                                </Button>
                                                            </div>
                                                        </Card>
                                                    );
                                                }}
                                            </form.Field>
                                        ))}
                                    </>}
                                />
                            </div>
                            <Button
                                className="mt-4"
                                type="button"
                                onClick={appendColumn}
                            >
                                Yeni Değişken Ekle
                            </Button>
                        </div>
                    );
                }}
            </form.Field>
        );
    }
});
