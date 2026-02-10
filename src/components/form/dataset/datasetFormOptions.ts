import {formOptions} from '@tanstack/react-form'
import {DATA_VARIABLE_TYPE} from "@/hooks/api/types/dataset/DataVariableType.ts";
import {z} from "zod";


export const zodScheme = z.object({
    id: z.string()
        .optional(),
    name: z.string()
        .min(1, {message: 'İsim gerekli'})
        .trim(),
    columns: z.array(z.object({
        id: z.number().optional(),
        name: z.string().min(1, {message: 'Kolon ismi gerekli'}).trim(),
        label: z.string().min(1, {message: 'Kolon etiketi gerekli'}).trim(),
        isEnabled: z.boolean().optional(),
        cellStyles: z.array(z.object({
            id: z.number().optional(),
            cellName: z.string().min(1, {message: 'Hücre ismi gerekli'}).trim(),
            formattedName: z.string().min(1, {message: 'Formatlanmış isim gerekli'}).trim(),
            orderIndex: z.number().optional(),
        })).optional(),
        type: z.enum(DATA_VARIABLE_TYPE),
    })).optional(),
    rows: z.array(z.array(z.string())).optional(),
    scaleId: z.number().optional(),
    scaleOffset: z.number().optional(),
})

export const datasetFormOptions = formOptions({
    defaultValues: {
        id: undefined,
        name: '',
        columns: [],
        rows: [],
        scaleId: undefined,
        scaleOffset: undefined,
    } as z.input<typeof zodScheme>,
    validators: {
        //onChange: zodScheme.partial(),
        onSubmit: zodScheme
    },
})
