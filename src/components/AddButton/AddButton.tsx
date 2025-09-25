import { useRef } from 'react';
import './AddButton.css' // => Code 17
import { GiCheckMark } from 'react-icons/gi'
import { CgClose } from 'react-icons/cg'
import { CiBellOn } from "react-icons/ci";
import { FaPlus } from "react-icons/fa6";
import { BsFillPinAngleFill } from "react-icons/bs";
import CheckBoxToggle from '../CheckBoxToggle/CheckBoxToggle'

const AddButton = () => {
  const btn_container = useRef<HTMLDivElement | null>(null)
  const card_ref = useRef<HTMLDivElement | null>(null)
  const button_label = useRef<HTMLElement | null>(null)
  const isOpen = useRef<boolean>(false)

  const _AD = { //=>    Animations Delay
    showUp: 1000,
    cancel: 650,
    confirm: 4650
  }


  const notepinedHandler = (status: boolean) => {
    if (status) {
      console.log("Note is Pened...")
    } else {
      console.log("Note is UnPened...")
    }
  }

  const noteReminderHandler = (status: boolean) => {
    if (status) {
      console.log("Note is Remainde...")

    } else {
      console.log("Note is UnRemainde...")
    }
  }

  const buttonLabelVisibility = (d: string) => button_label.current?.style.setProperty("display", d);

  const confirmAnimationhandler = () => {

    const _container = btn_container.current?.nextSibling as HTMLDivElement;
    btn_container.current?.style.setProperty("animation", `${_AD.confirm}ms confirm_animation_17 forwards`);
    card_ref.current?.classList.remove("open_B17");
    _container?.style.setProperty("filter", "unset");
    isOpen.current = false;
    setTimeout(buttonLabelVisibility, 300, "grid");
  }

  const openInputCard = () => {
    if (isOpen.current) return;
    btn_container.current?.parentElement?.classList.add("open_A17")
    btn_container.current?.style.setProperty("animation", `${_AD.showUp}ms card_openup_17 forwards`);
    card_ref.current?.classList.add("open_B17");
    setTimeout(buttonLabelVisibility, 550, "none");
    isOpen.current = true;
  }

  const closeInputCard = () => {
    btn_container.current?.style.setProperty("animation", `${_AD.cancel}ms card_openup_17 forwards reverse`);
    card_ref.current?.classList.remove("open_B17");
    isOpen.current = false;
    setTimeout(buttonLabelVisibility, 300, "grid");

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

            <div className="text-box_17">
              <textarea dir='auto' name="" placeholder='Enter your note...' ></textarea>
            </div>

            <div className="sub-buttons_17 flex ">

              <CheckBoxToggle
                defaultValue={false}
                className="sub-btn_17"
                labelClassName=""
                onChecked={noteReminderHandler}
              >

                <span className="icon">
                  <CiBellOn size={25} />
                </span>

              </CheckBoxToggle>

              <CheckBoxToggle
                defaultValue={false}
                className="sub-btn_17"
                labelClassName=""
                onChecked={notepinedHandler}
              >

                <span className="icon">
                  <BsFillPinAngleFill size={20} />
                </span>

              </CheckBoxToggle>

            </div>

            <div className="footer_17 flex-center justfy-sa gap-2">
              <div className="btn cancel_17" onClick={closeInputCard}>
                <span className="icon">
                  <CgClose size={20} />
                </span>
              </div>
              <div className="btn confirm_17" onClick={confirmAnimationhandler}>
                <span className="icon">
                  <GiCheckMark />
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  )
}
export default AddButton