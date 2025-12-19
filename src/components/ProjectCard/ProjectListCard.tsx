import type { MouseEvent } from 'react'
import { useDispatch } from 'react-redux'
import { FaHourglassStart } from 'react-icons/fa6'
import StatusContent from '../StatusContent/StatusContent'
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import { deadLineCalculator } from '../AP.FormDatePicker/FormDatePicker'
import { startProject } from '../../Redux/ProjectsReducer/ProjectsSlice'
import { OptionsListCardOption } from '../OptionsContent/OptionsListCardOption'
import ProjectCardHOC, { type ComponentProp, type HOCpassProps } from '../../HOC/ProjectCardHOC'
import './ProjectListCard.css'; // => Code 11

interface Prop extends ComponentProp, HOCpassProps { }

const ProjectListCard = ({
    selectMode,
    projectInfo,
    isSelected,
    cardSelecteHandler,
    cardClickHandler,
    cardClickStatusHandler,
    cardContent
}: Prop) => {
    const dispath = useDispatch()


    const startProjectHandler = (ev: MouseEvent<HTMLButtonElement>) => {
        ev.stopPropagation()
        dispath(startProject(projectInfo.projectId))
    }

    return (
        <div className="prj-card_11">

            <div ref={cardContent} className="card-content_11" onClick={cardClickHandler}>
                <div className="h4 title_11 pointer">
                    <span>
                        {projectInfo.projectId}.
                    </span>
                    {projectInfo.title}
                </div>

                {projectInfo.statusId == 3 ?
                    <div className="value-content_11 justfy-center">
                        <button className="btn flex-center gap-2 justfy-center start-btn_11" onClick={startProjectHandler}>
                            <span className="icon">
                                <FaHourglassStart />
                            </span>
                            Start
                        </button>
                    </div>
                    : <>
                        <div className="value-content_11 justfy-center">
                            <div className="value-item_11">
                                {projectInfo.isDone}
                                <sub>
                                    Completed
                                </sub>
                            </div>
                            <div className="value-item_11">
                                {projectInfo.unfinished}
                                <sub>
                                    Not Complete
                                </sub>
                            </div>
                            <div className="value-item_11" hidden>
                                50
                                <sub>
                                    Completed
                                </sub>
                            </div>
                        </div>
                    </>}

                <div className="sub-info_11">
                    <span className="text-light font-md">
                        {projectInfo.companyName}
                    </span>
                    <hr className="line_11 m-0" />
                    <span className="text-light font-md">
                        {deadLineCalculator(projectInfo.endDate, projectInfo.calenderMode)} days left
                    </span>
                </div>

                <StatusContent status={projectInfo.statusId} className={"status_11"} />

            </div>

            {selectMode ?
                <div className="select-btn_11">
                    <CheckBoxToggle defaultValue={isSelected} onChecked={cardSelecteHandler} />
                </div>
                :
                <OptionsListCardOption onChange={cardClickStatusHandler} projectId={projectInfo.projectId} statusId={projectInfo.statusId} />
            }


        </div>
    )
}

export default ProjectCardHOC(ProjectListCard)