import { createRootRoute, createRoute, createRouter, Link, Outlet } from '@tanstack/react-router'
import App from './App'

const rootRoute = createRootRoute({
  component: Outlet,
  notFoundComponent: () => (
    <main className="section-wrap">
      <h1>Page not found</h1>
      <p>Sorry, this page does not exist.</p>
      <Link to="/">Back to home</Link>
    </main>
  ),
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: App,
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute]),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
