import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { IoTrash } from "react-icons/io5";
import type { RootState } from '../../Redux/store'
import type { Project } from '../../global/interfaces'
import { deleteListOfProjects } from '../../Redux/ProjectsReducer/ProjectsSlice'
import Header, { type ActionPayload, type ExternalFunc } from '../../components/PP.Header/Header'
import CheckBoxToggle from '../../components/CheckBoxToggle/CheckBoxToggle'
import ProjectListCard from '../../components/ProjectCard/ProjectListCard'
import ProjectGridCard from '../../components/ProjectCard/ProjectGridCard'
import DeleteModule from '../../components/DeleteModule/DeleteModule'
import './ProjectsPage_p1.css';  // Code p1
import { NO_PROJECT_IMG } from '../../assets/path';

const ProjectsPage = () => {
  const dispatch = useDispatch()
  const selectCount_ref = useRef<HTMLDivElement>(null)
  const header_functions = useRef<ExternalFunc>(null)
  const [projectViewMode, setProjectViewMode] = useState("GRID");
  const [selectMode, setSelectMode] = useState(false);
  const [projectList, setProjectList] = useState<Project[]>([]);
  const [selectedList, setSelectedList] = useState<number[]>([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const selectAll = useRef(false)

  const _projectList = useSelector((state: RootState) => state._projects)

  useEffect(() => {
    setProjectList(_projectList)
  }, [_projectList])

  useEffect(() => {
    if (!selectMode) {
      selectAll.current = false;
      setSelectedList([])
    }
  }, [selectMode])

  useEffect(() => {
    selectMode ?
      selectCount_ref.current!.textContent = `${selectedList.length} / ${projectList.length}`
      :
      selectAll.current = false;

  }, [selectedList])

  const headerActionHandler = (actionType: string, payload: ActionPayload) => {
    switch (actionType) {
      case "FILTER_BY_STATUS":
        filterbyStatus(payload?.statusId!)
        break
      case "SEARCH":
        setProjectList(_projectList.filter(i => i.title.toLowerCase().trim().includes(payload?.searchText!)))
        break
      case "SELECT_MODE":
        setSelectMode(payload?.selectMode!)
        break
      case "VIEW_TOGGLE":
        setProjectViewMode(payload?.veiwMode!)
        break
    }
  }

  const filterbyStatus = (id: number | null) => {
    id == null ?
      setProjectList(_projectList) :
      setProjectList(_projectList.filter(p => p.statusId == id))
  }

  const selectAllHandler = () => {
    selectAll.current = !selectAll.current;
    selectAll.current ?
      setSelectedList(projectList.map(i => i.projectId)) :
      setSelectedList([])
  }

  const cardSelectHandler = (payload: boolean, id: number) => {
    if (payload) {
      setSelectedList([...selectedList, id])
    } else {
      setSelectedList(selectedList?.filter(i => i != id)!)
    }
  }

  const deleteSelectedItems = () => {
    dispatch(deleteListOfProjects(selectedList))
    setDeleteModal(false)
    setSelectMode(false)
    header_functions.current?.setSelectModeDisabled()
  }


  return (
    <div className="main-content_p1 px-4" >
      <Header ref={header_functions} actionHandler={headerActionHandler} />

      {selectMode &&

        <div className="select-content_p1 py-3">
          <div className="flex-center gap-4">

            <CheckBoxToggle onChecked={selectAllHandler} >
              Slecte All
            </CheckBoxToggle>
            <hr className="line_sb10" />
            <div ref={selectCount_ref} className="font-md text-light">
              0 / {projectList.length}
            </div>
          </div>

          <div className="action-buttons_p1">
            <button className="btn flex-center gap-1 justfy-center delet-btn_p1" onClick={() => setDeleteModal(true)}>
              <span className="icon">
                <IoTrash size={18} />
              </span>
              Delete
            </button>
          </div>

        </div>

      }

      {projectList.length == 0 &&
        <div className="empty_list icon-center p-0 tect-center">
          <div>
            <div className="img mb-5" style={{ width: "clamp(20rem , 30vw , 30rem)" }}>
              <img src={NO_PROJECT_IMG} style={{ marginInline: "auto" }} />
            </div>
            <span className="h1 m-0 text-light ">
              No task added yet....
            </span>
          </div>
        </div>
      }

      {projectViewMode == "GRID" &&
        <div className="gride-container_p1">
          {projectList.map(_p =>

            <ProjectGridCard
              key={_p.projectId}
              selectMode={selectMode}
              projectInfo={_p}
              isSelected={selectAll.current}
              onSelect={cardSelectHandler}
            />

          )}

        </div>

      }

      {projectViewMode == "LIST" &&
        <div className="list-container_p1">
          {projectList.map(_p =>

            <ProjectListCard
              key={_p.projectId}
              selectMode={selectMode}
              projectInfo={_p}
              isSelected={selectAll.current}
              onSelect={cardSelectHandler}
            />

          )}

        </div>
      }

      {deleteModal &&
        <DeleteModule onYes={deleteSelectedItems} onCancel={() => setDeleteModal(false)} msg='Are you sure you want to delete selected Projects ?!' />
      }

    </div>
  )
}
export default ProjectsPage