import { createRootRoute, createRoute, createRouter, Link } from '@tanstack/react-router'
import { About } from './About'
import { Contact } from './Contact'
import { Home } from './Home'
import { Ingredients } from './Ingredients'
import { Portfolio } from './Portfolio'
import { Services } from './Services'
import { SiteLayout } from './components/SiteLayout'

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: () => (
    <main id="main" className="section-wrap">
      <h1>Page not found</h1>
      <p>Sorry, this page does not exist.</p>
      <Link to="/">Back to home</Link>
    </main>
  ),
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: About,
})

const ingredientsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ingredients',
  component: Ingredients,
})

const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/portfolio',
  component: Portfolio,
})

const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/services',
  component: Services,
})

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: Contact,
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, aboutRoute, ingredientsRoute, portfolioRoute, servicesRoute, contactRoute]),
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
