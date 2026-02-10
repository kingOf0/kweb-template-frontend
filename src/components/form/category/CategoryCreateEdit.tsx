import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "sonner";
import {Card, CardContent} from "@/components/ui/card.tsx";
import {z} from "zod";
import {Button} from "@/components/ui/button.tsx";
import {type ProductCategory} from "@/hooks/api/types.ts";
import {RHFInput} from "@/components/input/rhf-input.tsx";
import {useCategoryMutations} from "@/hooks/api/mutations/useCategoryMutations.ts";

export function CategoryCreateEdit({initialValues}: { initialValues?: ProductCategory }) {
    const {updateCategory, createCategory} = useCategoryMutations();

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';

    const schema = z.object({
        name: z.string().min(2, 'Kategori adı en az 2 karakter olmalıdır').max(100, 'Kategori adı en fazla 100 karakter olabilir'),
        subTitle: z.string().max(200, 'Alt başlık en fazla 200 karakter olabilir').optional().or(z.literal('')),
        description: z.string().max(1000, 'Açıklama en fazla 1000 karakter olabilir').optional().or(z.literal('')),
        route: z.string().min(2, 'Route en az 2 karakter olmalıdır').max(100, 'Route en fazla 100 karakter olabilir'),
        navIndex: z.number().min(0, 'Navigasyon indeksi en az 0 olabilir').optional(),
    })


    const {
        handleSubmit,
        control,
        formState: {errors, isSubmitting}
    } = useForm({
        resolver: zodResolver(schema),
        values: {
            name: initialValues?.name || '',
            subTitle: initialValues?.subTitle || '',
            description: initialValues?.description || '',
            route: initialValues?.route || '',
            navIndex: initialValues?.navIndex || 0,
        }
    });


    type RawFormValues = z.input<typeof schema>

    function onValid(data: RawFormValues) {
        if (isEditMode) {
            updateCategory.mutate({id: isEditMode ? id : undefined, ...data} as ProductCategory)
        } else {
            createCategory.mutate(data as ProductCategory)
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
                        <h3 className="text-lg font-semibold">{isEditMode ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</h3>
                        <p className="text-sm text-muted-foreground">Bilgileri doldurun ve kaydedin</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <RHFInput id="name" control={control} errors={errors} label="Ürün Başlığı"
                                      placeholder="Başlık girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFInput id="subTitle" control={control} errors={errors} label="Alt Başlık"
                                      placeholder="Alt başlık girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFInput id="route" control={control} errors={errors} label="Kategori Yolu (Route)"
                                      placeholder="Route girin" className="w-full"/>
                        </div>
                        <div className="space-y-1">
                            <RHFInput id="navIndex" control={control} errors={errors} label="Navigasyon İndeksi"
                                      type="number"
                                      placeholder="Navigasyon indeksi girin" className="w-full"/>
                        </div>
                        <div className="space-y-1 md:col-span-2">
                            <RHFInput id="description" control={control} errors={errors} label="Açıklama"
                                      placeholder="Açıklama girin" className="w-full"/>
                        </div>


                    </div>

                    <div className="flex items-center justify-end gap-3">
                        <Button type="submit"
                                disabled={createCategory.isPending || updateCategory.isPending || isSubmitting}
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
