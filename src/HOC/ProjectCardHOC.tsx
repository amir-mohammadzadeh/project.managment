import { useEffect, useRef, type JSX, type MouseEvent, type Ref } from "react"
import { useNavigate } from "react-router"
import type { Project } from "../global/interfaces"
import { useDispatch } from "react-redux"
import { startProject } from "../Redux/ProjectsReducer/ProjectsSlice"


export interface ComponentProp {
    selectMode: boolean,
    projectInfo: Project,
    isSelected?: boolean,
    onSelect: (payload: boolean, id: number) => void,
}

export interface HOCpassProps {
    cardSelecteHandler: (payload: boolean) => void,
    cardClickHandler: () => void,
    cardClickStatusHandler: (status: boolean) => void,
    onStart: (ev:MouseEvent<HTMLButtonElement>) => void,
    cardContent: Ref<HTMLDivElement>,
}


const ProjectCardHOC = (Component: JSX.ElementType) => {


    const NewComponent = (props: ComponentProp) => {
        const { selectMode, isSelected, projectInfo, onSelect } = props;
        const navigate = useNavigate()
        const cardContent = useRef<HTMLDivElement>(null)
        const clickAllow = useRef<boolean>(false);

        const cardClickStatusHandler = (status: boolean) => clickAllow.current = status;

        useEffect(() => {
            cardClickStatusHandler(selectMode)
        }, [selectMode])

        useEffect(() => {
            cardContent.current?.setAttribute("style", "opacity:" + (isSelected ? 0.5 : 1))
        }, [isSelected, selectMode])

        const cardSelecteHandler = (payload: boolean) => {
            const _op = payload ? 0.5 : 1;
            cardContent.current?.setAttribute("style", "opacity:" + _op)
            onSelect(payload, projectInfo.projectId)
        }

        const cardClickHandler = () => {
            if (clickAllow.current) return;
            navigate('/todo-list/' + projectInfo.projectId)
        }



        return <Component
            {...props}
            cardSelecteHandler={cardSelecteHandler}
            cardClickHandler={cardClickHandler}
            cardClickStatusHandler={cardClickStatusHandler}
            cardContent={cardContent}
        />
    }



    return NewComponent;
}
export default ProjectCardHOC