import ProjectCardHOC, { type ComponentProp, type HOCpassProps } from '../../HOC/ProjectCardHOC'
import { OptionsGridCardOption } from '../OptionsContent/OptionsGridCardOption'
import { deadLineCalculator } from '../AP.FormDatePicker/FormDatePicker'
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import ValueContent from '../PP.ValueContent/ValueContent'
import StatusContent from '../StatusContent/StatusContent'
import './ProjectGridCard.css' // => Code 12
import { FaHourglassStart } from 'react-icons/fa6'
import type { MouseEvent } from 'react'
import { startProject } from '../../Redux/ProjectsReducer/ProjectsSlice'
import { useDispatch } from 'react-redux'


interface Prop extends ComponentProp, HOCpassProps { }
const NOT_START_KEY = 3;

const ProjectGridCard = ({
    selectMode,
    projectInfo,
    isSelected,
    cardContent,
    cardSelecteHandler,
    cardClickHandler,
    cardClickStatusHandler,
}: Prop) => {
    //console.log(projectInfo)
    const dispath = useDispatch()


    const startProjectHandler = (ev: MouseEvent<HTMLButtonElement>) => {
        ev.stopPropagation()
        dispath(startProject(projectInfo.projectId))
    }

    return (<>
        <div className="prj-card_12">

            <div className="options-content_12">

                {selectMode ?
                    <CheckBoxToggle defaultValue={isSelected} onChecked={cardSelecteHandler} />
                    :
                    <OptionsGridCardOption onToggle={cardClickStatusHandler} projectId={projectInfo.projectId} statusId={projectInfo.statusId} />
                }

            </div>
            <div ref={cardContent} className="card-content_12" onClick={cardClickHandler}>
                <StatusContent status={projectInfo.statusId} className="status_12" circlOn />

                <div className="h4 title_12 pointer">
                    {projectInfo.title}
                </div>

                <div className="short-disc_12">
                    <div className="mb-2">
                        {projectInfo.companyName}
                    </div>

                    <div className="">
                        {deadLineCalculator(projectInfo.endDate, projectInfo.calenderMode)} days left
                    </div>
                </div>


                {projectInfo.statusId == NOT_START_KEY ? <>
                    <div>
                        <button className="btn flex-center gap-2 justfy-center start-btn_12" onClick={startProjectHandler}>
                            <span className="icon">
                                <FaHourglassStart />
                            </span>
                            Start
                        </button>
                    </div>
                </> : <>
                    <div className="value-wrapper_12">
                        <ValueContent
                            label='Completed'
                            position="center top"
                            color='var(--green)'
                            value={projectInfo.isDone}
                            totalValue={projectInfo?.isDone + projectInfo?.unfinished}
                        />
                        <ValueContent
                            label='Not Completed'
                            position="center top"
                            color='var(--red)'
                            value={projectInfo.unfinished}
                            totalValue={projectInfo.isDone + projectInfo.unfinished}
                        />
                    </div>
                </>}


            </div>
        </div>
    </>)
}
export default ProjectCardHOC(ProjectGridCard)
