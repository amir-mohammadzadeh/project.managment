import {useRef } from 'react'
import { BsCaretLeftFill, BsPencilSquare, BsTrash3Fill } from 'react-icons/bs'
import './OptionsListCardOption.css' // => Code 05

interface Prop{
    className?: string
}


export const OptionsListCardOption = ({ className }:Prop )=> {

    const cardOptionMenu = useRef<HTMLDivElement>(null)

    const toggleCardMenuHandler = (e: React.MouseEvent<HTMLDivElement>) => {
        const btn = e.currentTarget;
        const parent = btn?.parentElement?.previousElementSibling;
        //console.dir(parent)
        btn.classList.toggle("menu_open_A11")
        parent?.classList.toggle("menu_open_B11")
        cardOptionMenu.current?.classList.toggle("menu_open_C11")
    }

    return (
        <div className={`option-wrapper_l05 ${className || ''}`}>
            <div className="swipe-button_l05" onClick={toggleCardMenuHandler}>
                <span className="icon">
                    <BsCaretLeftFill size={'100%'} />
                </span>
            </div>

            <div ref={cardOptionMenu} className="options-content_l05">
                <div className="option-item_l05">
                    <span className="icon">
                        <BsTrash3Fill size={24} />
                    </span>
                    <span className="option-label_l05">
                        Delete
                    </span>
                </div>
                <hr className="menu-line_l05" />
                <div className="option-item_l05">
                    <span className="icon">
                        <BsPencilSquare size={24} />
                    </span>
                    <span className="option-label_l05">
                        Edite
                    </span>
                </div>
            </div>

        </div>
    )
}

