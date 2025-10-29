
import { Outlet } from 'react-router'
import NavBar from '../components/navBar'

const MainLayout = () => {
  return (
    <main className="pt-20">
        <NavBar />
        <Outlet />
    </main>
  )
}

export default MainLayout