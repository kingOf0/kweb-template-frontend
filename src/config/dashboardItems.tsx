import {TagIcon} from "lucide-react";
import type {ReactNode} from "react";

export interface DashboardItem {
    title: string;
    id: string;
    route: string;
    newRoute: string;
    icon: ReactNode;
    description: string;
}

export const dashboardItems: Array<DashboardItem> = [
    {
        title: "Projeler",
        id: "projects",
        route: "/panel/projects",
        newRoute: "/panel/projects/new",
        icon: <TagIcon className="h-5 w-5"/>,
        description: "Projeler ekranı...",
    },
]