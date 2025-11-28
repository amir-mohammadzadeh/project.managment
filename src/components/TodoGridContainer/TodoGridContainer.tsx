import { useEffect, useMemo, useRef, useState } from 'react';
//import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { deleteNote, editTodoNote, setTodoDone, setTodoList, setTodoPin } from '../../Redux/TodoRedux/TodoSlice';
import type { Notes } from '../../global/interfaces';
import type { RootState } from '../../Redux/store';
import ToDoCard from '../ToDoCard/ToDoCard';
import TodoPreviewModal from '../TodoPreviewModal/TodoPreviewModal';
import DeleteModule from '../DeleteModule/DeleteModule';
import DATA from "../../assets/data.json"
import { useParams } from 'react-router';

interface Prop {
    className?: string | ""
}

export type PreviewModal = {
    open?: boolean,
    cardID?: number,
    points?: DOMRect | undefined
}

const TodoGridContainer = ({ className }: Prop) => {
    const params = useParams()
    const dispatch = useDispatch()
    const [pending, setPending] = useState(true);
    const [deleteCard, setDeleteCard] = useState({ show: false, id: null });
    const [preview, setCardPreview] = useState<PreviewModal | null>(null);
    const content = useRef<HTMLDivElement>(null);
    const THEME = useSelector((state: RootState) => state._theme)
    const NoteList = useSelector((state: RootState) => state._notes)


    useEffect(() => {
        (deleteCard.show || preview?.open) ?
            content.current?.parentElement?.style.setProperty("z-index", "unset") :
            content.current?.parentElement?.style.removeProperty("z-index");
    }, [deleteCard, preview])

    useEffect(() => {
        todoListGenrator(getData())
    }, [])

    useEffect(() => {
        if (preview?.open) togglePreviewCardToDone()
    }, [NoteList])


    ///____________ Get Data from Servar ________________///
    const getData = () => {
        const _pID = params.projectID;
        return DATA.notes.filter(i => i.projectID == Number(_pID)).reverse()
    }

    ///_________ Create and set list of Todos ____________///
    const todoListGenrator = async (firstData: Notes[]) => {
        setPending(true)

        const _lists = {
            data: firstData,
            themeIdList: themeGenrator(firstData.length)
        }
        dispatch(setTodoList(_lists))
        setPending(false)
    }

    ///_______ Create and return list of Themeids __________///
    const themeGenrator = (size: number) => {
        let copy = THEME.map(i => i.id);
        let idList = [] as number[];

        while (idList.length < size) {
            if (copy.length < 1) { copy = THEME.map(i => i.id); }
            let idx = Math.floor(Math.random() * copy.length)
            let item = copy[idx]
            if (item != idList[idList.length]) {
                copy.splice(idx, 1)
                idList.push(item)
            }
        }

        return idList;
    }


    const cardActionsHandler = (actionName: string, options: any) => {

        switch (actionName) {
            case "DONE":
                dispatch(setTodoDone({ id: options.id, value: options.status }))
                break
            case "PREVIEW":
                previewCard(options.id, options.cardPoints)
                break
            //case "REMAIND":
            //    Coming soon...
            //    break
            case "PIN":
                dispatch(setTodoPin({ id: options.id, value: options.status }))
                break
            case "EDIT":
                dispatch(editTodoNote({ ...options }))
                return true;
            case "DELETE":
                setDeleteCard({ show: true, id: options.id })
                break
        }
    }

    //- - - - - - Delete Handler - -  - - - -\\
    const cardDeleteHandler = () => {
        dispatch(deleteNote(deleteCard.id))
        setDeleteCard({ show: false, id: null })
    }

    const onCancelDeleteAction = () => setDeleteCard({ show: false, id: null })

    //- - - - - - Preview Handler - -  - - - -\\
    const previewCard = (cardId: number, points: DOMRect | undefined) => {
        setCardPreview({
            open: true,
            cardID: cardId,
            points: points
        })
    }

    const closePreview = () => setCardPreview(null)

    const togglePreviewCardToDone = () => {
        const id = preview?.cardID
        const cardElement = content.current?.querySelector(`#noteCard_${id}`)
        setCardPreview({
            open: true,
            cardID: id,
            points: cardElement?.getClientRects()[0]
        })
    }

    ///===========>   Todo List    <===========\\\
    const NotesCotent = useMemo(() => {
        return NoteList.map(note =>
            <ToDoCard key={note.noteId} todoInfo={note} onCardAction={cardActionsHandler} />
        )
    }, [NoteList])

    return (<>
        <div ref={content} className={className}>

            {pending &&
                <div className="">
                    Loading...
                </div>
            }

            {!pending && NotesCotent}

            {!pending && NoteList.length == 0 &&
                <div className="empty-notes_p2 icon-center">
                    <span className="h1 m-0 text-light">
                        No notes added yet....
                    </span>
                </div>
            }

        </div>
        {preview?.open &&
            <TodoPreviewModal
                cardID={preview.cardID}
                points={preview.points}
                onClose={closePreview}
                todoHandler={cardActionsHandler}
            />
        }
        {deleteCard?.show &&
            <DeleteModule onYes={cardDeleteHandler} onCancel={onCancelDeleteAction} />
        }
    </>)
}
export default TodoGridContainer