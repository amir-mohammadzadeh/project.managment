import { useEffect, useRef, type MouseEvent, type Ref } from "react"

type func = (arg: any) => void;



const useOutsideClick = (closeAction: func, ignoreList: string[]) => {
    const content_ref = useRef<HTMLDivElement>(null)
    const ignoreElements = useRef<HTMLElement[]>([])
    const test = useRef<(e: globalThis.MouseEvent) => void>(null)


    const outside_clickHandler = (e: globalThis.MouseEvent) => {
        e.preventDefault()
        const _t = e.target as HTMLElement
        console.log(ignoreElements.current , _t)
        const f = ignoreElements.current?.every(elem => !elem.contains(_t))
        
        if (f) {
            console.log("true:", f)
            closeAction(false)
        } else
            console.log("false :", f)
        /*
        if (ignoreElements.current && !ignoreElements.current?.previousSibling?.contains(_t) && !ignoreElements.current?.contains(_t)) {
            closeAction((preventValue: any) => !preventValue)
        }
            */
    }

    test.current = outside_clickHandler

    const activeClickeAction = () => {
        console.log("actiiive")
        document.addEventListener('mousedown', outside_clickHandler, false);
        ignoreElements.current = [];
        ignoreList.forEach(i => {
            const y = content_ref.current?.querySelector("#" + i) as HTMLElement;
            ignoreElements.current?.push(y)
        })
    }

    const disableClickeAction = () => {
        document.removeEventListener('mousedown', outside_clickHandler, false)
        console.log("remooove")
        ignoreElements.current = [];
    }


    useEffect(() => {


        //document.addEventListener('click', outside_clickHandler);
        return () => document.removeEventListener('click', outside_clickHandler)
    }, [])

    return { content_ref, activeClickeAction, disableClickeAction };
}
export default useOutsideClick





export const useOutClicker = (closeFunction: func) => {
    const content_ref = useRef<HTMLElement>(null)

    const clickAction = (e: MouseEvent) => {
        if (e.target != content_ref.current && !content_ref.current?.contains(e.currentTarget)) {
            closeFunction(false)
        }
    }
    return [content_ref, clickAction]

}
