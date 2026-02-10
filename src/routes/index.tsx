import {createFileRoute, useNavigate} from '@tanstack/react-router'
import {useMutation} from "@tanstack/react-query";
import {toast} from "sonner";
import {z} from 'zod'
import {redirectIfLoggedIn, useAuth} from "@/context/auth/AuthContext.tsx";
import {useService} from "@/hooks/api/service/useService.ts";
import {LoginForm} from "@/components/auth/LoginForm";


export const Route = createFileRoute('/')({
    component: RouteComponent,
    validateSearch: z.object({
        redirect: z.string().optional(),
    }),
    beforeLoad: ({context}) => redirectIfLoggedIn({context, location: {href: '/dashboard'}})
})

function RouteComponent() {
    const {login} = useAuth()
    const navigate = useNavigate()
    const {
        auth: {
            login: loginRequest
        }
    } = useService()

    const {redirect} = Route.useSearch()


    const loginMutation = useMutation({
        mutationKey: ['login'],
        mutationFn: loginRequest,
        onSuccess: ({data}) => {
            login(data)
            navigate({
                to: redirect || '/dashboard/',
            }).then(() => {
                toast.success("Logged in successfully")
            })
        },
        onError: (error) => {
            console.error("Login failed:", error)
            toast.error("Login failed. Please check your credentials.")
        }
    })

    function onSubmit({email, password}: { email: string, password: string }) {
        loginMutation.mutate({email, password})
    }

    return (
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="bg-background rounded-lg border p-8 shadow-sm">
                    <LoginForm
                        onSubmit={onSubmit}
                        isLoading={loginMutation.isPending}
                    />
                </div>
            </div>
        </div>
    )
}
