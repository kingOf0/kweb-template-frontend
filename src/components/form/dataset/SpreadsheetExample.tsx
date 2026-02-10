/**
 * Basic Spreadsheet Implementation with TanStack Form and Zod
 *
 * This is a standalone example showing how to integrate react-spreadsheet
 * with TanStack Form and Zod validation.
 */

import {useForm} from "@tanstack/react-form";
import {Spreadsheet, type CellBase, type Matrix} from "react-spreadsheet";
import {z} from "zod";
import {Button} from "@/components/ui/button.tsx";
import {useState} from "react";

// Define Zod schema for validation
const spreadsheetSchema = z.object({
    name: z.string().min(1, "Name is required"),
    columns: z.array(z.string()).min(1, "At least one column is required"),
    rows: z.array(z.array(z.string())).min(1, "At least one row is required"),
});

// Helper function to convert rows to spreadsheet matrix
function rowsToMatrix(rows: string[][], columnCount: number): Matrix<CellBase> {
    return rows.map(row =>
        Array.from({length: columnCount}, (_, colIndex) => ({
            value: row[colIndex] ?? '',
        }))
    );
}

// Helper function to convert spreadsheet matrix to rows
function matrixToRows(matrix: Matrix<CellBase>): string[][] {
    return matrix.map(row =>
        row.map(cell => cell?.value ?? '')
    );
}

export function SpreadsheetExample() {
    const [newRowCount, setNewRowCount] = useState(1);

    const form = useForm({
        defaultValues: {
            name: "Sample Dataset",
            columns: ["Column 1", "Column 2", "Column 3"],
            rows: [
                ["A1", "B1", "C1"],
                ["A2", "B2", "C2"],
                ["A3", "B3", "C3"],
            ],
        },
        validators: {
            onChange: spreadsheetSchema,
            onSubmit: spreadsheetSchema,
        },
        onSubmit: async ({value}) => {
            console.log("Form submitted:", value);
            alert(`Submitted! Name: ${value.name}, Rows: ${value.rows.length}`);
        },
    });

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold">Spreadsheet with TanStack Form + Zod</h1>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    form.handleSubmit();
                }}
                className="space-y-4"
            >
                {/* Name Field */}
                <form.Field name="name">
                    {(field) => (
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Dataset Name
                            </label>
                            <input
                                type="text"
                                value={field.state.value}
                                onChange={(e) => field.handleChange(e.target.value)}
                                className="w-full px-3 py-2 border rounded-md"
                            />
                            {field.state.meta.errors && (
                                <div className="text-sm text-red-500 mt-1">
                                    {field.state.meta.errors.join(", ")}
                                </div>
                            )}
                        </div>
                    )}
                </form.Field>

                {/* Spreadsheet Field */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Data Grid
                    </label>

                    <form.Field name="columns">
                        {(columnsField) => (
                            <form.Field name="rows">
                                {(rowsField) => {
                                    const columns = columnsField.state.value;
                                    const rows = rowsField.state.value;

                                    // Convert rows to spreadsheet matrix format
                                    const data = rowsToMatrix(rows, columns.length);

                                    // Handle spreadsheet changes
                                    const handleChange = (newData: Matrix<CellBase>) => {
                                        const newRows = matrixToRows(newData);
                                        rowsField.handleChange(newRows);
                                    };

                                    // Add new rows
                                    const addRows = () => {
                                        if (newRowCount <= 0) return;
                                        const emptyRows = Array.from(
                                            {length: newRowCount},
                                            () => Array(columns.length).fill("")
                                        );
                                        rowsField.handleChange([...rows, ...emptyRows]);
                                        setNewRowCount(1);
                                    };

                                    return (
                                        <div className="space-y-2">
                                            <Spreadsheet
                                                data={data}
                                                onChange={handleChange}
                                                columnLabels={columns}
                                                darkMode
                                                className="w-full"
                                            />

                                            {/* Error display */}
                                            {rowsField.state.meta.errors && (
                                                <div className="text-sm text-red-500">
                                                    {rowsField.state.meta.errors.join(", ")}
                                                </div>
                                            )}

                                            {/* Add rows control */}
                                            <div className="flex gap-2 items-center">
                                                <input
                                                    type="number"
                                                    value={newRowCount}
                                                    onChange={(e) => setNewRowCount(Number(e.target.value))}
                                                    min={1}
                                                    className="px-3 py-2 border rounded-md w-24"
                                                />
                                                <Button
                                                    type="button"
                                                    onClick={addRows}
                                                    disabled={newRowCount <= 0}
                                                >
                                                    Add {newRowCount} Row(s)
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                }}
                            </form.Field>
                        )}
                    </form.Field>
                </div>

                {/* Submit Button */}
                <div className="flex gap-2">
                    <Button type="submit">
                        Submit
                    </Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => form.reset()}
                    >
                        Reset
                    </Button>
                </div>

                {/* Debug: Show current state */}
                <form.Subscribe selector={(state) => state.values}>
                    {(values) => (
                        <details className="mt-4">
                            <summary className="cursor-pointer font-medium">
                                Debug: Current Form State
                            </summary>
                            <pre className="mt-2 p-4 bg-gray-100 rounded-md overflow-auto text-xs">
                                {JSON.stringify(values, null, 2)}
                            </pre>
                        </details>
                    )}
                </form.Subscribe>
            </form>
        </div>
    );
}

