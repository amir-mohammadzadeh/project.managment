import { useRef } from 'react'
import { useNavigate } from 'react-router'
import { OptionsGridCardOption } from '../OptionsContent/OptionsGridCardOption'
import { deadLineCalculator } from '../AP.FormDatePicker/FormDatePicker'
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import ValueContent from '../PP.ValueContent/ValueContent'
import StatusContent from '../StatusContent/StatusContent'
import type { Project } from '../../global/interfaces'
import './ProjectGridCard.css' // => Code 12

interface Prop {
    selectMode: boolean,
    projectInfo: Project
}


const ProjectGridCard = ({ selectMode, projectInfo }: Prop) => {
    const navigate = useNavigate()
    const cardContent = useRef<HTMLDivElement>(null)
    const clickAllow = useRef<boolean>(false);

    const optionToggleHandler = (status: boolean) => clickAllow.current = status;

    const cardSelecteHandler = (payload: boolean) => {
        const _op = payload ? 0.5 : 1;
        cardContent.current?.setAttribute("style", "opacity:" + _op)
    }

    const cardClickHandler = () => {
        if (clickAllow.current) return;
        navigate('/todo-list/' + projectInfo.projectId)
    }


    return (<>
        <div className="prj-card_12">

            <div className="options-content_12">

                {selectMode ?
                    <CheckBoxToggle onChecked={cardSelecteHandler} />
                    :
                    <OptionsGridCardOption onToggle={optionToggleHandler} projectId={projectInfo.projectId} statusId={projectInfo.statusId} />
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
                        {deadLineCalculator(projectInfo.endDate , projectInfo.calenderMode)} days left
                    </div>
                </div>


                <div className="value-wrapper_12">
                    <ValueContent
                        label='Completed'
                        position="center top"
                        color='var(--green)'
                        value={projectInfo.isDone}
                        totalValue={projectInfo.isDone + projectInfo.unfinished}
                    />
                    <ValueContent
                        label='Not Completed'
                        position="center top"
                        color='var(--red)'
                        value={projectInfo.unfinished}
                        totalValue={projectInfo.isDone + projectInfo.unfinished}
                    />

                </div>

            </div>


        </div>


    </>)
}
export default ProjectGridCard
