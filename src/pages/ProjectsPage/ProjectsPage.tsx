import { useEffect, useState } from 'react'
import CheckBoxToggle from '../../components/CheckBoxToggle/CheckBoxToggle'
import Header from '../../components/PP.Header/Header'
import ProjectListCard from '../../components/ProjectCard/ProjectListCard'
import ProjectGridCard from '../../components/ProjectCard/ProjectGridCard'
import './ProjectsPage_p1.css'  // Code p1
import { IoTrash } from "react-icons/io5";
import DATA from "../../assets/data.json"
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../Redux/store'
import { setProjects } from '../../Redux/ProjectsReducer/ProjectsSlice'
import type { Project, ProjectStatus } from '../../global/interfaces'
import { setStatusList } from '../../Redux/ProjectsStatusReducer/ProjectsStatusSlice'


const ProjectsPage = () => {
  const dispatch = useDispatch()
  const [projectViewMode, setProjectViewMode] = useState("GRID");
  const [selectMode, setSelectMode] = useState(false);

  const projectList = useSelector((state: RootState) => state._projects)

  ///========== Get Project List from backend ==============///
  const getProjectList = () => {
    //---> Get projects list:
    const dataList = DATA.Projects as Project[];

    //----> get todo count of projects:
    const countList = DATA.todoCounts;

    const _newData = dataList.map(i => {
      const item = countList.find(j => j.projectId == i.projectId)
      return { ...i, isDone: item?.isDone, unfinished: item?.unfinished }
    })
    //console.log(_newData)
    dispatch(setProjects(_newData))
  }

  const getProjectStatusList = () => {//---> Get projects status:
    const statusList = DATA.projectStatuse as ProjectStatus[];

    dispatch(setStatusList(statusList));
  }


  useEffect(() => {
    if (projectList.length <= 0) {
      getProjectStatusList()
      getProjectList()
    }
  }, [])


  const selectAllHandler = () => {
    console.log('Select All')
  }

  const switchCardView = (mode: string) => setProjectViewMode(mode)
  const selectModeActivet = (mode: boolean) => setSelectMode(mode)


  return (
    <div className="main-content_p1 px-4" >
      <Header onSwitchView={switchCardView} onSelecteButtonActive={selectModeActivet} />

      {selectMode &&

        <div className="select-content_p1 py-3">
          <div className="flex-center gap-4">

            <CheckBoxToggle onChecked={selectAllHandler} >
              Slecte All
            </CheckBoxToggle>
            <hr className="line_sb10" />
            <div className="font-md text-light">
              2 / 52
            </div>
          </div>

          <div className="action-buttons_p1">
            <button className="btn flex-center gap-1 justfy-center delet-btn_p1">
              <span className="icon">
                <IoTrash size={18} />
              </span>
              Delete
            </button>
          </div>

        </div>

      }

      {projectViewMode == "GRID" &&
        <div className="gride-container_p1">
          {projectList.map(_p =>

            <ProjectGridCard key={_p.projectId} selectMode={selectMode} projectInfo={_p} />

          )}

        </div>

      }

      {projectViewMode == "LIST" &&
        <div className="list-container_p1">
          {projectList.map(_p =>

            <ProjectListCard key={_p.projectId} selectMode={selectMode} projectInfo={_p} />

          )}

        </div>
      }


    </div>
  )
}
export default ProjectsPage