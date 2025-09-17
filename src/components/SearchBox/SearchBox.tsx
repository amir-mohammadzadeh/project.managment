import { BsSearch } from 'react-icons/bs'
import './SearchBox.css' // => Code 04


const SearchBox = ({ className }: Prop) => {
    return (
        <div className={`search-container_04 ${className || ""}`}>
            <input className="search-input_04"
                placeholder="Search ..."
                type="search" id="search01" />
            <label htmlFor="search01">
                <span className="icon search-icon_04">
                    <BsSearch size={20} />
                </span>
            </label>
        </div>
    )
}
export default SearchBox


interface Prop {
    className?: string | ""
}