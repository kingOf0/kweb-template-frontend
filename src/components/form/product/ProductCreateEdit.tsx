import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "sonner";
import {Card, CardContent} from "@/components/ui/card.tsx";
import {z} from "zod";
import {Button} from "@/components/ui/button.tsx";
import {useQuery} from "@tanstack/react-query";
import {useService} from "@/hooks/api/service/useService.ts";
import {queryKeys} from "@/hooks/api/queryKeys.ts";
import {PRODUCT_STATE, type ProductDto} from "@/hooks/api/types.ts";
import {useProductMutations} from "@/hooks/api/mutations/useProductMutations.ts";
import {RHFInput} from "@/components/input/rhf-input.tsx";
import {RHFTextarea} from "@/components/input/rhf-textarea.tsx";
import {RHFSelect} from "@/components/input/rhf-select.tsx";
import {RHFImageUploader} from "@/components/input/rhf-image-uploader.tsx";

export function ProductCreateEdit({initialValues}: { initialValues?: ProductDto }) {
    const {saveProduct} = useProductMutations();
    const {
        category: {
            getAllCategories
        }
    } = useService()

    const {data: categories} = useQuery({
        queryKey: queryKeys.category.all,
        queryFn: getAllCategories,
        refetchOnMount: true
    })

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';

    const schema = z.object({
        title: z
            .string()
            .min(1, {message: 'Başlık gerekli'})
            .trim(),
        subtitle: z
            .string()
            .trim()
            .optional(),
        description: z
            .string()
            .trim()
            .optional(),
        route: z
            .string()
            .trim()
            .optional(),
        stockCode: z //Paraşüt için eklendi
            .string()
            .trim()
            .optional(),
        state: z
            .enum(PRODUCT_STATE, {message: 'Geçersiz ürün durumu'}),
        price: z
            .number({message: 'Geçersiz fiyat'})
            .min(0, {message: 'Fiyat negatif olamaz'}),
        strikethroughPrice: z
            .number({message: 'Geçersiz üzeri çizili fiyat'})
            .min(0, {message: 'Üzeri çizili fiyat negatif olamaz'}),
        categoryId: z
            .number({message: 'Geçersiz kategori ID'})
            .optional(),
        images: z.array(z.number()).optional(),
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
            price: initialValues?.price || 0,
            strikethroughPrice: initialValues?.strikethroughPrice || 0,
            description: initialValues?.description || '',
            state: initialValues?.state || 'INACTIVE',
            images: initialValues?.images?.map(img => img.id) || [],
            stockCode: initialValues?.stockCode || '',
            route: initialValues?.route || '',
            categoryId: initialValues?.category?.id || undefined,
        }
    });


    type RawFormValues = z.input<typeof schema>

    function onValid(data: RawFormValues) {
        //todo: fix ts-ignore
        // @ts-ignore
        saveProduct.mutate({id: isEditMode ? id : undefined, ...data})
    }

    function onInvalid() {
        toast.error('Lütfen form hatalarını düzeltin');
    }

    const stateOptions = [
        {
            value: "ACTIVE",
            label: "Aktif"
        },
        {
            value: "INACTIVE",
            label: "Pasif"
        }
    ]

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
                            <RHFInput id="title" control={control} errors={errors} label="Ürün Başlığı"
                                      placeholder="Başlık girin" className="w-full"/>
                        </div>

                        <div className="space-y-1">
                            <RHFSelect
                                id={"state"}
                                control={control}
                                errors={errors}
                                options={stateOptions}
                                label={"Ürün Durumu"}
                                triggerLabel={"Durum seçin"}
                                selectLabel={"Durum"}

                            />
                        </div>

                        <div className="space-y-1">
                            <RHFInput id="price" control={control} errors={errors} label="Fiyat" type="number"
                                      valueAsNumber placeholder="0.00" className="w-full"/>
                        </div>

                        <div className="space-y-1">
                            <RHFInput id="strikethroughPrice" control={control} errors={errors}
                                      label="Üzeri Çizili Fiyat" type="number" valueAsNumber placeholder="0.00"
                                      className="w-full"/>
                        </div>

                        <div className="space-y-1">
                            <RHFInput id="subtitle" control={control} errors={errors} label="Alt Başlık"
                                      placeholder="Opsiyonel alt başlık" className="w-full"/>
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <RHFTextarea id="description" control={control} errors={errors} label="Açıklama"
                                         placeholder="Ürün açıklamasını girin"
                                         className="w-full min-h-[120px] resize-y"/>
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <RHFInput id="stockCode" control={control} errors={errors} label="Stok Kodu"
                                      placeholder="Stok kodu" className="w-full"/>
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <RHFInput id="route" control={control} errors={errors} label="Ürün Yolu (Route)"
                                      placeholder="örn: urun-adi" className="w-full"/>
                        </div>

                        <div className="space-y-1 md:col-span-2">
                            <RHFSelect
                                id={"categoryId"}
                                control={control}
                                errors={errors}
                                options={categories?.data?.map((item) => ({
                                    value: item.id,
                                    label: item.name
                                })) || []}
                                type={"number"}
                                label={"Kategori"}
                                triggerLabel={"Kategori Seçmek için tıklayın"}
                                selectLabel={"Kategori Seçiniz"}
                                helperText="Ürünün ait olduğu kategoriyi seçin"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <RHFImageUploader id="images" control={control} errors={errors} label="Ürün Resimleri"
                                              multiple/>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3">
                        <Button type="submit"
                                disabled={saveProduct.isPending || isSubmitting}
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
