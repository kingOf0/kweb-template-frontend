import type {DataVariableType} from "@/hooks/api/types/dataset/DataVariableType.ts";

// Cell Style form value type
export interface CellStyleFormValue {
    id?: number;
    cellName: string;
    formattedName: string;
    orderIndex?: number;
}

// Column form value type
export interface ColumnFormValue {
    id?: number;
    name: string;
    label: string;
    isEnabled?: boolean;
    type: DataVariableType;
    cellStyles?: CellStyleFormValue[];
}

// Dataset form values type
export interface DatasetFormValues {
    id?: number;
    name: string;
    columns: ColumnFormValue[];
    rows: string[][];
    scaleId?: number;
    scaleOffset?: number;
}

