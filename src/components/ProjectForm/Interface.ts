import type { Ref } from "react"
import type { DateObject } from "react-multi-date-picker"


export interface FormInputes {
    title?: string,
    companyName?: string,
    discription?: string,
    deadline?: string,
    startDate?: DateObject | null,
    endDate?: string,
    calenderMode?: string,
    isStarted?: boolean,
    date?: DateFormValues | null
}

export interface FormContentProp {
    onCreateSubmit: SubmitFunc,
    onEditSubmit: SubmitFunc
}

export type SubmitFunc = (form: FormData) => Promise<boolean>;


export interface FormCardProp {
    onFormSwitch: (n: number) => void,
    ref?: Ref<DF_ExternalFunc>
}

export interface DF_ExternalFunc {
    setStartDateCheck: (payload: boolean) => void,
}
export interface PF_ExternalFunc {
    setPriveiwData: () => void,
    setSubmitResult:(status:boolean) => void
}

export interface InfoFormValues {
    title?: string,
    companyName?: string,
    discription?: string
}

export interface DateFormValues {
    deadline?: string,
    startDate?: DateObject | string | null,
    endDate?: string,
    calenderMode?: string,
    noStarted?: boolean,
}
