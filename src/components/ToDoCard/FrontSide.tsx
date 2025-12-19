import { useRef, type CSSProperties, type MouseEvent } from "react";
import { DONE_BUTTON_IMG, DONE_STAMP_IMG, TODO_BORDER_IMG } from "../../assets/path";
import { BsFillPinAngleFill, BsPin, BsTrash3 } from "react-icons/bs";
import { BiSolidEditAlt } from "react-icons/bi";
import { GiResize } from "react-icons/gi";
import { FaBell } from "react-icons/fa6";
import CheckBoxToggle from "../CheckBoxToggle/CheckBoxToggle";
import type { Notes } from "../../global/interfaces";
import type { TodoActionFunc } from "./ToDoCard";
import './FrontSide.css' // => Code 15

interface Prop {
  onAction: TodoActionFunc,
  previewMode?: boolean | false,
}
const NOT_START_KEY = 3;

const NoteCard = ({ onAction, previewMode, createTime, isDone, projectStatus, isPinned, noteId, text }: Prop & Notes) => {
  const cardContent = useRef<HTMLDivElement | null>(null)


  const isDoneHandler = async (_s: boolean) => {
    if (projectStatus == NOT_START_KEY) return;
    const card = cardContent.current?.parentElement?.parentElement;
    const _opt = { id: noteId, status: _s };
    if (_s && !previewMode) {

      card?.classList.add("card-done_15")
      setTimeout(() => {
        onAction("DONE", _opt)
        card?.classList.remove("card-done_15")
      }, 1500)

    } else onAction("DONE", _opt)
  }

  const cardPinHandler = (e: MouseEvent<HTMLDivElement>) => {
    if (isDone) return;
    e.currentTarget.classList.toggle("active_btn_15")
    onAction("PIN", {
      id: noteId,
      status: !isPinned
    })
  }

  const cardEditHandler = () => {
    if (isDone) return;
    cardContent.current?.parentElement?.classList.add("flip_action")
    onAction("EDIT")
  }

  const cardRemianderHandler = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.toggle("active_btn_15")
    onAction("REMAIND")
  }

  const cardDeleteHandler = () => {
    onAction("DELETE", { id: noteId })
  }

  const previewCardhandler = () => {
    const card = cardContent.current?.parentElement?.parentElement
    onAction("PREVIEW", { id: noteId, cardPoints: card?.getClientRects()[0] })
  }


  return (
    <div ref={cardContent} id={`noteCard_${noteId}`} className={`card-front_15 ${isDone ? "done_15" : ""} flip_card`}>

      <div className="border_15">
        <div className="img-mask" style={{ "--mask-img": `url(${TODO_BORDER_IMG})` } as CSSProperties} />
      </div>

      {isDone &&
        <div className="complet-img_15 icon-center">
          <div className="img-mask" style={{ "--mask-img": `url(${DONE_STAMP_IMG})` } as CSSProperties} />
        </div>
      }

      <div className="header_15">
        <div className="date_15 font-md">
          {createTime}
        </div>
        <div className="number_15">#{noteId}</div>
      </div>

      <div className="note-box_15 no-scrollbar">
        <p dir='auto' className={`note_15 ${previewMode ? "" : "text-collapse_15"}`}>
          {text}
        </p>

      </div>

      <div className="footer_15">
        <div className="footer-content_15">
          <div className="icon footer-btn_15" onClick={cardDeleteHandler}>
            <BsTrash3 size={18} />
          </div>
          <div className="icon footer-btn_15" onClick={cardEditHandler}>
            <BiSolidEditAlt size={18} />
          </div>
          <div className={`icon footer-btn_15 ${isPinned ? "active_btn_15" : ""}`} onClick={cardPinHandler}>

            {isPinned ?
              <BsFillPinAngleFill size={18} /> : <BsPin size={18} />
            }
          </div>
          <div className="icon footer-btn_15" onClick={cardRemianderHandler} hidden>
            <FaBell size={18} />
          </div>
          {!previewMode &&
            <div className="icon footer-btn_15" onClick={previewCardhandler}>
              <GiResize size={18} />
            </div>
          }
        </div>
        <div >
          <CheckBoxToggle
            className="done-btn_15 "
            labelClassName="img"
            defaultValue={isDone}
            onChecked={isDoneHandler}
            disabled={projectStatus == NOT_START_KEY}
          >
            <div className="img-mask" style={{ "--mask-img": `url(${DONE_BUTTON_IMG})` } as CSSProperties} />

          </CheckBoxToggle>
        </div>
      </div>

    </div>
  )
}

export default NoteCard
