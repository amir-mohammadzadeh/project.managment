import { useSelector } from 'react-redux';
import { type CSSProperties } from "react";
import type { RootState } from '../../Redux/store';
import './StatusContent.css' // => Code 13

interface StatusProp {
    status: number,
    className?: string,
    circlOn?: boolean,
    circlPuls?: boolean
}


const StatusContent = ({ status, className, circlOn, circlPuls }: StatusProp) => {
    const CIRCLE_SIZE = ".75rem";

    const statusList = useSelector((state: RootState) => state._projectStatus)
    const _status = statusList.find(s => s.key == status)

    const STATUS_COLOR = Options.find(i => i.id == _status?.key)?.color;

    const circlStyles = {
        display: "inline-block",
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: "50%",
        backgroundColor: STATUS_COLOR,
        "--puls-color": STATUS_COLOR
    } as CSSProperties

    return (
        <div className={`flex-center gap-1 ${className}`} style={{ color: STATUS_COLOR }}>
            {circlOn &&
                <span className={`circle_13 ${circlPuls ? "puls" : ""}`} style={circlStyles}></span>
            }
            {_status?.title}
        </div>
    )
}
export default StatusContent


// 1 => NotComplete   ///  2 => Completed  ///   3 => Deleted  ///   4 =>  New
const Options = [
    {
        id: 1,
        color: "var(--red)"
    },
    {
        id: 2,
        color: "var(--green)"
    },
    {
        id: 3,
        color: "var(--red-100)"
    },
    {
        id: 4,
        color: "var(--primary)"
    },
]