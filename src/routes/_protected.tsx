import {redirectIfNotLoggedIn} from "@/context/auth/AuthContext"
import {createFileRoute, Link, Outlet} from '@tanstack/react-router'
import {ThemeDropdownMenu} from "@/components/common/theme-dropdown-menu.tsx";
import {dashboardItems} from "@/config/dashboardItems";

export const Route = createFileRoute('/_protected')({
    staticData: {
        sidebar: {
            label: 'My Account',
            order: 100,
            group: {
                id: 'account',
                title: 'Account',
                order: 99,
            }
        },
    },
    component: RouteComponent,
    beforeLoad: redirectIfNotLoggedIn,
})

function RouteItem(props: {
    id: string | number,
    route: string,
    title: string
}) {
    return (
        <Link
            key={props.id}
            to={props.route}
            className="text-sm font-medium transition-colors hover:text-primary"
            activeProps={{
                className: "text-primary"
            }}
        >
            {props.title}
        </Link>
    )
}

function RouteComponent() {
    return (
        <div className="min-h-screen flex flex-col">
            <header className="border-b bg-background">
                <div className="container mx-auto flex h-16 items-center px-4 gap-4">
                    <div className="flex items-center gap-6 flex-1">
                        <h1 className="text-xl font-semibold">EDP</h1>
                        <nav className="flex gap-4">
                            <RouteItem
                                id={"dashboard"}
                                route={"/dashboard"}
                                title={"Dashboard"}
                            />

                            {dashboardItems.map((item) => (
                                <RouteItem
                                    key={item.id}
                                    id={item.id}
                                    route={item.route}
                                    title={item.title}
                                />
                            ))}

                        </nav>
                    </div>
                    <ThemeDropdownMenu/>
                    <Link
                        to="/logout"
                        className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Logout
                    </Link>
                </div>
            </header>

            <main className="flex-1 bg-muted/20">
                <div className="container mx-auto p-6">
                    <Outlet/>
                </div>
            </main>
        </div>
    )
}
