import {createRootRouteWithContext, Outlet} from '@tanstack/react-router'
import type {MyRouterContext} from "@/App.tsx";

export const Route = createRootRouteWithContext<MyRouterContext>()({component: RootLayout})

function RootLayout() {
    return (
        <>
            <Outlet/>

        </>
    );
}
