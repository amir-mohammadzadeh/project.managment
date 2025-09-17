import './StatusContent.css' // => Code 13
import { useRef, type CSSProperties } from "react";

const StatusContent = ({ status, className, circlOn, circlPuls }: StatusProp) => {
    const _s = useRef<SO | undefined>(null)
    const  CIRCLE_SIZE =".75rem"
    // 1 => Completed  ///  2 => NotComplete  ///   3 => Deleted
    const Options: SO[] = [
        {
            id: 1,
            label: "New",
            color: "var(--primary)"
        },
        {
            id: 2,
            label: "Completed",
            color: "var(--green)"
        },
        {
            id: 3,
            label: "Not Complete",
            color: "var(--red)"
        },
        {
            id: 4,
            label: "Deleted",
            color: "var(--red-100)"
        }
    ]

    _s.current = Options.find(i => i.id == status);

    const circlStyles = {
        display: "inline-block",
        width: CIRCLE_SIZE,
        height: CIRCLE_SIZE,
        borderRadius: "50%",
        backgroundColor: _s.current?.color,
        "--puls-color": _s.current?.color
    } as CSSProperties

    return (
        <div className={`flex-center gap-1 ${className}`} style={{ color: _s.current?.color }}>
            {circlOn &&
                <span className={`circle_13 ${circlPuls ? "puls" : ""}`} style={circlStyles}></span>
            }
            {_s.current?.label}
        </div>
    )
}
export default StatusContent

interface StatusProp {
    status: number,
    className?: string,
    circlOn?: boolean,
    circlPuls?: boolean
}

interface SO {
    id: number,
    label: string,
    color: string
}
