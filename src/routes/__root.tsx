import {Outlet, createRootRoute} from '@tanstack/react-router'

import '../styles.css'
import {Navbar} from "#/components/Navbar.tsx";
import {QueryClient} from "@tanstack/query-core";
import {QueryClientProvider} from "@tanstack/react-query";

export const Route = createRootRoute({
    component: RootComponent,
})

const queryClient = new QueryClient();

function RootComponent() {
    return (
        <QueryClientProvider client={queryClient}>
            <Navbar/>
            <Outlet/>
        </QueryClientProvider>
    )
}
