import type { ChangeEvent } from 'react'
import { BsSearch } from 'react-icons/bs'
import './SearchBox.css' // => Code 04


interface Prop {
    className?: string | "",
    onSearch: (text: string) => void,
}


const SearchBox = ({ className, onSearch }: Prop) => {

    const onsearchInputchange = (e: ChangeEvent<HTMLInputElement>) => {
        const st = e.currentTarget.value
        onSearch(st.toLowerCase().trim())
    }

    return (
        <div className={`search-container_04 ${className || ""}`}>
            <input className="search-input_04"
                placeholder="Search ..."
                type="search" id="search01"
                onChange={onsearchInputchange}
            />
            <label htmlFor="search01">
                <span className="icon search-icon_04">
                    <BsSearch size={20} />
                </span>
            </label>
        </div>
    )
}
export default SearchBox

