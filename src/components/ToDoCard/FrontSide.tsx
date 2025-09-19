import { BiSolidEditAlt } from "react-icons/bi";
import { BsFillPinAngleFill, BsPin, BsTrash3 } from "react-icons/bs";
import { CiBellOn } from "react-icons/ci";
import CheckBoxToggle from "../CheckBoxToggle/CheckBoxToggle";
import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

interface fp {
  onAction: (actionName: string, ...arg: any) => void,
  cardID: number
}

const CardContent = ({ onAction, cardID }: fp) => {
  const DONE_IMAGE = "/Media/check7.svg";
  const DONE_IMAGE_2 = "/Media/done_2.png";
  const BORDER_IMAGE = "/Media/bor2.webp";
  const cardContent = useRef<HTMLDivElement | null>(null)
  const [isDone, setIsDone] = useState(false);
  const [isPin, setIsPin] = useState(false);



  const isDoneHandler = (_s: boolean) => {
    setIsDone(_s)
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
          1403/02/09
        </div>
        <div className="number_15">#{cardID}</div>
      </div>

      <div className="note-box_15 no-scrollbar">
        <p dir='auto' className="note_15">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum iste dignissimos debitis qui vitae explicabo, sequi aperiam hic unde incidunt.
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
          <div className="icon footer-btn_15" onClick={cardPinHandler}>

            {isPin ?
              <BsFillPinAngleFill size={18} /> : <BsPin size={18} />
            }
          </div>
          <div className="icon footer-btn_15" onClick={cardRemianderHandler}>
            <CiBellOn size={20} />
          </div>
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

export default CardContent
