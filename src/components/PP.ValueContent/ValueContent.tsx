import { useRef, type CSSProperties, useState, useEffect } from 'react';
import './ValueContent.css' // => Code 19


interface ValueProp_B {
    position: string | undefined,
    value: number | 0,
    totalValue: number | 0,
    color: string | "var(--text-light)",
    label: string
}
interface ValuePositions_B {
    left?: string | undefined,
    right?: string | undefined,
    top?: string | undefined,
    "--pointer-x"?: string | undefined,
    "--pointer-y"?: string | undefined,
}

const ValueContent = ({ position, value, totalValue, color, label }: ValueProp_B) => {

    const label_ref = useRef<HTMLDivElement>(null)
    const valueStyle = useRef<CSSProperties>({})
    const [positions, setPositions] = useState<ValuePositions_B>({});
    const [x, y]: any = position?.split(' ')

    useEffect(() => {
        let left, top, right, pointerY, pointerX;

        switch (x) {
            case "right":
                left = "unset"
                right = "0"
                pointerX = "calc(100% - (var(--size)/2) - .4rem)";

                break
            case "center":
                const _w = label_ref.current?.offsetWidth || 2
                left = `calc(50% - ${_w / 2}px)`
                right = "unset"
                pointerX = "calc(50% - .4rem)"

                break
            case "left":
                left = "0";
                right = "unset"
                pointerX = "calc((var(--size)/2) - .4rem)"
        }

        switch (y) {
            case "top":
                top = "-68%"
                pointerY = "calc(100% - 0.4rem)"

                break
            case "bottom":
                top = "120%"
                pointerY = "-0.4rem"

                break
        }

        valueStyle.current = {
            "--value": ((value * 360) / (totalValue || 360)) + "deg",
            "--front-color": color
        } as CSSProperties

        setPositions(
            {
                top: top,
                left: left,
                right: right,
                "--pointer-x": pointerX,
                "--pointer-y": pointerY,
            }
        )
    }, [])



    return (
        <div className="value-content_19 un-selecte">

            <div className="value_19" style={valueStyle.current}>

                <span className="dote_v12" hidden={value == totalValue || value == 0} />

                <span>
                    {value}
                </span>
            </div>

            <div ref={label_ref} className="value-label_19" style={{ ...positions }}>
                {label}
            </div>

        </div>
    )
}

export default ValueContent
