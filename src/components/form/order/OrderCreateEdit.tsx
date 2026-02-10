import type {OrderResponseDTO} from "@/hooks/api/types.ts";

export function OrderCreateEdit({initialValues}: { initialValues?: OrderResponseDTO }) {
    return <>
        <div>Order Create/Edit Form</div>
        <pre>{JSON.stringify(initialValues, null, 2)}</pre>
    </>
}