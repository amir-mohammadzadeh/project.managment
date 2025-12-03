import './App.css'
import Header from './components/Header/Header'
import Navigation from './components/Navigation/Navigation'
import { Outlet } from 'react-router'
import type { Project, ProjectStatus } from './global/interfaces'
import { useEffect, useState } from 'react'
import { getProjectList_Request, getProjectStatusList_Request, getProjectTodoCount_Request } from './assets/dataCenter'
import { useDispatch } from 'react-redux'
import { setProjects } from './Redux/ProjectsReducer/ProjectsSlice'
import { setStatusList } from './Redux/ProjectsStatusReducer/ProjectsStatusSlice'
import LoadingPage from './pages/LoadingPage/LoadingPage'

function App() {
  const dispatch = useDispatch()
  const [startApp, setStartApp] = useState(false);



  ///========== Get Project List and Todo Count of Projects from backend ==============///
  useEffect(() => {
    //--->projects list:
    const getProjectList = async () => {
      const dataList = getProjectList_Request();
      const countList = getProjectTodoCount_Request();

      const _newData = dataList.map(i => {
        const item = countList.find(j => j.projectId == i.projectId)
        return { ...i, isDone: item?.isDone, unfinished: item?.unfinished }
      })

      dispatch(setProjects(_newData))
    }

    //----> Todo Count of Projects
    const getProjectStatusList = async () => {
      const statusList = getProjectStatusList_Request() as ProjectStatus[];

      dispatch(setStatusList(statusList));
    }


    const SatrtingApp = async () => {
      //setStartApp(false)
      await getProjectStatusList()
      await getProjectList()
      setStartApp(true)
    }

    SatrtingApp()

  }, [])

  if (!startApp) return <LoadingPage/>;
  else return (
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
