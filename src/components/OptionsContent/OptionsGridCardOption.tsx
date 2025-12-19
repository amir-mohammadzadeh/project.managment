import { lazy, useId, useRef, useState } from "react"
import { useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { BsPencilSquare, BsTrash3Fill } from "react-icons/bs"
import { deleteProject } from "../../Redux/ProjectsReducer/ProjectsSlice";
import './OptionsGridCardOption.css' // => Code g05

const DeleteModule = lazy(() => import("../DeleteModule/DeleteModule"));


interface Props {
    projectId:number,
    statusId: number,
    onToggle: (status: boolean) => void,
}

const DELET_STATUS_KEY = 4

export const OptionsGridCardOption = ({ onToggle,projectId,statusId }: Props) => {
    const id = useId()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const input_ref = useRef<HTMLInputElement>(null)
    const optionContent = useRef<HTMLDivElement>(null)
    const [optionMenuOpen, setOptionMenuOpen] = useState(false);
    const [deletModal, setDeletModal] = useState(false);

    const menuButtonToggle = (check: boolean) => {
        const cardContent = optionContent.current?.parentElement?.nextElementSibling;
        onToggle(check)
        setOptionMenuOpen(check)
        check ?
            cardContent?.setAttribute("style", "filter: blur(2px)")
            :
            cardContent?.removeAttribute("style")
    }

    const inputCahngeHandler = (e: React.ChangeEvent<HTMLInputElement>) => menuButtonToggle(e.target.checked);


    const deleteHandler = () => {
        if(statusId == DELET_STATUS_KEY ) return;
        dispatch(deleteProject(projectId))
        menuButtonToggle(false)
        setDeletModal(false)
    }

    const cardEditHandler = () => {
        if (statusId == DELET_STATUS_KEY) return;
        navigate("/edit-project/" + projectId)
    }


    return (<>
        <div ref={optionContent} className="menu-wrapper_g05">
            <div>
                <input type="checkbox" ref={input_ref} className="option-input_g05" checked={optionMenuOpen} onChange={inputCahngeHandler} id={`${id}gpco`} />
                <label htmlFor={`${id}gpco`} className="menu-button_g05">
                    <span className="dote_g05"></span>
                    <span className="dote_g05"></span>
                    <span className="dote_g05"></span>
                </label>
            </div>
            {optionMenuOpen &&

                <div className="option-content_g05">
                    <div className="icon op-item_g05" onClick={() => setDeletModal(true)}>
                        <BsTrash3Fill size={18} />
                    </div>
                    <div className="icon op-item_g05" onClick={cardEditHandler}>
                        <BsPencilSquare size={18} />
                    </div>
                </div>
            }
        </div>
        {deletModal &&
            <DeleteModule onCancel={() => setDeletModal(false)} onYes={deleteHandler} />
        }
    </>)
}