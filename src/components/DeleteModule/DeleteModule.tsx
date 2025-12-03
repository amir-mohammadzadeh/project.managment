import './DeleteModule.css' // Code => 09
import { useRef, type MouseEvent } from 'react'
import { useOutClicker } from '../../Hook/useOutsideClick'
import { IoTrash } from 'react-icons/io5'

interface Prop {
    onCancel: () => void,
    onYes: () => void,
    msg?: string,
}

const DeleteModule = ({ onCancel, onYes, msg }: Prop) => {
    const modal_ref = useRef<HTMLDivElement | null>(null)

    const closeAction = useOutClicker(onCancel)

    const modalOutClockHandler = (ev: MouseEvent) => closeAction(ev, modal_ref.current)

    return (
        <div onClick={modalOutClockHandler} className="modal_conteainer un-selecte">
            <div ref={modal_ref} className="delete-card_09">
                <div className="icon_09 icon-center">
                    <span className="icon">
                        <IoTrash size={40} />
                    </span>
                </div>
                <div className="body_09">
                    <div className="h4 m-0">
                        Delete Todo?
                    </div>
                    <p className="text-light m-0">
                        {msg ? msg : 'Are you sure you want to delete this "Note" ?!'}
                    </p>
                </div>
                <div className="buttons_09">
                    <div className="btn cancel-btn_09" onClick={onCancel}>
                        Cancel
                    </div>
                    <div className="btn delete-btn_09" onClick={onYes}>
                        Delete
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DeleteModule