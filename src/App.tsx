import './App.css'
import Header from './components/Header/Header'
import Navigation from './components/Navigation/Navigation'
import { Outlet } from 'react-router'

function App() {


  return (
    <>
      <div className="body-content">

        <Header className="header_content" />

        <aside className="sidemenu_content">
          <Navigation />
        </aside>

        <main className="main_content no-scrollbar">
          <Outlet />
        </main>

      </div>

    </>
  )
}

export default App
