import { useRef, useState, type ChangeEvent, type MouseEventHandler } from 'react'
import './ProjectListCard.css' // => Code 11
import type React from 'react'
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import StatusContent from '../StatusContent/StatusContent'
import { OptionsListCardOption } from '../OptionsContent/OptionsListCardOption'

interface Prop { 
    selectMode:boolean,
}

const ProjectListCard = ({ selectMode }: Prop) => {
    const cardOptionMenu = useRef<HTMLDivElement>(null)
    const cardContent = useRef<HTMLDivElement>(null)

    const toggleCardMenuHandler = (e: React.MouseEvent<HTMLDivElement>) => {
        const btn = e.currentTarget;
        const parent = btn?.previousElementSibling;
        console.dir(btn)
        btn.classList.toggle("menu_open_A11")
        parent?.classList.toggle("menu_open_B11")
        cardOptionMenu.current?.classList.toggle("menu_open_C11")
    }

    const cardSelecteHandler = (payload: boolean) => {
        const _op = payload ? 0.6 : 1;
        cardContent.current?.setAttribute("style", "opacity:" + _op)
    }


    return (
        <div className="prj-card_11">

            <div ref={cardContent} className="card-content_11">
                <div className="h4 title_11">
                    <span>
                        1.
                    </span>
                    Project Name
                </div>

                <div className="value-content_11">
                    <div className="value-item_11">
                        50
                        <sub>
                            Completed
                        </sub>
                    </div>
                    <div className="value-item_11">
                        50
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

                <div className="sub-info_11">
                    <span className="text-light font-md">
                        هوشممند سازان فلان
                    </span>
                    <span className="text-light font-md">
                        30 day left
                    </span>
                </div>

                <StatusContent status={2} className={"status_11"} />


            </div>

            {selectMode ?
                <div className="select-btn_11">
                    <CheckBoxToggle onChecked={cardSelecteHandler} />
                </div>
                :
            <OptionsListCardOption />
            }


         


        </div>
    )
}

export default ProjectListCard