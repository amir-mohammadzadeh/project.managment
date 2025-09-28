import { useEffect, useMemo, useRef, useState } from 'react';
import ToDoCard from '../ToDoCard/ToDoCard';
import TodoPreviewModal from '../TodoPreviewModal/TodoPreviewModal';
import DATA from "../../assets/data.json"
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../Redux/store';
import { useParams } from 'react-router';
import { setTodoList } from '../../Redux/TodoRedux/TodoSlice';
import type { Notes } from '../../global/interfaces';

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
    const [preview, setCardPreview] = useState<Preview | null>(null);
    const content = useRef<HTMLDivElement>(null);


    const t = useSelector((state: RootState) => state._theme)
    const notes = useSelector((state: RootState) => state._notes)

    useEffect(() => {
        todoListGenrator(getData(1), true)
    }, [])

    /*
    useEffect(() => {
        todoListGenrator(notes, false)
    }, [notes])
    */

    ///____________ Get Data from Servar ________________///
    const getData = (id: number) => {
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
        let copy = t.map(i => i.id);
        let idList = [] as number[];

        while (idList.length < size) {
            if (copy.length < 1) { copy = t.map(i => i.id); }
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

    const previewCard = (cardId: number, points: DOMRect | undefined) => {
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

    const NotesCotent = useMemo(() => {
        return notes.map(note =>
            <ToDoCard key={note.noteId} todoInfo={note} onPreview={previewCard} />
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
            <TodoPreviewModal cardInfo={preview.cardInfo} cardPoints={preview.points} onClose={closePreview} />
        }
    </>)
}
export default TodoGridContainer