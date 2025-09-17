import './FormDatePicker.css' // => Code 18
import DatePicker, { DateObject } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import persian_en from "react-date-object/locales/persian_en"
import { useEffect, useState, type ChangeEvent } from 'react'
import type { Value } from "react-multi-date-picker"
import { data } from 'react-router'

interface Prop {
  className?: string | "",
}


const FormDatePicker = ({ className }: Prop) => {
  const [value, setValue] = useState<Value>(null);
  const [persionMode, setPersionMode] = useState<boolean>(true);

  const _d = new Date()
  const NOW_EN = _d.toLocaleDateString('en-en')
  const NOW_FA = _d.toLocaleDateString('fa-fa')

  const optionSelectHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setPersionMode(e.currentTarget.name == "persion" ? true : false)
  }

  useEffect(() => {
    if (!value) {
      setValue(NOW_FA)
    }
    const u = value?.toString().split(' - ') || []
    const t = new Date(u[0])
    console.log(t.toLocaleDateString('en-en'))
  }, [value])



  return (
    <div className={`container_18 ${className || ""}`}>
      <div className="row-label_18">
        Start At
      </div>

      <div className="option_18">

        <label htmlFor="radio:fa" className="label_18">

          <div className="title_18">
            <input type="radio" name="persion" id="radio:fa" checked={persionMode} onChange={optionSelectHandler} />
            <span>
              Persian
            </span>
          </div>
          <DatePicker
            calendar={persian}
            locale={persian_en}
            calendarPosition="bottom-right"
            inputClass='picker-input_18'
            format='YYYY/MM/DD - MMM'
            placeholder={NOW_FA}
            disabled={!persionMode}
            value={value}
            onChange={setValue}

          />


        </label>
      </div>

      <div className="option_18">

        <label htmlFor="radio:en" className="label_18">
          <div className="title_18">
            <input type="radio" name="gregorian" id="radio:en" checked={!persionMode} onChange={optionSelectHandler} />
            <span>
              Gregorian
            </span>
          </div>
          <DatePicker
            calendarPosition="bottom-right"
            inputClass='picker-input_18'
            format='YYYY/MM/DD - MMM'
            placeholder={NOW_EN}
            disabled={persionMode}
            value={value}
            onChange={setValue}
          />
        </label>
      </div>
    </div>
  )
}
export default FormDatePicker