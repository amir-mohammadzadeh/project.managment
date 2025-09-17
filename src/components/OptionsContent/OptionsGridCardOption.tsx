import { useId, useRef, useState } from "react"
import { BsPencilSquare, BsTrash3Fill } from "react-icons/bs"
import './OptionsGridCardOption.css' // => Code g05


interface Props {
    onToggle: (status: boolean) => void,
    onDelete: () => void,
    onEdit: () => void
}


export const OptionsGridCardOption = ({ onToggle, onDelete, onEdit }: Props) => {
    

    const input_ref = useRef<HTMLInputElement>(null)
    const flag = useRef<boolean>(false)
    const elem_1 = useRef<HTMLDivElement>(null)
    const elem_2 = useRef<HTMLDivElement>(null)
    const elem_3 = useRef<HTMLDivElement>(null)

    const id = useId()
    const [test, setTest] = useState(false);

    const menuButtonToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
        onToggle(e.target.checked)
        setTest(e.target.checked)

    }
    /*
        useEffect(() => {
            
            if (test && flag) {
                activeClickeAction()
            }
            else {
                flag.current = true;
                disableClickeAction()
            }
        }, [test])*/

    const closeMenu = () => {
        onToggle(false)
        setTest(false)

    }

    //const { content_ref, activeClickeAction, disableClickeAction } = useOutsideClick(closeMenu, ["test_1", "test_2", "test_3"])


    //ref={content_ref}

    return (
        <div className="menu-wrapper_g05">
            <div ref={elem_1} id='test_1'>
                <input type="checkbox" ref={input_ref} className="option-input_g05" onChange={menuButtonToggle} id={`${id}gpco`} />
                <label htmlFor={`${id}gpco`} className="menu-button_g05">
                    <span className="dote_g05"></span>
                    <span className="dote_g05"></span>
                    <span className="dote_g05"></span>
                </label>
            </div>
            {test &&

                <div className="option-content_g05">
                    <div ref={elem_2} className="icon op-item_g05" onClick={onDelete} id='test_2'>
                        <BsTrash3Fill size={18} />
                    </div>
                    <div ref={elem_3} className="icon op-item_g05" onClick={onEdit} id='test_3'>
                        <BsPencilSquare size={18} />
                    </div>
                </div>
            }
        </div>
    )
}