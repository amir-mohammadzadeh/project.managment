import { useEffect, useRef, useState } from 'react'
import { BsChevronRight } from 'react-icons/bs'
import type { Options, Prop } from './interfaces'
import './Selection.css' // => Code 03


const Selection = ({ className, defaultValue, value, onSelecte, optionList, label, searchAction, error }: Prop) => {
  const [openMenu, setOpenMenu] = useState(false)
  const [optins, setOptions] = useState<Options[]>([])
  const selected2 = useRef<any | null>(null)
  const haveError = useRef(error ? true : false)
  const menu_ref = useRef(null)


  useEffect(() => {
    selected2.current = optionList.find((i: { id: number | null }) => i.id == value)
    setOptions(optionList)
  }, [])


  const selectHandler = (n: Options | null) => {
    onSelecte(n)
    selected2.current = n;
    if (error) {
      haveError.current = n == null ? true : false;
    } 
    setOpenMenu(false)
  }


  return (
    <div className={`selection-wrapper_03 ${className || ""}`}  >
      {label &&
        <span className="label_03">
          {label}
        </span>
      }
      <div className="selection-head_03" onClick={() => setOpenMenu(!openMenu)} >
        <span>
          {selected2.current?.title || defaultValue}
        </span>
        <span className="icon_03">
          <BsChevronRight />
        </span>
      </div>
      {openMenu &&
        <div ref={menu_ref} className="menu_03">
          {searchAction &&
            <div className="search-box_03">
              <input
                dir='auto'
                type="search"
                className="search-input_03"
                placeholder='Search...'
              />
            </div>
          }
          <ul className="options_03 pointer">
            {defaultValue &&
              <li className="option_03 default_03" onClick={() => selectHandler(null)}>
                {defaultValue}
              </li>
            }
            {optins.map(i =>

              <li key={i.id} className="option_03" onClick={() => selectHandler(i)}>
                {i.title}
              </li>
            )}

          </ul>
        </div>
      }
      {haveError.current && !openMenu &&
        <div className="error_03">
          {error}
        </div>
      }
    </div>
  )
}
export default Selection


export const CreateOptionList = (data: any, keyOfID: string | undefined = undefined, keyOfTITLE: string | undefined = undefined) => {
  let options: Options[] = [];
  if (keyOfID && keyOfTITLE) {
    data.forEach((item: { [x: string]: any }) => {
      options.push({ id: item[keyOfID], title: item[keyOfTITLE] })
    })
  } else {
    data.forEach((item: string, index: number) => {
      options.push({ id: index, title: item })
    })
  }
  return options;
}