import { useRef, useState, type ChangeEvent } from "react"
import { CgClose } from "react-icons/cg"
import { GiCheckMark } from "react-icons/gi"
import { IoWarning } from "react-icons/io5";
import { BsArrowCounterclockwise } from "react-icons/bs";
import type { TodoActionFunc } from "./ToDoCard"

interface Prop {
    text: string,
    noteID: number,
    onAction: TodoActionFunc
}

const EditCard = ({ noteID, text, onAction }: Prop) => {
    const cardContent = useRef<HTMLDivElement | null>(null)
    const input_value = useRef("")
    const [pending, setPending] = useState(false);
    const [error, setError] = useState(false);

    const cancelHandler = () => {
        cardContent.current?.parentElement?.classList.remove("flip_action")
        error && setError(false)
    }

    const editHandler = () => {
        setPending(true)
        const result = onAction("EDIT", {
            id: noteID,
            value: input_value.current
        })

        if (result!) {
            setPending(false)
            cancelHandler()
        } else {
            setError(true)
        }
    }

    ///////>>>>>> TEXTAREA COMPONENT <<<<<<<<<///////
    const NoteEditorInput = () => {
        const [value, setValue] = useState(text);

        const inputChangeHandler = (ev: ChangeEvent<HTMLTextAreaElement>) => {
            input_value.current = ev.target.value;
            setValue(ev.target.value)
        }

        return (
            <div className="note-editor_16">
                <textarea
                    name="noteEditor"
                    placeholder="Edit your note..."
                    dir="auto"
                    className="no-scrollbar"
                    onChange={inputChangeHandler}
                    value={value}
                />
            </div>
        )
    }
    ///////>>>>>>       E N D       <<<<<<<<<///////

    return (
        <div ref={cardContent} className="flip_card flip_back">
            <div className="editcard-content_16">

                <div className="h4 m-0">
                    Edit note
                    <span className="text-light font-md px-2">
                        #{noteID}
                    </span>
                </div>

                <NoteEditorInput />
                {error &&
                    <div className="error-box_16 icon-center">
                        <p>
                            <span className="icon">
                                <IoWarning size={50} />
                            </span>
                            Sorry, There seems to be a problem. <br />
                            Please try again.
                        </p>

                    </div>
                }
                <div className="footer_16">
                    <div className="btn icon cancel_16" onClick={cancelHandler} >
                        <CgClose size={20} />
                    </div>
                    {!error ?
                        <div className="btn icon confirm_16" onClick={editHandler}>
                            <GiCheckMark size={20} />
                        </div>
                        :
                        <div className="btn icon resend_16" onClick={editHandler}>
                            <BsArrowCounterclockwise size={20} />
                        </div>
                    }
                </div>
                {pending &&
                    <div className="loading_16 icon-center">
                        Loading...
                    </div>
                }

            </div>
        </div>
    )
}


export default EditCard