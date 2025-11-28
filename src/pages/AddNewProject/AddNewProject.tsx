import { useState, } from "react";
import { useDispatch } from "react-redux";
import { useMatch, useNavigate, useParams } from "react-router";
import type { Project } from "../../global/interfaces";
import { TbSquareRoundedChevronLeft } from "react-icons/tb";
import ProjectForm from "../../components/ProjectForm/ProjectForm";
import { editProject, setNewProject } from "../../Redux/ProjectsReducer/ProjectsSlice";
import ProjectPreviewForm from "../../components/ANP.ProjectPreviewForm/ProjectPreviewForm";
import './AddNewProject.css' // => Code p3


const AddNewProject = () => {
  const _editMode = useMatch("/edit-project/:projectID")
  const params = useParams()
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [, _refresh] = useState(0);
  const [previewMode, setPreviewMode] = useState<Project | null>(null);


  const backButtonHandler = () => navigate(-1);

  const resetFormHandler = () => _editMode ? navigate("/") : setPreviewMode(null);


  const submitHandler = (form: FormData, action: string) => {
    action == "CREATE" ? submitHandler_Create(form) : submitHandler_Edit(form)
  }

  const submitHandler_Create = async (form: FormData) => {
    //---> Send form to backEnd and get respons:
    const response = await responseSimulator(form) as Project;

    dispatch(setNewProject(response))

    setPreviewMode(response)

    //----> Form log...
    for (const pair of form.entries()) {
      console.log(pair[0], pair[1]);
    }
  }

  const submitHandler_Edit = async (form: FormData) => {
    //---> Send form to backEnd and get respons:
    const response = await responseSimulator(form) as Project;

    //----> Form log...
    for (const pair of form.entries()) {
      console.log(pair[0], pair[1]);
    }

    dispatch(editProject({
      id: params.projectID,
      project: response
    }))

    setPreviewMode(response)

  }


  return (
    <div className="main_p3">

      <header className="header_p3">
        <div className="h3 m-0">
          {_editMode ? "Edit project " : "Add new project"}
        </div>

        <div className="flex-center gap-2 back-btn_p3" onClick={backButtonHandler}>
          <span className="icon">
            <TbSquareRoundedChevronLeft size={22} />
          </span>
          <span>
            Go Back
          </span>
        </div>
      </header>

      <div className="add-card_p3">

        {previewMode != null ?
          <ProjectPreviewForm editMode={_editMode != null} onReset={resetFormHandler} project={previewMode} />
          :
          <ProjectForm onSubmit={submitHandler} />
        }


      </div>



    </div>
  )
}
export default AddNewProject

const responseSimulator = async (form: FormData) => {
  let res = {};
  for (const pair of form.entries()) {
    res = { ...res, [pair[0]]: pair[1] }
  }
  return res;
}