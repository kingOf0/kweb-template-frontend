import {createFileRoute, useNavigate} from '@tanstack/react-router'
import {useAuth} from "@/context/auth/AuthContext.tsx";
import {useEffect, useState} from "react";

export const Route = createFileRoute('/_protected/logout')({
    component: RouteComponent,
})

function RouteComponent() {
    const {logout} = useAuth()
    const navigate = useNavigate()
    const [isLoggingOut, setIsLoggingOut] = useState(true)

    useEffect(() => {
        setIsLoggingOut(true)
        logout()

        setTimeout(() => {
            setIsLoggingOut(false)

            setTimeout(() => {
                navigate({to: '/'})
            }, 2000)
        }, 500)
    }, [logout, navigate])

    return (
        <div className="min-h-screen flex justify-center">
            <div className="flex flex-col items-center text-center space-y-6 py-8">
                {isLoggingOut ? (
                    <>
                        <h1 className="text-2xl font-bold">Çıkış Yapılıyor</h1>
                        <p className="text-sm text-muted-foreground">
                            Oturumunuz sonlandırılıyor...
                        </p>
                    </>
                ) : (
                    <>
                        <h1 className="text-2xl font-bold">Çıkış Yapıldı</h1>
                        <p className="text-sm text-muted-foreground">
                            Güvenli bir şekilde çıkış yaptınız.
                        </p>
                        <p className="text-xs text-muted-foreground pt-2">
                            Giriş sayfasına yönlendiriliyorsunuz...
                        </p>
                    </>
                )}
            </div>
        </div>
    )
}
