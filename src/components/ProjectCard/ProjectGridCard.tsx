import { useEffect, useRef, useState, type CSSProperties } from 'react'
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import StatusContent from '../StatusContent/StatusContent'
import './ProjectGridCard.css' // => Code 12
import { useNavigate } from 'react-router'
import { useSelector } from 'react-redux'
import { OptionsGridCardOption } from '../OptionsContent/OptionsGridCardOption'
import ValueContent from '../PP.ValueContent/ValueContent'

export interface Prop {
    selectMode:boolean,
}


const ProjectGridCard = ({ selectMode }: Prop) => {
    const navigate = useNavigate()
    const t = useSelector((state:any) => state._men)

    const cardContent = useRef<HTMLDivElement>(null)
    //const [selectMode, setSelectMode] = useState(false);

    const optionToggleHandler = (status: boolean) => {
        status ?
            cardContent.current?.setAttribute("style", "filter: blur(2px)")
            :
            cardContent.current?.removeAttribute("style")
    }

    const cardEditHandler = () => {
        console.log("Edit function")
    }

    const cardDeleteHandler = () => {
        console.log("Delete  function")
    }

    const cardSelecteHandler = (payload: boolean) => {
        const _op = payload ? 0.5 : 1;
        cardContent.current?.setAttribute("style", "opacity:" + _op)
    }
    console.log('ard render')

    const cardClickHandler = () => {
        //navigate('/todo-list/1')
        console.log("card clicked...")
    }


    return (
        <div className="prj-card_12">

            <div className="options-content_12">


                {selectMode ?
                    <CheckBoxToggle onChecked={cardSelecteHandler} />
                    :
                    <OptionsGridCardOption onToggle={optionToggleHandler} onDelete={cardDeleteHandler} onEdit={cardEditHandler} />
                }

            </div>
            <div ref={cardContent} className="card-content_12" onClick={cardClickHandler}>
                <StatusContent status={1} className="status_12" circlOn />


                <div className="h4 title_12">
                    Project Name
                </div>


                <div className="short-disc_12">
                    <div className="mb-2">
                        Name of company
                    </div>

                    <div className="">
                        30 day left
                    </div>
                </div>


                <div className="value-wrapper_12">
                    <ValueContent
                        label='Completed'
                        position="center top"
                        color='var(--green)'
                        value={10}
                        totalValue={50}
                    />
                    <ValueContent
                        label='Not Completed'
                        position="center top"
                        color='var(--red)'
                        value={40}
                        totalValue={50}
                    />

                </div>

            </div>


        </div>
    )
}
export default ProjectGridCard
