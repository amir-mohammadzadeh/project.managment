import { FaEdit } from "react-icons/fa"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6"
import { RiFunctionAddFill, RiResetRightLine } from "react-icons/ri"
import { FiCheckCircle } from "react-icons/fi"
import './FooterButtons.css' // => Code 24

interface SubMitBtnProp {
  editMode?: boolean
}

interface ButtonProp {
  clickHandler: () => void,
}

export const SubmitButton = ({ editMode }: SubMitBtnProp) => {



  return (
    <button type='submit' form="ProjectForm" className="btn flex-center justfy-center gap-2 confirm_24 un-selecte">

      {editMode ? <>
        <span className="icon">
          <FaEdit size={20} />
        </span>
        <span>
          Save
        </span>
      </> : <>
        <span className="icon">
          <RiFunctionAddFill size={24} />
        </span>
        <span>
          Add Project
        </span>
      </>}

    </button>
  )
}

export const ResetButton = ({ clickHandler }: ButtonProp) => {

  return (
    <button type='button' form="ProjectForm" className="btn flex-center justfy-center gap-2 form-btn_24 un-selecte" onClick={clickHandler}>
      <span className="icon">
        <RiResetRightLine size={20} />
      </span>
      <span>
        Add New One
      </span>

    </button>
  )
}

export const ConfirmButton = ({ clickHandler }: ButtonProp) => {



  return (
    <button type='button' form="ProjectForm" className="btn flex-center justfy-center gap-2 confirm_24 un-selecte" onClick={clickHandler}>

      <span className="icon">
        <FiCheckCircle size={20} />
      </span>
      <span>
        Confirm
      </span>

    </button>
  )
}


export const NextButton = ({ clickHandler }: ButtonProp) => {
  return (
    <button type='button' className="btn flex-center justfy-center gap-2 form-btn_24 un-selecte" onClick={clickHandler}>
      <span>
        Next
      </span>
      <span className="icon">
        <FaChevronRight />
      </span>
    </button>
  )
}


export const PreviousButton = ({ clickHandler }: ButtonProp) => {
  return (
    <button type='button' className="btn flex-center gap-2 justfy-center form-btn_24 un-selecte" onClick={clickHandler}>
      <span className="icon">
        <FaChevronLeft />
      </span>
      <span>
        Previous
      </span>
    </button>
  )
}