import {Outlet, createRootRoute} from '@tanstack/react-router'

import '../styles.css'
import {Navbar} from "#/components/Navbar.tsx";

export const Route = createRootRoute({
    component: RootComponent,
})

function RootComponent() {
    return (
        <>
            <Navbar/>
            <Outlet/>
        </>
    )
}
