// src/router.tsx

import { createRouter } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen" // This file is generated the first time tanstack runs

export function getRouter() {
    const router = createRouter({
        routeTree,
        scrollRestoration: true,
    })

    return router
}


