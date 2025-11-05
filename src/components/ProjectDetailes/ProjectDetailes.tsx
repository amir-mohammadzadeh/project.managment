import './ProjectDetailes.css' // => Code 13
import StatusContent from '../StatusContent/StatusContent'
import { FaCaretLeft } from 'react-icons/fa6'
import { useRef } from 'react'
import { IoClose } from 'react-icons/io5'

interface Prop {
    
}

const ProjectDetailes = ({  }: Prop) => {
    const clopse_btn = useRef<HTMLDivElement>(null)
    const detailes_ref = useRef<HTMLDivElement>(null)


    const collapseButtonHandler = () => {
        clopse_btn.current?.classList.add("collapse-active_14")
        clopse_btn.current?.parentElement?.style.setProperty("--transform", "0")
        detailes_ref.current?.parentElement?.style.setProperty("width", "100%")
        detailes_ref.current?.parentElement?.style.setProperty("backdrop-filter", "blur(3px)")
    }
    
    const closeDetiles = () => {
        clopse_btn.current?.classList.remove("collapse-active_14")
        clopse_btn.current?.parentElement?.style.removeProperty("--transform")
        setTimeout(()=>{

            detailes_ref.current?.parentElement?.style.removeProperty("width")
            detailes_ref.current?.parentElement?.style.removeProperty("backdrop-filter")
        },300)
    }


    return (
        <div ref={detailes_ref} className="detailes_14">
            <div className="detailes-content_14 no-scrollbar">
                <div className="h4 title_14">
                    Project Name
                </div>

                <StatusContent status={1} className='status_14' circlOn circlPuls />

                <DetaileItem label='Company' value='Name of company' />
                <DetaileItem label='Start At' value='1404/02/01 - 12:00' />
                <DetaileItem label='Deadline' value='30 day left' />
                <DetaileItem label='End At' value='1404/03/01 - 12:00' />
                <DetaileItem label='Discription' value='Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, molestias.' />


            </div>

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