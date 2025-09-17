import { useState } from 'react'
import CheckBoxToggle from '../../components/CheckBoxToggle/CheckBoxToggle'
import Header from '../../components/PP.Header/Header'
import ProjectListCard from '../../components/ProjectCard/ProjectListCard'
import ProjectGridCard from '../../components/ProjectCard/ProjectGridCard'
import './ProjectsPage_p1.css'  // Code p1
import { IoTrash } from "react-icons/io5";

const ProjectsPage = () => {
  const [projectViewMode, setProjectViewMode] = useState("GRID");
  const [selectMode, setSelectMode] = useState(false);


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
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
          <ProjectGridCard selectMode={selectMode} />
        </div>

      }

      {projectViewMode == "LIST" &&
        <div className="list-container_p1">

          <ProjectListCard selectMode={selectMode} />
          <ProjectListCard selectMode={selectMode} />
          <ProjectListCard selectMode={selectMode} />
          <ProjectListCard selectMode={selectMode} />
          <ProjectListCard selectMode={selectMode} />
        </div>
      }


    </div>
  )
}
export default ProjectsPage