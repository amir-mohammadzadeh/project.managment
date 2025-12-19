import { forwardRef, useEffect, useId, useImperativeHandle, useMemo, useRef, useState, type ChangeEvent, type FocusEvent, type MouseEvent } from 'react';
import './Input.css' // => Code 07

export interface InputHandleRef {
    clear: () => void,
    focus: () => void,
    changeValue: (payload: string) => void
}

interface Prop {
    className?: string | "",
    label?: string | null,
    type?: string | "text",
    name?: string | "",
    defaultValue?: string | number,
    onchage: ChangeFunc,
    readOnly?: boolean | false,
    placeHolder?: string | "",
    error?: string,
    disabled?: boolean,
}

export type ChangeFunc = (
    payload: string,
    ev?: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | undefined,
) => void

const Input = forwardRef<InputHandleRef, Prop>(({ className, label, name, defaultValue, type, onchage, readOnly, error, disabled, placeHolder }: Prop, ref) => {
    const id = useId()
    const input_ref = useRef<HTMLInputElement>(null)
    const [value, setValue] = useState<string | number | undefined>(defaultValue || "");
    const LABEL = useRef<string | null>(label)

    const buildTimeDelay = (n: number) => `${n * 30}ms`;

    useEffect(() => {
        LABEL.current = label;
    }, [LABEL])

    useEffect(() => {
        setValue(defaultValue)
    }, [defaultValue])

    useEffect(() => {
        if (error) {
            value ?
                input_ref.current?.parentElement?.classList.remove("error_07") :
                input_ref.current?.parentElement?.classList.add("error_07");
        }
    }, [value])

    useImperativeHandle(ref, () => ({
        clear() {
            setValue("")
        },
        focus() {
            input_ref.current?.focus()
        },
        changeValue(payload) {
            setValue(payload)
        }
    }))

    const onChangeHandler = (e: ChangeEvent<HTMLInputElement>) => {
        const _v = e.currentTarget.value;
        if (type == "number") {
            if (Number(_v) || _v == "") {
                setValue(_v)
                onchage(_v, e)
            } else return
        } else {
            setValue(_v)
            onchage(_v, e)
        }
    }


    return (
        <div className={`input-box_07 ${className || ""} ${error ? "error_07" : ""}`} title={error ? error : ""}>
            <input
                ref={input_ref}
                type={type || "text"}
                name={name}
                dir='auto'
                id={"input" + id}
                placeholder={placeHolder}
                readOnly={readOnly}
                value={value || ""}
                onChange={onChangeHandler}
                disabled={disabled}
                autoComplete='off'
            />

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
})

export default Input

export const TextInput = forwardRef<InputHandleRef, Prop>(({ className, name, label, defaultValue, onchage, placeHolder, readOnly, error, disabled }, ref) => {
    const id = useId()
    const textArea_ref = useRef<HTMLTextAreaElement>(null)
    const [value, setValue] = useState<string | number | undefined>(defaultValue || "");
    const LABEL = useRef<string | null>(label)

    const buildTimeDelay = (n: number) => `${n * 30}ms`;

    useEffect(() => {
        LABEL.current = label;
        //console.log(LABEL.current?.split(''))
    }, [LABEL])

    useEffect(() => {
        setValue(defaultValue)
    }, [defaultValue])

    const onChangeHandler = (e: ChangeEvent<HTMLTextAreaElement>) => {
        if (error) {
            e.currentTarget.value ?
                e.currentTarget.parentElement?.classList.remove("error_07") :
                e.currentTarget.parentElement?.classList.add("error_07");
        }
        setValue(e.currentTarget.value)
        onchage(e.currentTarget.value, e)
    }

    useImperativeHandle(ref, () => ({
        clear() {
            setValue("")
        },
        focus() {
            textArea_ref.current?.focus()
        },
        changeValue(payload) {
            setValue(payload)
        }
    }))


    return (
        <div className={`input-box_07 ${className || ""} ${error ? "error_07" : ""}`} title={error ? error : ""}>
            <textarea
                ref={textArea_ref}
                id={"text" + id}
                dir='auto'
                name={name}
                className="no-scrollbar"
                value={value}
                placeholder={placeHolder}
                readOnly={readOnly}
                rows={1}
                onChange={onChangeHandler}
                disabled={disabled}
            ></textarea>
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
})