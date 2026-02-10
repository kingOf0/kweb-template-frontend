import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "sonner";
import {Card, CardContent} from "@/components/ui/card.tsx";
import {z} from "zod";
import {Button} from "@/components/ui/button.tsx";
import {useQuery} from "@tanstack/react-query";
import {useService} from "@/hooks/api/service/useService.ts";
import {queryKeys} from "@/hooks/api/queryKeys.ts";
import {type PopularProduct} from "@/hooks/api/types.ts";
import {RHFInput} from "@/components/input/rhf-input.tsx";
import {usePopularProductMutations} from "@/hooks/api/mutations/usePopularProductMutations.ts";
import {RHFSelect} from "@/components/input/rhf-select.tsx";

export function PopularProductCreateEdit({initialValues}: { initialValues?: PopularProduct }) {
    const {createPopularProduct, updatePopularProduct} = usePopularProductMutations();
    const {
        product: {
            getAllProducts
        }
    } = useService()

    const {data: products} = useQuery({
        queryKey: queryKeys.product.all,
        queryFn: getAllProducts,
        refetchOnMount: true
    })

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';

    const schema = z.object({
        title: z.string().min(1, 'Başlık zorunludur'),
        subtitle: z.string().min(1, 'Alt başlık zorunludur'),
        route: z.string().min(1, 'Ürün yolu zorunludur'),
        products: z.array(z.number()).min(1, 'En az bir ürün seçilmelidir'),
    })

    const {
        handleSubmit,
        control,
        formState: {errors, isSubmitting}
    } = useForm({
        resolver: zodResolver(schema),
        values: {
            title: initialValues?.title || '',
            subtitle: initialValues?.subtitle || '',
            route: initialValues?.route || '',
            products: initialValues?.products?.map((p) => p.id) || [],
        }
    });


    type RawFormValues = z.input<typeof schema>

    function onValid(data: RawFormValues) {
        if (isEditMode) {
            updatePopularProduct.mutate({id: id, ...data})
        } else {
            createPopularProduct.mutate(data)
        }
    }

    function onInvalid() {
        toast.error('Lütfen form hatalarını düzeltin');
    }

    return (<div>
        <Card className="shadow-sm">
            <CardContent>
                <form
                    onSubmit={handleSubmit(onValid, onInvalid)}
                    className="space-y-6"
                    noValidate
                >
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{isEditMode ? "Popüler Ürünü Düzenle" : "Yeni Popüler Ürün Ekle"}</h3>
                        <p className="text-sm text-muted-foreground">Bilgileri doldurun ve kaydedin</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <RHFInput id="title" control={control} errors={errors} label="Popüler Ürün Başlığı"
                                      placeholder="Başlık girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFInput id="subtitle" control={control} errors={errors} label="Popüler Ürün Alt Başlığı"
                                      placeholder="Alt başlık girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFInput id="route" control={control} errors={errors} label="Popüler Ürün Yolu (Route)"
                                      placeholder="Ürün linkini girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFSelect
                                id="products"
                                control={control}
                                errors={errors}
                                label={"Ürünler"}
                                triggerLabel={"Ürün Seçin"}
                                selectLabel={"Ürünler"}
                                options={products?.data?.map((product) => ({
                                    label: product.title || '(Adsız Ürün)',
                                    value: product.id,
                                })) || []}
                                isMultiple
                                type="number"
                                isClearable
                                triggerClassName={"w-full"}
                            />
                        </div>

                    </div>

                    <div className="flex items-center justify-end gap-3">
                        <Button type="submit"
                                disabled={createPopularProduct.isPending || updatePopularProduct.isPending || isSubmitting}
                                className="ml-auto"
                        >
                            Kaydet
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>

    </div>);
}
