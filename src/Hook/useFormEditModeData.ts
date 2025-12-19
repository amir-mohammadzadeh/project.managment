import { useLocation, useMatch, useParams } from "react-router";
import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import useFormContext from "./useFormContext";
import type { RootState } from "../Redux/store";
import type { Project } from "../global/interfaces";
import type { DF_ExternalFunc } from "../components/ProjectForm/Interface";


const useFormEditModeData = (statusId: number, editPageRout: string) => {
    const _editMode = useMatch(editPageRout)
    const params = useParams()
    const location = useLocation()
    const projectList = useSelector((statte: RootState) => statte._projects)
    const mountFlag = useRef<boolean>(false)
    const dateForm_func = useRef<DF_ExternalFunc>(null)

    const { setFormDefaultData, refreshForm, onFormReset } = useFormContext();

    //---->  Edit mode Handling:
    useEffect(() => {
        if (_editMode) {
            const curentProject = projectList.find(_P => _P.projectId == Number(params.projectID))
            setFormDefaultData(curentProject as Project)
            dateForm_func.current?.setStartDateCheck(curentProject?.statusId == statusId)
            refreshForm()
        }
    }, [])

    //---->  Reset the form when the window href changes:
    useEffect(() => {
        if (mountFlag.current)
            onFormReset()
        mountFlag.current = true;
    }, [location])


    return { dateForm_func };

}
export default useFormEditModeData