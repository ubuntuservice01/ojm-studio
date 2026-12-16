// Adapted from Shadcn Dashboard (MIT), copyright 2026 Shadcn Dashboard.
// See THIRD_PARTY_LICENSES/shadcn-dashboard.txt.
import { cn } from "@/lib/utils";
import type * as React from "react";
import { Card } from "@/components/ui/card";

export function DashboardCard({
    className,
    ...props
}: React.ComponentProps<typeof Card>) {
    return (
        <Card
            className={cn("rounded-none border-0 bg-background shadow-none ring-0 h-full min-w-0", className)}
            {...props}
        />
    );
}