import { useMemo, useState, } from "react";
import { useDispatch } from "react-redux";
import { useMatch, useNavigate, useParams } from "react-router";
import type { Project, ProjectData } from "../../global/interfaces";
import { TbSquareRoundedChevronLeft } from "react-icons/tb";
import DoteLoader from "../../components/Loaders/DoteLoader";
import ProjectForm from "../../components/ProjectForm/ProjectForm";
import FormProvider from "../../components/ProjectForm/contextAPI";
import { editProject, setNewProject } from "../../Redux/ProjectsReducer/ProjectsSlice";
import './AddNewProject.css' // => Code p3
import { EditProjectById_Request, setNewProject_Request } from "../../assets/dataCenter";

const EDIT_PAGE_ROUTE = "/edit-project/:projectID";

const AddNewProject = () => {
  const _editMode = useMatch(EDIT_PAGE_ROUTE)
  const params = useParams()
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [formKey, setFormKey] = useState("FORM_1");
  const [isPending, setIsPending] = useState<boolean>(false);


  const backButtonHandler = () => navigate(-1);

  const resetFormHandler = () => setFormKey(`FORM_${formKey + 1}`);


  const submitHandler_Create = async (form: FormData): Promise<boolean> => {
    setIsPending(true)
    let result = false;
    //---> Send form to backEnd and get respons:
    const response = await setNewProject_Request(form) as ProjectData;

    result = await new Promise(res => setTimeout(() => {
      dispatch(setNewProject(response))
      res(true)
    }, 3000))

    setIsPending(false)
    return result;
  }

  const submitHandler_Edit = async (form: FormData) => {
    setIsPending(true)
    let result = false;
    //---> Send form to backEnd and get respons:
    const response = await EditProjectById_Request(form, Number(params.projectID)) as ProjectData;

    /*
        //----> Form log...
        for (const pair of form.entries()) {
          console.log(pair[0], pair[1]);
        }
    */

    result = await new Promise(res => setTimeout(() => {
      dispatch(editProject(response))
      res(true)
    }, 3000))

    setIsPending(false)

    return result;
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
        {useMemo(() => {
          return (
            <FormProvider key={formKey} onResetForm={resetFormHandler}>
              <ProjectForm onCreateSubmit={submitHandler_Create} onEditSubmit={submitHandler_Edit} />
            </FormProvider>
          )
        }, [formKey])}

        {isPending &&
          <div className="loadding-content_p3">
            <DoteLoader className="loader_p3" />
          </div>
        }
      </div>



    </div>
  )
}
export default AddNewProject