import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router'
import { IoClose } from 'react-icons/io5'
import { useDispatch } from 'react-redux'
import { deadLineCalculator } from '../AP.FormDatePicker/FormDatePicker'
import { startProject } from '../../Redux/ProjectsReducer/ProjectsSlice'
import { getProjectById_Request } from '../../assets/dataCenter'
import { FaCaretLeft, FaHourglassStart } from 'react-icons/fa6'
import StatusContent from '../StatusContent/StatusContent'
import type { ProjectData } from '../../global/interfaces'
import './ProjectDetailes.css' // => Code 13

interface Prop {

}

const ProjectDetailes = ({ }: Prop) => {
    const dispath = useDispatch()
    const params = useParams()
    const clopse_btn = useRef<HTMLDivElement>(null)
    const detailes_ref = useRef<HTMLDivElement>(null)
    const [projectInfo, setProjectInfo] = useState<ProjectData | null>(null);

    ///____________ Get Data from Servar ________________///
    const getData = async () => {
        const _pID = params.projectID;
        let project = await getProjectById_Request(Number(_pID))!
        setProjectInfo(project)
    }

    useEffect(() => {
        getData()
    }, [params])

    const collapseButtonHandler = () => {
        clopse_btn.current?.classList.add("collapse-active_14")
        clopse_btn.current?.parentElement?.style.setProperty("--transform", "0")
        detailes_ref.current?.parentElement?.style.setProperty("width", "100%")
        detailes_ref.current?.parentElement?.style.setProperty("backdrop-filter", "blur(3px)")
    }

    const closeDetiles = () => {
        clopse_btn.current?.classList.remove("collapse-active_14")
        clopse_btn.current?.parentElement?.style.removeProperty("--transform")
        setTimeout(() => {
            detailes_ref.current?.parentElement?.style.removeProperty("width")
            detailes_ref.current?.parentElement?.style.removeProperty("backdrop-filter")
        }, 300)
    }

    const startProjectHandler = () => {
        dispath(startProject(projectInfo?.projectId))
    }

    return (
        <div ref={detailes_ref} className="detailes_14 flex-column gap-2">
            <div className="detailes-content_14 no-scrollbar">
                <div className="h4 title_14">
                    {projectInfo?.title}
                </div>

                <StatusContent status={projectInfo?.statusId!} className='status_14' circlOn circlPuls />

                <DetaileItem label='Company' value={projectInfo?.companyName!} />
                <DetaileItem label='Start At' value={projectInfo?.startDate!} />
                <DetaileItem label='Deadline' value={`${deadLineCalculator(projectInfo?.endDate, projectInfo?.calenderMode)!} days left`} />
                <DetaileItem label='End At' value={projectInfo?.endDate!} />
                <DetaileItem label='Discription' value={projectInfo?.discription!} />


            </div>
            {projectInfo?.statusId == 3 &&
                <div className="px-4">
                    <button className="btn  flex-center gap-2 justfy-center mb-2 start-btn_14" onClick={startProjectHandler}>
                        <span className="icon">
                            <FaHourglassStart />
                        </span>
                        Start
                    </button>
                </div>
            }

            <div ref={clopse_btn} className="collapse-btn_14 icon-center" onClick={collapseButtonHandler}>
                <span className="icon">
                    <FaCaretLeft size={28} />
                </span>
            </div>

            <div className="close-btn_14 icon-center" onClick={closeDetiles}>
                <span className="icon">
                    <IoClose size={24} />
                </span>
            </div>

        </div>
    )
}
export default ProjectDetailes


const DetaileItem = ({ label, value, className }: DI) => {
    return (
        <div className={`detailes-item_14 ${className || ''}`} >
            <span className="label_14">
                {label}:
            </span>
            <span className="value_14">
                {value}
            </span>
        </div>
    )
}

interface DI {
    className?: string,
    label: string,
    value: string
}