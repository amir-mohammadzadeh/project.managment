import React, { useCallback, useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type ChangeEventHandler, type InputHTMLAttributes, type MouseEvent } from 'react';
import './Input.css' // => Code 07


interface Prop {
    className?: string | "",
    label?: string | null,
    type?: string | "text",
    defaultValue?: string | number,
    onchage: (payload: string) => void,
    readOnly?: boolean | false,
    placeHolder?: string | "",
}



const Input = ({ className, label, defaultValue, type, onchage, readOnly, placeHolder }: Prop) => {
    const id = useId()

    const [value, setValue] = useState<string | number | undefined>(defaultValue || "");
    const LABEL = useRef<string | null>(label)

    const buildTimeDelay = (n: number) => `${n * 30}ms`;

    useEffect(() => {
        LABEL.current = label;
    }, [LABEL])

    useEffect(() => {
        setValue(defaultValue)
    }, [])

    const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const _v = e.currentTarget.value;
        if (type == "number") {
            if (Number(_v) || _v == "") {
                setValue(_v)
                onchage(_v)
            } else return
        } else {
            setValue(_v)
            onchage(_v)
        }
    }




    return (
        <div className={`input-box_07 ${className || ""}`}>
            <input type={type || "text"} dir='auto' id={"input" + id} placeholder={placeHolder} readOnly={readOnly} value={value} onChange={onChangeHandler} />
            <label htmlFor={"input" + id}>
                {useMemo(() => {
                    return LABEL.current?.split('').map((l, idx) =>
                        <span
                            className={`letter_07 ${l == " " && "px-1"}`}
                            key={idx}
                            style={{ transitionDelay: buildTimeDelay(idx) }}
                        >
                            {l}
                        </span>
                    )
                }, [LABEL])}
            </label>
        </div>
    )
}
export default Input

export const TextInput = ({ className, label, defaultValue, onchage, placeHolder, readOnly }: Prop) => {
    const id = useId()
    const [value, setValue] = useState<string | number | undefined>(defaultValue || "");
    const LABEL = useRef<string | null>(label)

    const buildTimeDelay = (n: number) => `${n * 30}ms`;

    useEffect(() => {
        LABEL.current = label;
        //console.log(LABEL.current?.split(''))
    }, [LABEL])

    useEffect(() => {
        setValue(defaultValue)
    }, [])

    const onChangeHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setValue(e.currentTarget.value)
        onchage(e.currentTarget.value)
    }




    return (
        <div className={`input-box_07 ${className || ""}`}>
            <textarea id={"text" + id} dir='auto' className="no-scrollbar" value={value} placeholder={placeHolder} readOnly={readOnly} rows={1} onChange={onChangeHandler} ></textarea>
            <label htmlFor={"text" + id}>
                {useMemo(() => {
                    return LABEL.current?.split('').map((l, idx) =>
                        <span
                            className={`letter_07 ${l == " " && "px-1"}`}
                            key={idx}
                            style={{ transitionDelay: buildTimeDelay(idx) }}
                        >
                            {l}
                        </span>
                    )
                }, [LABEL])}
            </label>
        </div>
    )
}