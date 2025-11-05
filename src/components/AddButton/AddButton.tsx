import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type ChangeEvent } from 'react';
import { GiCheckMark } from 'react-icons/gi'
import { CgClose } from 'react-icons/cg'
import { CiBellOn } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import { BsArrowCounterclockwise, BsFillPinAngleFill } from "react-icons/bs";
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'
import { useParams } from 'react-router';
import FooterButon from './FooterButon';
import './AddButton.css' // => Code 17
import type { FormValues, InputProps, TextAreaRef } from './interfaces';
import { useDispatch } from 'react-redux';
import { addNewNote } from '../../Redux/TodoRedux/TodoSlice';


const AddButton = () => {
  const params = useParams()
  const dispatch = useDispatch()
  const btn_container = useRef<HTMLDivElement | null>(null)
  const card_ref = useRef<HTMLDivElement | null>(null)
  const button_label = useRef<HTMLElement | null>(null)
  const input_ref = useRef<TextAreaRef>(null)
  const isOpen = useRef<boolean>(false)
  const [erorr, setErorr] = useState<string | null>(null);
  const values = useRef<FormValues | null>(null)
  const [status, setStatus] = useState<string>("NORMAL"); //=>  PENDING , SUCCESS , NORMAL



  const _AD = { //=>    Animations Delay
    showUp: 1000,
    cancel: 650,
    confirm: 4650
  }

  //((((((((   Card Open / Close Animation Handlers   ))))))))\\
  const buttonLabelVisibility = (d: string) => button_label.current?.style.setProperty("display", d);

  const openInputCard = () => {
    if (isOpen.current) return;
    btn_container.current?.parentElement?.classList.add("open_A17")
    btn_container.current?.style.setProperty("animation", `${_AD.showUp}ms card_openup_17 forwards`);
    card_ref.current?.classList.add("open_B17");
    setTimeout(buttonLabelVisibility, 550, "none");
    isOpen.current = true;
    input_ref.current?.focus()
  }

  const closeInputCard = () => {
    btn_container.current?.style.setProperty("animation", `${_AD.cancel}ms card_openup_17 forwards reverse`);
    card_ref.current?.classList.remove("open_B17");
    isOpen.current = false;
    input_ref.current?.clear()
    setTimeout(buttonLabelVisibility, 300, "grid");
    setStatus("NORMAL")
  }

  const resetCard = () => {
    input_ref.current?.clear()
    input_ref.current?.focus()
    setStatus("NORMAL")
  }

  const animationEndHandler = () => {
    isOpen.current ?
      btn_container.current?.classList.add("button_active_17")
      : (
        btn_container.current?.classList.remove("button_active_17"),
        btn_container.current?.parentElement?.classList.remove("open_A17")
      );

    btn_container.current?.style.removeProperty("animation")
  }


  //((((((((   Form Actions Handler   ))))))))\\
  const sideBtnsHandler = (name: string, value: boolean | string) => {
    values.current = { ...values.current, [name]: value }
  }

  const inputChangeHandler = (payload: string) => {
    values.current = { ...values.current, text: payload }
    if (erorr && payload) setErorr(null);
  }

  const submitHandler = async () => {
    if (!values.current?.text) {
      setErorr("Note box is empty!")
      return
    }

    setStatus("SENDING")
    const form = createForm()
    const result = await sendFormToServer(form)

    if (result) {
      setTimeout(() => {
        dispatch(addNewNote(result))
        setStatus("SUCCESS")
      }, 2000)
    }
  }

  const createForm = () => {
    const form = new FormData()
    form.append("isPinned", values.current?.pin ? "1" : "0")
    form.append("projectID", `${params.projectID}`)
    form.append("text", `${values.current?.text}`)


    return form;
  }

  const sendFormToServer = async (form: FormData) => {
    for (const pair of form.entries()) {
      console.log(pair[0], pair[1]);
    }


    //=>  send form to server and resive result....
    const result = {
      "noteId": 21,
      "projectID": params.projectID,
      "text": "21) " + values.current?.text,
      "createTime": "1404/07/17",
      "isDone": false,
      "isPinned": values.current?.pin,
      "themeId": 2
    }

    console.log("Waiting for respons....")
    return result;
  }


  return (
    <div className="container_17">

      <div ref={btn_container} className="card-container_17" onAnimationEnd={animationEndHandler}>
        <div className="button_17" onClick={openInputCard}>
          <span className="span_17"></span>
          <span className="span_17"></span>
          <span className="span_17"></span>
          <span className="span_17"></span>
          <span ref={button_label} className="icon label_17">
            <FaPlus size={28} />
          </span>
        </div>

        <div ref={card_ref} className="card_17">
          <div className="card-content_17">
            <span className="h4">
              Add New Note
            </span>

            <div className="body_17">

              <TextArea
                ref={input_ref}
                className={`${status != "NORMAL" ? "sending" : ""}`}
                text={values.current?.text || ""}
                onChange={inputChangeHandler}
                error={erorr}
              />

              <div className={"success-content_17 icon-center " + (status == "SUCCESS" ? "suc" : "")}>
                <span className="icon">
                  <GiCheckMark size={80} />
                </span>
              </div>

            </div>
            <div className="sub-buttons_17 flex ">

              <div hidden>
                <CheckBoxToggle
                  defaultValue={false}
                  className="sub-btn_17"
                  labelClassName=""
                  onChecked={(s) => sideBtnsHandler("remaind", s)}
                >

                  <span className="icon">
                    <CiBellOn size={25} />
                  </span>

                </CheckBoxToggle>
              </div>

              <CheckBoxToggle
                defaultValue={false}
                className="sub-btn_17"
                labelClassName=""
                onChecked={(s) => sideBtnsHandler("pin", s)}
              >

                <span className="icon">
                  <BsFillPinAngleFill size={20} />
                </span>

              </CheckBoxToggle>

            </div>

            <div className="footer_17 flex-center justfy-sa gap-2">
              <FooterButon
                title="CANCEL"
                onClick={closeInputCard}
                status={status}
              >
                <CgClose size={20} />
              </FooterButon>

              <FooterButon
                title="CONFIRM"
                onClick={submitHandler}
                status={status}
              >
                <GiCheckMark />
              </FooterButon>

              <FooterButon
                title="RESET"
                onClick={resetCard}
                status={status}
              >
                <BsArrowCounterclockwise size={28} />
              </FooterButon>

            </div>

          </div>
        </div>
      </div>

    </div>
  )
}
export default AddButton



const TextArea = forwardRef<TextAreaRef, InputProps>(({ onChange, text, error, className }, ref) => {
  const textArea_ref = useRef<HTMLTextAreaElement>(null)
  const [value, setValue] = useState("");

  useEffect(() => {
    setValue(text)
  }, [])

  useEffect(() => {
    onChange(value)
  }, [value])

  useImperativeHandle(ref, () => ({
    clear() {
      setValue("")
    },
    focus() {
      textArea_ref.current?.focus()
    }
  }))

  const onChangeHandler = (ev: ChangeEvent<HTMLTextAreaElement>) => {
    setValue(ev.target.value)
  }

  return (
    <div className={`text-box_17 ${className || ""}`}>
      <textarea
        ref={textArea_ref}
        dir='auto'
        name="noteInput"
        onChange={onChangeHandler}
        value={value}
        placeholder='Enter your note...'
      ></textarea>
      {error &&
        <div className="error_17">
          {error}
        </div>
      }
    </div>
  )
})