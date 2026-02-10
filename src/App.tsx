import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {routeTree} from './routeTree.gen.ts';
import {createRouter, RouterProvider} from "@tanstack/react-router";
import {AuthProvider} from "./context/auth/AuthProvider.tsx";
import {type AuthContextType, createDefaultAuthContext, useAuth} from "./context/auth/AuthContext.tsx";
import {Toaster} from "@/components/ui/sonner"
import {ThemeProvider} from "@/context/theme/ThemeProvider.tsx";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnMount: false,
            refetchOnWindowFocus: false,
            retry: 0
        }
    }
})


// Create a new router instance
const router = createRouter({
    routeTree,
    context: {
        auth: createDefaultAuthContext(),
    }
})

export interface MyRouterContext {
    auth: AuthContextType;
}

// Register the router instance for type safety
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

function App() {

    return (
        <>
            <Toaster position="top-right" richColors/>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <ThemeProvider>
                        <MyRouter/>
                    </ThemeProvider>
                </AuthProvider>
            </QueryClientProvider>
        </>
    )
}

function MyRouter() {
    const auth = useAuth()

    return <RouterProvider router={router} context={{auth}}/>
}

export default App
