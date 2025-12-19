import './FormDatePicker.css' // => Code 18
import DatePicker, { DateObject } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import gregorian from "react-date-object/calendars/gregorian"
import persian_en from "react-date-object/locales/persian_en"
import gregorian_en from "react-date-object/locales/gregorian_en"
import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent } from 'react'
import type { Value } from "react-multi-date-picker"
import { useOutClicker } from '../../Hook/useOutsideClick'
import useDateConvert from '../../Hook/useDateConvert'


interface Prop {
  className?: string | "",
  onSelect: SelectFunc,
  currentDate: string | DateObject,
  currentMode: string,
  editMode: boolean,
  disabled?: boolean
}

interface PickerProp {
  mode: string,
  onSelect: (date: DateObject | null, mode: string) => void
  currentDate?: DateObject | Value,
  closeHandl: () => void,
}

export type SelectFunc = (date: DateObject | null) => void;

const DATE_FORMAT = "YYYY/MM/DD - MMM";

const FormDatePicker = ({ className, onSelect, currentDate, currentMode, editMode, disabled }: Prop) => {
  const convert = useDateConvert()
  const [persionMode, setPersionMode] = useState<boolean>(true);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const selectedDate = useRef<DateObject | undefined>(null)

  const NOW_EN = new DateObject({ locale: gregorian_en, format: DATE_FORMAT })
  const NOW_FA = new DateObject({ locale: persian_en, calendar: persian, format: DATE_FORMAT })


  //----> Handle Edit mode:
  useEffect(() => {
    if (editMode) {
      const _d = new DateObject({
        date: currentDate,
        format: DATE_FORMAT,
        calendar: currentMode == "persian" ? persian : gregorian,
        locale: currentMode == "persian" ? persian_en : gregorian_en
      })
      selectedDate.current = _d;
      setPersionMode(currentMode == "persian")
    }
  }, [currentDate, currentMode])


  const optionSelectHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const id = e.currentTarget.id.split(':')[1];
    setPersionMode(id == "persian" ? true : false);
  }

  const openDatePickerHandler = () => !disabled && setOpenDatePicker(true);

  useEffect(() => {
    onSelect(persionMode ? NOW_FA : NOW_EN)
  }, [persionMode])

  const changTest = (date: DateObject | null) => {
    onSelect(date)
    convert.toGregorian("1404/09/26 - Aza"!)
    selectedDate.current = date
    setOpenDatePicker(false)
  }

  return (
    <div className={`container_18 ${className || ""}`} style={{ opacity: disabled ? 0.5 : 1 }}>
      <div className="row-label_18">
        Start At
      </div>

      <div className="option_18">

        <label htmlFor="radio:persian" className="label_18">

          <div className="title_18">
            <input type="radio" id="radio:persian" checked={persionMode} onChange={optionSelectHandler} disabled={disabled} />
            <span>
              Persian
            </span>
          </div>

          <div className="date-show_18" onClick={openDatePickerHandler}>
            {convert.toPersian(selectedDate.current!).toString() || NOW_FA.toString()}
          </div>


        </label>
      </div>

      <div className="option_18">

        <label htmlFor="radio:gregorian" className="label_18">
          <div className="title_18">
            <input type="radio" id="radio:gregorian" checked={!persionMode} onChange={optionSelectHandler} disabled={disabled} />
            <span>
              Gregorian
            </span>
          </div>
          <div className="date-show_18" onClick={openDatePickerHandler}>
            {convert.toGregorian(selectedDate.current!).toString() || NOW_EN.toString()}
          </div>

        </label>
      </div>
      {openDatePicker &&
        <DatePickerModal
          closeHandl={() => setOpenDatePicker(false)}
          mode={persionMode ? "fa" : "en"}
          onSelect={changTest}
          currentDate={selectedDate.current} />
      }
    </div>
  )
}
export default FormDatePicker


const DatePickerModal = ({ mode, onSelect, currentDate, closeHandl }: PickerProp) => {

  const modal_ref = useRef<HTMLDivElement | null>(null)
  const closeAction = useOutClicker(closeHandl)
  const modalOutClockHandler = (ev: MouseEvent) => closeAction(ev, modal_ref.current)

  const _d = new Date()
  const TODAY = new DateObject({
    date: _d,
    locale: mode == "fa" ? persian_en : gregorian_en,
    calendar: mode == "fa" ? persian : gregorian,
    format: DATE_FORMAT
  })


  return (
    <div onClick={modalOutClockHandler} className="modal_conteainer">
      <div ref={modal_ref} className="picker-card_18">
        <div className="h5 mb-5">
          Picke project start Date
        </div>
        <DatePicker
          name='startDate'
          calendar={mode == "fa" ? persian : gregorian}
          locale={mode == "fa" ? persian_en : gregorian_en}
          calendarPosition="bottom-right"
          containerStyle={{ width: "100%" }}
          inputClass='picker-input_18'
          format={DATE_FORMAT}
          placeholder={TODAY.toString()}
          disabled={false}
          value={currentDate || TODAY}
          onChange={date => onSelect(date, "gregorianValue")}
        />
      </div>
    </div>
  )
}


export const deadLineCalculator = (endDate?: string, calendar?: string) => {
  const convert = useDateConvert()
  const today = new DateObject()
  let _endDate = new DateObject({ date: endDate })
  if (calendar == "persian")
    _endDate = convert.toGregorian(endDate!)
  
  return _endDate.toDays() - today.toDays();
}