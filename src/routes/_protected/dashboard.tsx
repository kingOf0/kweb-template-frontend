import {createFileRoute, Link} from '@tanstack/react-router'
import {Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle} from "@/components/ui/card"
import {Button} from "@/components/ui/button"
import type {DashboardItem} from "@/config/dashboardItems"
import {dashboardItems} from "@/config/dashboardItems.tsx";

export const Route = createFileRoute('/_protected/dashboard')({
    component: RouteComponent,
})

function RouteComponent() {


    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardItems.map((item: DashboardItem) => (
                    <Card
                        key={item.id}
                        className="group border-muted/40 hover:border-primary/40 transition-colors"
                    >
                        <CardHeader className="pb-3">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="h-10 w-10 rounded-md bg-primary/10 text-primary grid place-items-center group-hover:bg-primary/15 transition-colors">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <CardTitle className="text-base">{item.title}</CardTitle>
                                        <CardDescription className="text-xs sm:text-sm">
                                            {item.description}
                                        </CardDescription>
                                    </div>
                                </div>

                            </div>
                        </CardHeader>
                        <CardContent className="pt-0">
                            <div className="flex flex-wrap">

                            </div>
                        </CardContent>
                        <CardFooter className="justify-end gap-2">
                            <Button asChild variant="secondary" size="sm">
                                <Link to={item.route}>Aç</Link>
                            </Button>
                            {item.newRoute && (
                                <Button asChild size="sm">
                                    <Link to={item.newRoute}>Yeni</Link>
                                </Button>
                            )}
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
