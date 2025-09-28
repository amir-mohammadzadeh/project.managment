import { useRef, type CSSProperties, type MouseEvent } from "react";
import { BsFillPinAngleFill, BsPin, BsTrash3 } from "react-icons/bs";
import { BiSolidEditAlt } from "react-icons/bi";
import { GiResize } from "react-icons/gi";
import { FaBell } from "react-icons/fa6";
import CheckBoxToggle from "../CheckBoxToggle/CheckBoxToggle";
import type { Notes } from "../../global/interfaces";

interface Prop {
  onAction: (actionName: string, ...arg: any) => void,
  previewMode?: boolean | false,
}



const NoteCard = ({ onAction, previewMode, createTime, isDone, isPinned, noteId, text }: Prop & Notes) => {
  const DONE_IMAGE = "/Media/check7.svg";
  const DONE_IMAGE_2 = "/Media/done_2.png";
  const BORDER_IMAGE = "/Media/bor2.webp";
  const cardContent = useRef<HTMLDivElement | null>(null)

  const isDoneHandler = (_s: boolean) => {
    onAction("DONE", _s)
  }

  const cardPinHandler = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.toggle("active_btn_15")
    onAction("PIN")
  }

  const cardEditHandler = () => {
    cardContent.current?.parentElement?.classList.add("flip_action")
    onAction("EDIT")
  }

  const cardRemianderHandler = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.classList.toggle("active_btn_15")
    onAction("REMAIND")
  }

  const cardDeleteHandler = () => {
    onAction("DELETE")
  }

  const previewCardhandler = () => {
    onAction("PREVIEW")
  }



  return (
    <div ref={cardContent} className={`card-front_15 ${isDone ? "done_15" : ""} flip_card`}>

      <div className="border_15">
        <div className="img-mask" style={{ "--mask-img": `url(${BORDER_IMAGE})` } as CSSProperties} />
      </div>

      {isDone &&
        <div className="complet-img_15 icon-center">
          <div className="img-mask" style={{ "--mask-img": `url(${DONE_IMAGE_2})` } as CSSProperties} />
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
          <div className="icon footer-btn_15" onClick={cardRemianderHandler}>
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
          >
            <div className="img-mask" style={{ "--mask-img": `url(${DONE_IMAGE})` } as CSSProperties} />

          </CheckBoxToggle>
        </div>
      </div>

    </div>
  )
}

export default NoteCard
