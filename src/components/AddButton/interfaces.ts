import type { ReactNode } from "react"

export interface InputProps {
  text: string | "",
  onChange: (payload: string) => void,
  error?: string | null,
  className?: string,
}

export interface FormValues {
  pin?: boolean,
  remaind?: boolean,
  text?: string
}

export type TextAreaRef = {
  clear: () => void,
  focus: () => void,
}

/* ------- Footer buttons types -------- */
export interface FooterProps {
    title: string,
    className?: string | "",
    onClick: () => void,
    status: string,
    children?: ReactNode
}

export interface ButtonsSetting {
    [key: string]: {
        hidden?: boolean | false,
        className: string
    }
}
