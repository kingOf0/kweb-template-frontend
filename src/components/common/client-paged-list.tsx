import {Link, useNavigate} from "@tanstack/react-router";
import {type UseMutationResult} from "@tanstack/react-query";
import {Button} from "@/components/ui/button.tsx";
import {Card, CardContent} from "@/components/ui/card.tsx";
import type {ReactNode} from "react";
import type {FileRouteTypes} from "@/routeTree.gen";

interface PageListColumnProps<T> {
    getRow(item: T): ReactNode;

    getHeader: () => string

}

interface PagedListProp<T, TIndex extends FileRouteTypes['to'] = FileRouteTypes['to'], TEdit extends FileRouteTypes['to'] = FileRouteTypes['to'], TNew extends FileRouteTypes['to'] = FileRouteTypes['to']> {
    columns: PageListColumnProps<T>[],

    pageTitle: string,
    newTitle?: string,
    page: number;
    perPage: number;
    q?: string;
    deleteMutation?: UseMutationResult<any, Error, string | number, unknown>,

    customActions?: ReactNode | ((item: T) => ReactNode),

    query: {
        isLoading: boolean,
        isError: boolean,
        data: T[],
    }

    indexRoute?: TIndex,
    editRoute?: TEdit,
    newRoute?: TNew,

    customInputs?: ReactNode,
}

export function ClientPagedList<T, TIndex extends FileRouteTypes['to'] = FileRouteTypes['to'], TEdit extends FileRouteTypes['to'] = FileRouteTypes['to'], TNew extends FileRouteTypes['to'] = FileRouteTypes['to']>(props: PagedListProp<T, TIndex, TEdit, TNew>) {
    const {
        pageTitle = "",
        newTitle = "",
        columns = [],
        page = 1,
        perPage = 10,
        q = '',
        deleteMutation,
        query = {
            isLoading: false,
            isError: false,
            data: [],
        },
        indexRoute,
        newRoute,
        editRoute,
        customInputs = undefined,
        customActions
    } = props

    const navigate = useNavigate()


    const items = query.data || []
    const start = (page - 1) * perPage
    const paged = items.slice(start, start + perPage)
    const totalPages = Math.max(1, Math.ceil(items.length / perPage))

    return <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">{pageTitle}</h2>
            <div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.currentTarget as HTMLFormElement
                        const fd = new FormData(form)

                        navigate({
                            to: indexRoute as any,
                            search: {
                                page: 1,
                                perPage,
                                ...Object.fromEntries(fd)
                            } as any,
                        })
                    }}
                    className="flex w-full items-center gap-2"
                >
                    {customInputs}
                    <input name="q" defaultValue={q || ''} placeholder="Ara..."
                           className="flex-1 h-9 px-3 rounded-md border border-foreground-200 focus:outline-none focus:ring-2 focus:ring-foreground-300"/>
                    <Button type="submit" variant="default" size="sm">Ara</Button>
                    {newRoute && newTitle && <Button asChild size="sm">
                        <Link to={newRoute as any}>{newTitle}</Link>
                    </Button>}
                </form>

            </div>
        </div>

        <Card className="overflow-hidden">
            <CardContent className="p-0">
                {query.isLoading ? (
                    <div className="p-6 text-sm text-muted-foreground">Yükleniyor…</div>
                ) : query.isError ? (
                    <div className="p-6 text-sm text-red-600">Liste alınamadı</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-foreground-200">
                            <thead className="bg-foreground-50">
                            <tr>
                                {columns.map((column, index) => (
                                    <th key={index}
                                        className="px-4 py-2 text-left text-xs font-medium text-foreground-500 uppercase tracking-wider">{column.getHeader()}</th>
                                ))}
                                <th className="px-4 py-2"></th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-foreground-200">
                            {paged.length === 0 ? (
                                <tr>
                                    <td className="px-4 py-8 text-center text-sm text-muted-foreground" colSpan={3}>
                                        Kayıt bulunamadı
                                    </td>
                                </tr>
                            ) : paged.map((item: any) => (
                                <tr key={item.id}>
                                    {columns.map((column, index) => (
                                        <td key={index} className="px-4 py-2">{column.getRow(item) ?? '-'}</td>
                                    ))}

                                    <td className="px-4 py-2 text-right">
                                        <div className="flex gap-2 justify-end">
                                            {editRoute && <Button variant="secondary" asChild size="sm"><Link
                                                to={editRoute as any}
                                                params={{id: String(item.id)} as any}>Düzenle</Link></Button>}
                                            {deleteMutation &&
                                                <Button variant="destructive" size="sm"
                                                        disabled={deleteMutation.isPending}
                                                        onClick={() => {
                                                            if (window.confirm('Seçili satır silinsin mi?')) deleteMutation.mutate(item.id)
                                                        }}>Sil</Button>}
                                            {customActions && (typeof customActions === 'function' ? customActions(item) : customActions)}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </CardContent>
        </Card>

        {/* Pagination Section */}
        {!query.isLoading && !query.isError && paged.length > 0 && (
            <Card>
                <CardContent>
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">{start + 1}</span>
                            {' - '}
                            <span
                                className="font-medium text-foreground">{Math.min(start + perPage, items.length)}</span>
                            {' / '}
                            <span className="font-medium text-foreground">{items.length}</span>
                            {' kayıt gösteriliyor'}
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="sm" disabled={page <= 1} asChild>
                                <Link to={indexRoute as any}
                                      search={{page: Math.max(1, page - 1), perPage, q} as any}>
                                    ← Önceki
                                </Link>
                            </Button>
                            <div className="px-3 py-1 text-sm font-medium bg-muted rounded-md">
                                {page} / {totalPages}
                            </div>
                            <Button variant="outline" size="sm" disabled={page >= totalPages} asChild>
                                <Link to={indexRoute as any} search={{
                                    page: Math.min(totalPages, page + 1),
                                    perPage,
                                    q
                                } as any}>
                                    Sonraki →
                                </Link>
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        )}
    </div>
}