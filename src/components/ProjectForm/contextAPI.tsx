import { createContext, useRef, useState, type ReactNode, type RefObject } from 'react';
import type { DateFormValues, InfoFormValues } from './Interface';
import type { DateObject } from 'react-multi-date-picker';
import type { Project } from '../../global/interfaces';
import { useMatch } from 'react-router';


export interface ProjectFormContextType {
    editMode: boolean,
    ProjectDate: RefObject<DateFormValues>,
    ProjectInformation: RefObject<InfoFormValues>,
    setProjectInformation: SetInfoFunc,
    setFormDefaultData: (project: Project) => void,
    setProjectDate: SetDateFunc,
    refreshForm: () => void,
    onFormReset: () => void,
}

type SetInfoFunc = (key: string, value: string) => void;
type SetDateFunc = (key: string, value: DateObject | string | boolean) => void;

export const FormContext = createContext<ProjectFormContextType | null>(null);

interface ContextProp {
    children: ReactNode,
    onResetForm: () => void
}

export const EDIT_PAGE_ROUTE = "/edit-project/:projectID";

const FormProvider = ({ children, onResetForm }: ContextProp) => {
    const editMode: boolean = useMatch(EDIT_PAGE_ROUTE) ? true : false;
    const [, _refresh] = useState(0);
    const ProjectInformation = useRef<InfoFormValues>({});
    const ProjectDate = useRef<DateFormValues>({});

    const refreshForm = () => _refresh(prevent => prevent += 1)
    const onFormReset = () => onResetForm()

    const setProjectInformation: SetInfoFunc = (key, value) => {
        ProjectInformation.current = {
            ...ProjectInformation.current,
            [key]: value
        }
    }

    const setProjectDate: SetDateFunc = (key, value) => {
        ProjectDate.current = {
            ...ProjectDate.current,
            [key]: value
        }
    }

    const setFormDefaultData = (project: Project) => {
        ProjectInformation.current = {
            title: project.title,
            companyName: project.companyName,
            discription: project.discription
        };

        ProjectDate.current = {
            calenderMode: project?.calenderMode,
            startDate: project?.startDate,
            endDate: project?.endDate,
            deadline: project?.deadline,
            noStarted: project.statusId == 3
        };
    }

    const value: ProjectFormContextType = {
        editMode,
        ProjectDate,
        ProjectInformation,
        setProjectInformation,
        setProjectDate,
        setFormDefaultData,
        refreshForm,
        onFormReset
    };

    return (
        <FormContext.Provider value={value}  > {children} </FormContext.Provider>
    );

}
export default FormProvider;

/*
Usage:

const { isOpen, openForm, closeForm, formData, setFormData, resetForm } = useFormContext();

*/
