import { lazy, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { useDispatch } from 'react-redux'
import { BsCaretLeftFill, BsPencilSquare, BsTrash3Fill } from 'react-icons/bs'
import { deleteProject } from '../../Redux/ProjectsReducer/ProjectsSlice'
import './OptionsListCardOption.css' // => Code 05

const DeleteModule = lazy(() => import("../DeleteModule/DeleteModule"))

interface Prop {
    className?: string,
    projectId: number,
    statusId: number,
    onChange: (payload: boolean) => void,
}
const DELET_STATUS_KEY = 4

export const OptionsListCardOption = ({ className, onChange, projectId, statusId }: Prop) => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const isOpen = useRef<boolean>(false);
    const cardOptionMenu = useRef<HTMLDivElement>(null)
    const [deletModal, setDeleteModal] = useState(false);
    const optionContent = useRef<HTMLDivElement>(null)
    const optionButton = useRef<HTMLDivElement>(null)

    const toggleCardMenuHandler = () => {
        const cardContent = optionContent.current?.previousElementSibling;
        optionButton.current?.classList.toggle("menu_open_A11")
        cardContent?.classList.toggle("menu_open_B11")
        cardOptionMenu.current?.classList.toggle("menu_open_C11")
        if (isOpen.current) {
            onChange(false)
            isOpen.current = false;
        } else {
            onChange(true)
            isOpen.current = true;
        }
    }

    const deleteHandler = () => {
        if (statusId == DELET_STATUS_KEY) return;
        toggleCardMenuHandler()
        dispatch(deleteProject(projectId))
        setDeleteModal(false)
    }

    const editClickHandler = () => {
        if (statusId == DELET_STATUS_KEY) return;
        navigate("/edit-project/" + projectId)
    }

    return (<>
        <div ref={optionContent} className={`option-wrapper_l05 ${className || ''}`}>
            <div ref={optionButton} className="swipe-button_l05" onClick={toggleCardMenuHandler}>
                <span className="icon">
                    <BsCaretLeftFill size={'100%'} />
                </span>
            </div>

            <div ref={cardOptionMenu} className="options-content_l05">
                <div className="option-item_l05" onClick={() => statusId != 3 && setDeleteModal(true)}>
                    <span className="icon">
                        <BsTrash3Fill size={24} />
                    </span>
                    <span className="option-label_l05">
                        Delete
                    </span>
                </div>
                <hr className="menu-line_l05" />
                <div className="option-item_l05" onClick={editClickHandler}>
                    <span className="icon">
                        <BsPencilSquare size={24} />
                    </span>
                    <span className="option-label_l05">
                        Edite
                    </span>
                </div>
            </div>

        </div>
        {deletModal &&
            <DeleteModule onCancel={() => setDeleteModal(false)} onYes={deleteHandler} />
        }
    </>)
}

