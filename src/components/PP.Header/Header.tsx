import SearchBox from '../SearchBox/SearchBox'
import Selection, { CreateOptionList } from '../Selection/Selection'
import './Header.css' // => Code 10

import { IoGrid, IoList } from "react-icons/io5";
import { FaCheckToSlot } from "react-icons/fa6";

const test = [
    { pid: 1, name: "mamad", age: 12 },
    { pid: 2, name: "amir", age: 42 },
    { pid: 3, name: "ali", age: 32 },
    { pid: 4, name: "sajad", age: 22 },
]

const Header = ({ onSwitchView, onSelecteButtonActive }: Prop) => {


    const sortingHandler = (payload: any) => {
        const _item = test.find(i => i.pid == payload?.id)
        console.log(payload, _item)
    }

    const selectButtonHandler = (e: React.MouseEvent<HTMLDivElement>) => {
        e.currentTarget.classList.toggle("active_sb10")
        const mode = e.currentTarget.getAttribute('data-value')
        if(mode == "DISABLED"){
            e.currentTarget.setAttribute('data-value',"ACTIVE")
            onSelecteButtonActive(true)
        }else{
            e.currentTarget.setAttribute('data-value',"DISABLED")
            onSelecteButtonActive(false)
        }
    }

    const viewToggle = (e: React.MouseEvent<HTMLDivElement>, mode: string) => {
        let _current, _prevent;
        switch (mode) {
            case "GRID":
                _current = e.currentTarget;
                _prevent = e.currentTarget.parentElement?.querySelector("#listview");
                break
            case "LIST":
                _current = e.currentTarget;
                _prevent = e.currentTarget.parentElement?.querySelector("#grideview");
                break
        }

        _current?.classList.add("active_sb10")
        _prevent?.classList.remove("active_sb10")

        onSwitchView(mode)
    }


    return (
        <div className="header-content_10" >


            <SearchBox className="search-content_10" />


            <div className="flex-center gap-4">
                <Selection
                    className="selection_10"
                    value={test[1].pid}
                    optionList={CreateOptionList(test, "pid", "name")}
                    onSelecte={sortingHandler}
                />

                <hr className="line_sb10" />

                <div className="icon icon-center sort-btn_10" data-value={"DISABLED"} onClick={e => selectButtonHandler(e)}>
                    <FaCheckToSlot size={16} />
                </div>

                <hr className="line_sb10" />

                <div className="icon icon-center sort-btn_10 active_sb10" id='grideview' onClick={e => viewToggle(e, "GRID")}>
                    <IoGrid size={16} />
                </div>

                <hr className="line_sb10" />

                <div className="icon icon-center sort-btn_10" id='listview' onClick={e => viewToggle(e, "LIST")}>
                    <IoList size={16} />
                </div>


            </div>

        </div>
    )
}
export default Header


interface Prop {
    onSwitchView: (mode: string) => void,
    onSelecteButtonActive: (mode: boolean) => void,
}