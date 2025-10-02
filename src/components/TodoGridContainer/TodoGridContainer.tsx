import { useEffect, useMemo, useRef, useState } from 'react';
import ToDoCard from '../ToDoCard/ToDoCard';
import TodoPreviewModal from '../TodoPreviewModal/TodoPreviewModal';
import DATA from "../../assets/data.json"
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../Redux/store';
import { useParams } from 'react-router';
import { deleteNote, setTodoDone, setTodoList, setTodoPin } from '../../Redux/TodoRedux/TodoSlice';
import type { Notes } from '../../global/interfaces';
import DeleteModule from '../DeleteModule/DeleteModule';

interface Prop {
    className?: string | ""
}

interface Preview {
    show: boolean,
    cardInfo: Notes,
    points: DOMRect | undefined
}

const TodoGridContainer = ({ className }: Prop) => {
    const params = useParams()
    const dispatch = useDispatch()
    const [pending, setPending] = useState(true);
    const [deleteCard, setDeleteCard] = useState({ show: false, id: null });
    const [preview, setCardPreview] = useState<Preview | null>(null);
    const content = useRef<HTMLDivElement>(null);
    const actionFlag = useRef<boolean>(false)

    const THEME = useSelector((state: RootState) => state._theme)
    const notes = useSelector((state: RootState) => state._notes)

    useEffect(() => {
        deleteCard.show ?
            content.current?.parentElement?.style.setProperty("z-index", "unset") :
            content.current?.parentElement?.style.removeProperty("z-index");
    }, [deleteCard])

    useEffect(() => {
        todoListGenrator(getData(1), true)
    }, [])


    useEffect(() => {
        if (actionFlag.current) {
            actionFlag.current = false;
            todoListGenrator(notes, false)
        }
    }, [notes])


    ///____________ Get Data from Servar ________________///
    const getData = (id: number) => {
        const _p = params.projectId;
        return DATA.notes.filter(i => i.projectID == id).reverse()
    }

    ///_________ Create and set list of Todos ____________///
    const todoListGenrator = (firstData: Notes[], addTheme: boolean) => {
        if (firstData.length == 0) {
            dispatch(setTodoList([]))
            setPending(false)
            return;
        }
        const [pin, todo, done] = [
            firstData.filter(i => i.isPinned && !i.isDone),
            firstData.filter(i => !i.isDone && !i.isPinned),
            firstData.filter(i => i.isDone)
        ]
        let newData = [...pin, ...todo, ...done];

        if (addTheme) {
            const themIdList = themeGenrator(firstData.length)
            newData = newData.map((item, idx) => {
                return { ...item, themeId: themIdList[idx] }
            })
        }

        dispatch(setTodoList(newData))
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

        //console.log(idList)
    }


    const cardActionsHandler = (actionName: string, options: any) => {

        switch (actionName) {
            case "DONE":
                actionFlag.current = true;
                dispatch(setTodoDone({ id: options.id, value: options.status }))
                //togglePreviewCardToDone()
                break
            case "PREVIEW":
                previewCard(options.id, options.cardPoints)
                break
            case "REMAIND":

                break
            case "PIN":
                actionFlag.current = true;
                dispatch(setTodoPin({ id: options.id, value: options.status }))
                break
            case "EDIT":

                break
            case "DELETE":
                actionFlag.current = true;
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
        const y = content.current?.parentElement?.querySelector("#test_3")
        console.log(y)
        const note = notes.find(i => i.noteId == cardId)!
        setCardPreview({
            show: true,
            cardInfo: note,
            points: points
        })
    }

    const closePreview = () => {
        setCardPreview(null)
    }

    const togglePreviewCardToDone = () => {
        const _ni = { ...preview?.cardInfo, isDone: !preview?.cardInfo.isDone }
        setCardPreview({
            show: true,
            cardInfo: _ni,
            points: preview?.points
        } as Preview)
    }

    ///===========>   Todo List    <===========\\\
    const NotesCotent = useMemo(() => {
        console.log("cards")
        return notes.map(note =>
            <ToDoCard key={note.noteId} todoInfo={note} onCardAction={cardActionsHandler} />
        )
    }, [notes])

    return (<>
        <div ref={content} className={className}>

            {pending &&
                <div className="">
                    Loading...
                </div>
            }

            {!pending && NotesCotent}

            {!pending && notes.length == 0 &&
                <div className="">
                    No Note....
                </div>
            }

        </div>
        {preview?.show &&
            <TodoPreviewModal
                cardInfo={preview.cardInfo}
                cardPoints={preview.points}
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