import { useRef, type CSSProperties } from 'react'
import NoteCard from './FrontSide'
import EditCard from './BackSide'
import './ToDoCard.css' // => Code 15 & Code 16
import type { Notes } from '../../global/interfaces'
import { useSelector } from 'react-redux'
import type { RootState } from '../../Redux/store'


interface Prop {
  className?: string,
  todoInfo: Notes,
  previewMode?: boolean | false,
  onPreview?: (id: number, points: DOMRect | undefined) => void
}



const ToDoCard = ({ className, todoInfo, onPreview, previewMode }: Prop) => {
  const { themeId, noteId } = todoInfo;
  const THEME = useSelector((state: RootState) => state._theme)
  const cardContent = useRef<HTMLDivElement>(null)


  const cardStyles = {
    "--color-dark": THEME.find(i => i.id == themeId)?.darkColor,
    "--color-light": THEME.find(i => i.id == themeId)?.lightColor,
    "--shadow": THEME.find(i => i.id == themeId)?.shadowColor,
  }


  const cardActionsHandler = (actionName: string, ...arg: any) => {

    switch (actionName) {
      case "DONE": setCardToDone(arg[0])  // setCardToDone(arg[0])
        break
      case "PREVIEW":
        //console.log(cardContent.current?.getClientRects()[0])
        if (onPreview) onPreview(noteId, cardContent.current?.getClientRects()[0])
        break
      case "REMAIND":

        break
      case "PIN":

        break
      case "EDIT":

        break
      case "DELETE":

        break

    }
  }


  const setCardToDone = (status: boolean) => {
    if (status && !previewMode) {
      cardContent.current?.classList.add("card-done_15")
      setTimeout(() => {
        cardContent.current?.classList.remove("card-done_15")
      }, 1500)
    }
  }


  return (
    <div className={`card_15 un-selecte ${className || ""}`}
      ref={cardContent}
      style={cardStyles as CSSProperties}
    >
      <div className="flip_container flip_action-">

        <NoteCard onAction={cardActionsHandler} {...todoInfo} previewMode={previewMode} />
        <EditCard id={2} text='Lorem ipsum dolor sit amet consectetur adipisicing elit.' />

      </div>

    </div>
  )
}

export default ToDoCard