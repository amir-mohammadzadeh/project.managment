import { useEffect, useRef } from 'react'
import './FooterButon.css' // => Code f17
import type { ButtonsSetting, FooterProps } from './interfaces'


const FooterButon = ({ title, onClick, status, children, className = "" }: FooterProps) => {
    const button = useRef<HTMLDivElement>(null)
    const btnDisable = useRef<boolean>(false)

    const setting = {
        "CONFIRM": {
            hidden: status != "NORMAL" ? true : false,
            className: "confirm_f17"
        },
        "RESET": {
            hidden: status == "NORMAL" ? true : false,
            className: "reset_f17"
        },
        "CANCEL": {
            hidden: false,
            className: "cancel_f17"
        },
    } as ButtonsSetting;


    useEffect(() => {
        button.current?.classList.add(setting[title].className)
        if (status == "SENDING") {
            button.current?.classList.add("disable_f17")
            btnDisable.current = true;
        } else {
            button.current?.classList.remove("disable_f17")
            btnDisable.current = false;
        }
    }, [status])


    const clickHandler = () => {
        if (!btnDisable.current) onClick()
    }


    if (setting[title].hidden) return null;
    return (
        <div ref={button} className={`btn footer-button_f17 icon-center ${className}`} onClick={clickHandler}>
            <span className="icon">
                {children}
            </span>
        </div>
    )
}

export default FooterButon