import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "sonner";
import {Card, CardContent} from "@/components/ui/card.tsx";
import {z} from "zod";
import {Button} from "@/components/ui/button.tsx";
import {type Banner} from "@/hooks/api/types.ts";
import {RHFInput} from "@/components/input/rhf-input.tsx";
import {RHFImageUploader} from "@/components/input/rhf-image-uploader.tsx";
import {useBannerMutations} from "@/hooks/api/mutations/useBannerMutations.ts";

export function BannerCreateEdit({initialValues}: { initialValues?: Banner }) {
    const {
        createBanner: createMutation,
        updateBanner: updateMutation
    } = useBannerMutations();

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';

    const schema = z.object({
        route: z.string().min(1, 'Yönlendirme linki zorunludur'),
        image: z.array(z.number()).min(1, 'Resim zorunludur'),
    })

    const {
        handleSubmit,
        control,
        formState: {errors, isSubmitting}
    } = useForm({
        resolver: zodResolver(schema),
        values: {
            route: initialValues?.route || '',
            image: initialValues?.image?.id ? [initialValues.image.id] : [],
        }
    });


    type RawFormValues = z.input<typeof schema>

    function onValid(data: RawFormValues) {
        const payload = {
            id: isEditMode ? id : undefined,
            route: data.route,
            image: data.image[0] ? {id: data.image[0]} : undefined
        }

        console.log("DATA", payload);

        if (isEditMode) {
            updateMutation.mutate(payload)
        } else {
            createMutation.mutate(payload)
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
                        <h3 className="text-lg font-semibold">{isEditMode ? "Banner Düzenle" : "Yeni Banner Ekle"}</h3>
                        <p className="text-sm text-muted-foreground">Bilgileri doldurun ve kaydedin</p>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-1">
                            <RHFInput id="route" control={control} errors={errors} label="Banner Yolu (Route)"
                                      placeholder="Yönlendirme linkini girin" className="w-full"/>
                        </div>

                        <div className="space-y-2">
                            <RHFImageUploader id="image" control={control} errors={errors} label="Banner Resmi"
                                              multiple={false}/>
                        </div>
                    </div>

                    <div className="flex items-center justify-end gap-3">
                        <Button type="submit"
                                disabled={createMutation.isPending || updateMutation.isPending || isSubmitting}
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

