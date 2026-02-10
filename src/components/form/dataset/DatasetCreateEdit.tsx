import {toast} from "sonner";
import {Card, CardContent} from "@/components/ui/card.tsx";
import {Button} from "@/components/ui/button.tsx";
import {useProductMutations} from "@/hooks/api/mutations/useProductMutations.ts";
import type {DatasetDTO} from "@/hooks/api/types/dataset/DatasetDTO.ts";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs.tsx";
import {datasetFormOptions} from "@/components/form/dataset/datasetFormOptions.ts";
import {DatasetCreateEditRows} from "@/components/form/dataset/DatasetCreateEditRows.tsx";
import {useAppForm} from "@/hooks/form/useAppForm.ts";
import {DatasetCreateEditColumns} from "@/components/form/dataset/DatasetCreateEditColumns.tsx";

export function DatasetCreateEdit({initialValues}: { initialValues?: DatasetDTO }) {
    const {saveProduct} = useProductMutations();

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';


    const form = useAppForm({
        ...datasetFormOptions,
        onSubmit: ({value}) => {
            //saveProduct.mutate({id: isEditMode ? id : undefined, ...value})
            console.log("Form gönderildi:", value);
        },
        onSubmitInvalid: (props) => {
            console.log("Form hataları:", props);
            toast.error('Lütfen form hatalarını düzeltin');
        }
    });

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
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                    className="space-y-6"
                    noValidate
                >
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">{isEditMode ? "Veri Setini Düzenle" : "Yeni Veri Seti Ekle"}</h3>
                        <p className="text-sm text-muted-foreground">Bilgileri doldurun ve kaydedin</p>
                    </div>
                    <Tabs defaultValue="rows">
                        <TabsList variant="line">
                            <TabsTrigger value="rows">Veri Görünümü</TabsTrigger>
                            <TabsTrigger value="columns">Değişken Görünümü</TabsTrigger>
                            <TabsTrigger value="scale">Ölçek Görünümü</TabsTrigger>
                            <TabsTrigger value="upload">Yükle</TabsTrigger>
                            <TabsTrigger value="save">Kaydet</TabsTrigger>
                        </TabsList>

                        <TabsContent value="rows">
                            <DatasetCreateEditRows form={form}/>
                        </TabsContent>
                        <TabsContent value="columns">
                            <DatasetCreateEditColumns form={form}/>
                        </TabsContent>
                        <TabsContent value="scale">
                            ÖLÇEK_GÖRÜNÜMÜ
                        </TabsContent>
                        <TabsContent value="upload">
                            YÜKLEME_GÖRÜNÜMÜ
                        </TabsContent>
                        <TabsContent value="save">
                            KAYDETME_GÖRÜNÜMÜ
                        </TabsContent>
                    </Tabs>

                    <div className="flex items-center justify-end gap-3">
                        <Button
                            type="submit"
                            disabled={saveProduct.isPending}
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



