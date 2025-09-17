import './ProjectDetailes.css' // => Code 13
import StatusContent from '../StatusContent/StatusContent'


const ProjectDetailes = () => {





    return (
        <div className="detailes_14">
            <div className="detailes-content_14">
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
        </div>
    )
}
export default ProjectDetailes


const DetaileItem = ({ label, value, className }: DI) => {
    return (
        <div className={`detailes-item_14 ${className || ''}`}>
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