import { useEffect, useId, useState, type ChangeEvent, type ReactNode } from 'react'
import './CheckBoxToggle.css' // => Code 06

const CheckBoxToggle = ({ className,labelClassName, onChecked, defaultValue,disabled,children }: Prop) => {
  const id = useId()
  const [checked, setChecked] = useState(false);
  useEffect(() => {
    setChecked(defaultValue ? true : false)
  }, [defaultValue])

  const canchHandler = (e: ChangeEvent<HTMLInputElement>) => {
    onChecked(e.target.checked)
    setChecked(e.target.checked)
  }

  return (
    <div className={`checkbox_06 un-selecte ${className}`}>
      <input type="checkbox" id={id + "check"} checked={checked} onChange={canchHandler} disabled={disabled} />
      {children &&
        <label htmlFor={id + "check"} className={`pointer ${labelClassName}`}>
          {children}
        </label>
      }
    </div>
  )
}
export default CheckBoxToggle


interface Prop {
  className?: string | "",
  labelClassName?: string | "",
  defaultValue?: boolean,
  onChecked: (e: boolean) => void,
  disabled?:boolean,
  children?: ReactNode,
  
}