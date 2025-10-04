import { useEffect, useRef, type CSSProperties } from 'react'
import ToDoCard, { type TodoActionFunc } from '../ToDoCard/ToDoCard'
import './TodoPreviewModal.css' // => Code 21
import { IoClose } from 'react-icons/io5'
import { useOutClicker } from '../../Hook/useOutsideClick'
import type { PreviewModal } from '../TodoGridContainer/TodoGridContainer'
import { useSelector } from 'react-redux'
import type { RootState } from '../../Redux/store'

interface Prop {
  onClose: () => void,
  todoHandler: TodoActionFunc
}

const TodoPreviewModal = ({ cardID, points, onClose, todoHandler }: Prop & PreviewModal) => {
  const modal_ref = useRef<HTMLElement | any>(null)
  const close_btn = useRef<HTMLDivElement>(null)
  const noteList = useSelector((state: RootState) => state._notes)
  const cardInfo = noteList.find(n => n.noteId == cardID)!
  
  const clickAction = useOutClicker(closeModalHandler)

  const styles = {
    "--x": points?.x + "px",
    "--y": points?.y + "px",
    "--w": points?.width + "px",
    "--h": points?.height + "px",
  } as CSSProperties

  useEffect(() => {
    setTimeout(() => {
      modal_ref.current?.parentElement?.classList.add("start_21")
    }, 10)

  }, [])

  function closeModalHandler() {
    modal_ref.current?.parentElement?.classList.remove("start_21")
    setTimeout(() => {
      onClose()
    }, 300)
  }

  return (
    <div className="modal-container_21" onClick={ev => clickAction(ev, modal_ref.current)}>
      <div ref={modal_ref} className="modal_21" style={styles}>
        <ToDoCard todoInfo={cardInfo} className="note-card_21" previewMode={true} onCardAction={todoHandler} />

        <div ref={close_btn} className="close-btn_21 icon-center" onClick={closeModalHandler}>
          <span className="icon">
            <IoClose size={28} />
          </span>
        </div>
      </div>
    </div>
  )
}
export default TodoPreviewModal