import { useRef, type CSSProperties } from 'react'
import NoteCard from './FrontSide'
import EditCard from './BackSide'
import type { Notes } from '../../global/interfaces'
import type { RootState } from '../../Redux/store'
import { useSelector } from 'react-redux'
import './ToDoCard.css' // => Code 15 & Code 16


interface Prop {
  className?: string,
  todoInfo: Notes,
  previewMode?: boolean | false,
  onCardAction: TodoActionFunc
}

interface ActionOptions {
  id: number,
  status: boolean,
  cardPoints: DOMRect
}

export type TodoActionFunc = (actionName: string, options?: ActionOptions | any) => void ;

const ToDoCard = ({ className, todoInfo, onCardAction, previewMode }: Prop) => {
  const { themeId } = todoInfo;
  const THEME = useSelector((state: RootState) => state._theme)
  const cardContent = useRef<HTMLDivElement>(null)

  const themeInfo = THEME.find(i => i.id == themeId);
  const cardStyles = {
    "--color-dark": themeInfo?.darkColor,
    "--color-light": themeInfo?.lightColor,
    "--shadow": themeInfo?.shadowColor,
  }


  return (
    <div className={`card_15 un-selecte ${className || ""}`}
      ref={cardContent}
      style={cardStyles as CSSProperties}
    >
      <div className="flip_container flip_action-">

        <NoteCard onAction={onCardAction} {...todoInfo} previewMode={previewMode} />
        <EditCard id={2} text='Lorem ipsum dolor sit amet consectetur adipisicing elit.' />

      </div>

    </div>
  )
}

export default ToDoCard