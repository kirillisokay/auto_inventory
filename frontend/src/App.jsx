import './index.css'
import { NavLink, Route, Routes, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import AllCars from './pages/AllCars'
import AllDealers from './pages/AllDealers'
import AllManufacturers from './pages/AllManufacturers'

function App() {
  const routes = [
    { path: '/', label: 'Home', element: Home },
    { path: '/all_cars', label: 'All Cars', element: AllCars },
    { path: '/all_dealers', label: 'All Dealers', element: AllDealers },
    { path: '/all_manufacturers', label: 'All Manufacturers', element: AllManufacturers}
  ]

  return (
    <BrowserRouter>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>
            <div className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-y-8">
              {routes.map((route) => (
                <NavLink key={route.path} to={route.path}>
                  {route.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>

        <div className="navbar-center hidden lg:flex">
          <div className="menu menu-horizontal px-1 gap-x-8">
            {routes.map((route) => (
              <NavLink key={route.path} to={route.path}>
                {route.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <main className="px-4 md:px-8 pt-8">
        <Routes>
          {routes.map(({ path, element: Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
