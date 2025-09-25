import { useRef, useState, type ChangeEvent } from "react"
import { CgClose } from "react-icons/cg"
import { GiCheckMark } from "react-icons/gi"

interface Prop {
    text: string,
    id: number
}

const EditCard = ({ id, text }: Prop) => {
    const cardContent = useRef<HTMLDivElement | null>(null)
    const input_value = useRef("")

    const cancelHandler = () => {
        cardContent.current?.parentElement?.classList.remove("flip_action")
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
                        #{id}
                    </span>
                </div>

                <NoteEditorInput />

                <div className="footer_16">
                    <div className="btn icon cancel_16" onClick={cancelHandler}>
                        <CgClose size={20} />
                    </div>
                    <div className="btn icon confirm_16">
                        <GiCheckMark size={20} />
                    </div>
                </div>

            </div>
        </div>
    )
}


export default EditCard