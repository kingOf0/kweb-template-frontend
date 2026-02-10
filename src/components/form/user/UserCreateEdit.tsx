import {Card, CardContent} from "@/components/ui/card.tsx";
import {toast} from "sonner";
import {Button} from "@/components/ui/button.tsx";
import * as React from "react";
import {cn} from "@/lib/utils.ts";
import {useNavigate} from "@tanstack/react-router";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from 'zod';
import {useUserMutations} from "@/hooks/api/mutations/useUserMutations.ts";
import type {UserDTO} from "@/hooks/api/types.ts";
import {useAuthMutations} from "@/hooks/api/mutations/useAuthMutations.ts";

export function UserCreateEdit({initialValues}: { initialValues?: UserDTO }) {
    const {modifyUser, deleteUser} = useUserMutations();
    const {register: registerMutation} = useAuthMutations();

    const [showPassword, setShowPassword] = React.useState(false);

    const navigate = useNavigate();

    const isEditMode = Boolean(initialValues);
    const id = initialValues?.id || '';

    const createUserSchema = () => {
        const schema = z.object({
            email: z
                .email({message: 'Geçersiz email'})
                .trim()
                .min(1, {message: 'Email gerekli'}),

            newPassword: z
                .string()
                .trim()
                .transform((v) => (v === '' ? undefined : v))
                .optional()
                .pipe(
                    z
                        .string()
                        .min(6, {message: 'En az 6 karakter'})
                        .optional()
                ),

            authoritiesRaw: z
                .string()
                .optional()
                .transform((v) => (v ? v.trim() : undefined))
                .refine(
                    (v) => {
                        if (!v) return true;
                        const tokens = v.split(',').map((s) => s.trim());
                        return tokens.every((t) => t.length > 0);
                    },
                    {message: 'Boş rol adı olamaz (ör. "ADMIN, USER")'}
                ),
        })

        return isEditMode
            ? schema
            : schema.refine((val) => !!val.newPassword, {
                message: 'En az 6 karakter',
                path: ['newPassword'],
            });
    };

    const schema = createUserSchema();


    const defaultAuthorities = (initialValues?.authorities || [])
        .map((a: any) => typeof a === 'string' ? a : a?.authority) //todo: check and remove if not needed
        .filter(Boolean)
        .join(', ');

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            email: initialValues?.email || '',
            newPassword: '',
            authoritiesRaw: defaultAuthorities
        }
    });

    type RawFormValues = z.input<typeof schema>

    function onValid(data: RawFormValues) {
        const authorities = (data.authoritiesRaw || '')
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);
        const newPasswordClean = data.newPassword?.trim() || undefined;

        if (isEditMode) {
            modifyUser.mutate({id: Number(id), newPassword: newPasswordClean, authorities}, {
                onSuccess: () => {
                    navigate({
                        to: '/panel/users', search: {page: 1, perPage: 10, q: ''}
                    }).then(() => toast.success('Kullanıcı güncellendi'));
                },
                onError: () => toast.error('Güncelleme başarısız'),
            });
        } else {
            registerMutation.mutate({email: data.email, password: newPasswordClean as string}, {
                onSuccess: () => {
                    navigate({
                        to: '/panel/users', search: {page: 1, perPage: 10, q: ''}
                    }).then(() => toast.success('Kullanıcı oluşturuldu'));
                },
                onError: () => toast.error('Kullanıcı oluşturulamadı'),
            });
        }
    }

    function onInvalid() {
        toast.error('Lütfen form hatalarını düzeltin');
    }

    return (<div>
        <Card>
            <CardContent>
                <form
                    onSubmit={handleSubmit(onValid, onInvalid)}
                    className="space-y-4"
                    noValidate
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-medium" htmlFor="email">Email</label>
                            <input
                                id="email"
                                readOnly={isEditMode}
                                type="email"
                                {...register('email')}
                                className={cn(
                                    "h-9 w-full px-3 rounded-md border",
                                    errors.email ? 'border-red-500' : 'border-gray-200',
                                    isEditMode ? "bg-gray-50 text-gray-500" : ""
                                )}
                            />
                            {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium" htmlFor="newPassword">Yeni Şifre</label>
                            <div className="flex items-center gap-2">
                                <input
                                    id="newPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder={isEditMode ? 'Şifreyi değiştirmek istemiyorsanız boş bırakın' : ''}
                                    {...register('newPassword')}
                                    className={cn(
                                        "h-9 w-full px-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-gray-300",
                                        errors.newPassword ? 'border-red-500' : 'border-gray-200'
                                    )}
                                />
                                <input
                                    type="checkbox"
                                    id="showPassword"
                                    checked={showPassword}
                                    onChange={() => setShowPassword(!showPassword)}
                                    className="h-4 w-4"
                                />
                                <label htmlFor="showPassword" className="text-sm select-none">Şifreyi göster</label>
                            </div>
                            {errors.newPassword && <p className="text-xs text-red-600">{errors.newPassword.message}</p>}
                        </div>
                        <div className="space-y-1 md:col-span-2">
                            <label className="text-sm font-medium" htmlFor="authoritiesRaw">Roller (virgülle
                                ayırın)</label>
                            <input
                                id="authoritiesRaw"
                                {...register('authoritiesRaw')}
                                className={cn(
                                    "h-9 w-full px-3 rounded-md border focus:outline-none focus:ring-2 focus:ring-gray-300",
                                    errors.authoritiesRaw ? 'border-red-500' : 'border-gray-200'
                                )}
                            />
                            {errors.authoritiesRaw &&
                                <p className="text-xs text-red-600">{errors.authoritiesRaw.message}</p>}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <Button type="submit"
                                disabled={modifyUser.isPending || registerMutation.isPending || isSubmitting}>
                            Kaydet
                        </Button>
                        {isEditMode && (
                            <Button
                                type="button"
                                variant="destructive"
                                disabled={deleteUser.isPending}
                                onClick={() => {
                                    if (window.confirm('Kullanıcı silinsin mi?')) deleteUser.mutate(id);
                                }}
                            >
                                Sil
                            </Button>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>);
}