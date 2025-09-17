import './App.css'
import ProjectsPage from './pages/ProjectsPage/ProjectsPage'
import Header from './components/Header/Header'
import Navigation from './components/Navigation/Navigation'
import TodoPage from './pages/TodoPage/TodoPage'
import { Outlet } from 'react-router'

function App() {
  

  return (
    <>
      <Header />

      <div className="main_content">

        <aside className="sidemenu_content">
          <Navigation />
        </aside>

        <main className="page_content no-scrollbar">
          <Outlet/>
        </main>
      </div>


    </>
  )
}

export default App
