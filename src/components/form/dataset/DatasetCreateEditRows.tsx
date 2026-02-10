import {Field, FieldLabel} from "@/components/ui/field.tsx";
import {ButtonGroup} from "@/components/ui/button-group.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {type CellBase, type Matrix, Spreadsheet} from "react-spreadsheet";
import type {ColumnFormValue,} from "./types.ts";
import {withForm} from "@/hooks/form/useAppForm.ts";
import {datasetFormOptions} from "./datasetFormOptions.ts";
import {useState} from "react";

function rowCreator({
                        rowCount,
                        columnLength,
                        rows,
                    }: {
    rowCount: number;
    columnLength: number;
    rows: string[][];
}): Matrix<CellBase> {
    return Array.from({length: rowCount}, (_, r) =>
        Array.from({length: columnLength}, (_, c) => ({
            value: rows[r]?.[c] ?? '',
        }))
    );
}

function matrixToRows(data: Matrix<CellBase>): string[][] {
    return data.map(row =>
        row.map(cell => cell?.value ?? '')
    );
}

export const DatasetCreateEditRows = withForm({
    ...datasetFormOptions,
    render: function Render({form}) {
        const [newRowCount, setNewRowCount] = useState<number>(0);
        return (
            <>
                <form.Field name="columns">
                    {(columnsField) => (
                        <form.Field name="rows">
                            {(rowsField) => {
                                const columns = (columnsField.state.value || []) as ColumnFormValue[];
                                const rows = (rowsField.state.value || []) as string[][];

                                // Create spreadsheet data from current form state
                                const data = rowCreator({
                                    rowCount: rows.length,
                                    columnLength: columns.length,
                                    rows
                                });

                                // When spreadsheet changes → update TanStack Form
                                const handleChange = (newData: Matrix<CellBase>) => {
                                    const newRows = matrixToRows(newData);
                                    rowsField.handleChange(newRows);
                                };

                                // Add new empty rows
                                const addNewRows = () => {
                                    if (newRowCount <= 0) return;

                                    const emptyRows = Array.from(
                                        {length: newRowCount},
                                        () => Array(columns.length).fill("")
                                    );

                                    rowsField.handleChange([...rows, ...emptyRows]);
                                    setNewRowCount(0);
                                };

                                return (
                                    <div className="space-y-4">
                                        <Spreadsheet
                                            data={data}
                                            onChange={handleChange}
                                            columnLabels={columns.map((c: ColumnFormValue) => c.name || c.label || '')}
                                            darkMode
                                            className="w-full"
                                        />

                                        {rowsField.state.meta.errors && rowsField.state.meta.errors.length > 0 && (
                                            <div className="text-sm text-red-500">
                                                {rowsField.state.meta.errors.join(', ')}
                                            </div>
                                        )}

                                        <Field>
                                            <FieldLabel htmlFor="input-button-group">Satır Sayısı</FieldLabel>
                                            <ButtonGroup>
                                                <Input
                                                    id="input-button-group"
                                                    type="number"
                                                    value={newRowCount}
                                                    onChange={(e) => setNewRowCount(Number(e.target.value))}
                                                    placeholder="Yeni satır sayısı"
                                                    min={0}
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    className="border"
                                                    onClick={addNewRows}
                                                    disabled={newRowCount <= 0}
                                                >
                                                    Satır Ekle
                                                </Button>
                                            </ButtonGroup>
                                        </Field>
                                    </div>
                                );
                            }}
                        </form.Field>
                    )}
                </form.Field>
            </>
        );
    }
})