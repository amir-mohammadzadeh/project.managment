import { useImperativeHandle, useRef, type Ref } from 'react';
import SearchBox from '../SearchBox/SearchBox'
import Selection, { CreateOptionList } from '../Selection/Selection'
import { IoGrid, IoList } from "react-icons/io5";
import { FaCheckToSlot } from "react-icons/fa6";
import { useSelector } from 'react-redux';
import type { RootState } from '../../Redux/store';
import './Header.css' // => Code 10;


interface Prop {
    actionHandler: (actionType: string, payload: ActionPayload) => void;
    ref: Ref<ExternalFunc>
}

export type ActionPayload = {
    statusId?: number | null,
    veiwMode?: string,
    searchText?: string,
    selectMode?: boolean,
}

export interface ExternalFunc {
    setSelectModeDisabled: () => void,
}

const Header = ({ actionHandler, ref }: Prop) => {
    const projectStatus = useSelector((state: RootState) => state._projectStatus)
    const switchAllow = useRef<boolean>(true)
    const selectButton_ref = useRef<HTMLDivElement>(null)

    useImperativeHandle(ref, () => ({
        setSelectModeDisabled() {
            selectedStyleHandler()
        }
    }))


    const searchHandler = (text: string) => {
        actionHandler("SEARCH", { searchText: text })
    }

    const sortingHandler = (payload: any) => {
        actionHandler("FILTER_BY_STATUS", { statusId: payload?.id || null })
    }

    const selectedStyleHandler = async () => {
        let result = false;
        selectButton_ref.current?.classList.toggle("active_sb10")
        const mode = selectButton_ref.current?.getAttribute('data-value')
        if (mode == "DISABLED") {
            switchAllow.current = false;
            selectButton_ref.current?.setAttribute('data-value', "ACTIVE")
            result = true;
        } else {
            switchAllow.current = true;
            selectButton_ref.current?.setAttribute('data-value', "DISABLED")
        }
        return result;
    }

    const selectButtonHandler = async () => {
        const modee = await selectedStyleHandler()
        await actionHandler("SELECT_MODE", { selectMode: modee })
    }

    const viewToggle = (e: React.MouseEvent<HTMLDivElement>, mode: string) => {
        if (!switchAllow.current) return;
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

        actionHandler("VIEW_TOGGLE", { veiwMode: mode })
    }


    return (
        <div className="header-content_10" >


            <SearchBox className="search-content_10" onSearch={searchHandler} />


            <div className="flex-center gap-4">
                <Selection
                    className="selection_10"
                    defaultValue='All'
                    optionList={CreateOptionList(projectStatus, "key", "title")}
                    onSelecte={sortingHandler}
                />

                <hr className="line_sb10" />

                <div ref={selectButton_ref} className="icon icon-center sort-btn_10" data-value={"DISABLED"} onClick={selectButtonHandler}>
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
