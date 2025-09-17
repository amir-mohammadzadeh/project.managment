import { useRef, type MouseEvent } from 'react'
//import './ToDoInput.css' // => Code 16
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle';
import { FaPlus } from "react-icons/fa6";
import { GiCheckMark } from "react-icons/gi";
import { IoCloseOutline } from "react-icons/io5";




const ToDoInput = () => {
  const card = useRef<HTMLDivElement>(null)

  return (
    <div className="input-card_16">
      <div ref={card} className="flip_container card-content_16">
        <FrontCard />
        <InputCard />
      </div>
    </div>
  )
}
export default ToDoInput



const FrontCard = () => {

  const clickHandler = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.parentElement?.classList.toggle("flip_16")
  }


  return (
    <div className="flip_card card-front_16" onClick={clickHandler}>
      <div className="add-icon_16">
        <FaPlus size={30} />
      </div>
    </div>
  )
}


const InputCard = () => {
  const card_ref = useRef<HTMLDivElement>(null)

  const cancelHandler = () => {
    card_ref.current?.parentElement?.classList.toggle("flip_16")
  }

  return (
    <div ref={card_ref} className="flip_card flip_back card-back_16">
      <div className="back-card-content_16">
        
        <span className="h4">
          Add New Note
        </span>

        <div className="text-box_16">
          <textarea dir='auto' name="" placeholder='Enter your note...' ></textarea>
        </div>

        <div className="flex gap-4 px-2" hidden>
          <CheckBoxToggle defaultValue={false} onChecked={() => console.log("first")} >
            Reminder
          </CheckBoxToggle>
          <CheckBoxToggle defaultValue={false} onChecked={() => console.log("first")} >
            Pin
          </CheckBoxToggle>
        </div>

        <div className="card-footer_16">
          <div className="btn icon cancel_16" onClick={cancelHandler}>
            <IoCloseOutline size={25} />
          </div>
          <div className="btn icon confirm_16">
            <GiCheckMark size={20} />
          </div>
        </div>
      </div>
    </div>
  )
}
