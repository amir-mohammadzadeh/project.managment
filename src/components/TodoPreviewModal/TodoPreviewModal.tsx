import { useEffect, useRef, type CSSProperties } from 'react'
import type { Notes } from '../../global/interfaces'
import ToDoCard, { type TodoActionFunc } from '../ToDoCard/ToDoCard'
import './TodoPreviewModal.css' // => Code 21
import { IoClose } from 'react-icons/io5'
import { useOutClicker } from '../../Hook/useOutsideClick'

interface Prop {
  cardPoints: DOMRect | undefined,
  cardInfo: Notes,
  onClose: () => void,
  todoHandler: TodoActionFunc
}

const TodoPreviewModal = ({ cardPoints, cardInfo, onClose, todoHandler }: Prop) => {
  const modal_ref = useRef<HTMLElement | any>(null)
  const close_btn = useRef<HTMLDivElement>(null)
  const clickAction = useOutClicker(closeModalHandler)


  const styles = {
    "--x": cardPoints?.x + "px",
    "--y": cardPoints?.y + "px",
    "--w": cardPoints?.width + "px",
    "--h": cardPoints?.height + "px",
  } as CSSProperties

  useEffect(() => {
    setTimeout(() => {
      modal_ref.current?.parentElement?.style.setProperty("backdrop-filter", "blur(2px)")
      modal_ref.current?.removeAttribute("style")
      close_btn.current?.classList.add("show-btn_21")
    }, 10)
  }, [])

  function closeModalHandler() {
    let y: any = JSON.stringify(styles)
    y = y.replace(/[{}"]/g, "").replaceAll(",", ";")
    modal_ref.current?.setAttribute("style", y)
    modal_ref.current?.parentElement?.style.removeProperty("backdrop-filter")
    close_btn.current?.classList.remove("show-btn_21")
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