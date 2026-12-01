import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

function Layout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-brand focus:px-4 focus:py-3 focus:font-bold focus:text-on-brand"
      >
        Skip to content
      </a>
      <Header/>
      <main id="main" tabIndex={-1} className="flex-1">
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default Layout
