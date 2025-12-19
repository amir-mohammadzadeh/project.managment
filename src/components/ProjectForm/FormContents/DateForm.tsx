import { DateObject } from "react-multi-date-picker";
import Input, { type ChangeFunc, type InputHandleRef } from "../../Input/Input";
import { NextButton, PreviousButton } from "../FooterButtons/FooterButtons";
import FormDatePicker, { type SelectFunc } from "../../AP.FormDatePicker/FormDatePicker";
import type { FormCardProp } from "../Interface";
import { useEffect, useImperativeHandle, useRef, useState, type ChangeEvent, type Ref } from "react";
import useFormContext from "../../../Hook/useFormContext";



const DateForm = ({ onFormSwitch, ref }: FormCardProp) => {
    const endDateInput_ref = useRef<InputHandleRef>(null)
    const [notStarted, setNotStarted] = useState<boolean>(true);
    const [error, setError] = useState("");

    const { ProjectDate, editMode, setProjectDate } = useFormContext();

    useImperativeHandle(ref, () => ({
        setStartDateCheck(payload) {
            setNotStarted(payload)
        }
    }))

    useEffect(() => {
        setProjectDate("noStarted", notStarted)
    }, [notStarted])

    const inputChangeHandler: ChangeFunc = (text, ev) => {
        const n = ev?.currentTarget.name as string;
        setProjectDate(n, text)
    }

    const deadlineChangeHandler: ChangeFunc = (t) => {
        setProjectDate("deadline", t)
        handelEndDate(Number(t))
    }

    const handelEndDate = (n: number) => {
        let res: string = "";
        if (!ProjectDate.current?.deadline || n == 0)
            endDateInput_ref.current?.clear();
        else {
            const startDate = ProjectDate.current?.startDate as DateObject;
            const dateCopy = new DateObject(startDate)
            const _enddate = dateCopy?.add(n, "days")
            res = _enddate?.toString()
            endDateInput_ref.current?.changeValue(res)
        }
        setProjectDate("endDate", res)
    }

    const dateSelectHandler: SelectFunc = (payload) => {
        const count = Number(ProjectDate.current.deadline || 0)
        setProjectDate("startDate", payload as DateObject)
        setProjectDate("calenderMode", payload?.calendar.name as string)
        handelEndDate(count)
    }


    const nextButtonHandler = () => {
        //=====> Form Validation...
        if (!notStarted && !ProjectDate.current.deadline) {
            setError("jdf")
            return
        }
        //=====> Ge to Next Form...
        onFormSwitch(1)
    }


    const previousButtonHandler = () => onFormSwitch(-1)


    const startDateToggle = (ev: ChangeEvent<HTMLInputElement>) => {
        const checked = ev.currentTarget.checked;
        setNotStarted(checked)
    }

    return (<>
        <div className="flex-column gap-4 h-full">
            <div className="form_22 stepB_22">

                <div className="sub-title_22 h4 text-ligh">
                    Enter project dliver date...
                </div>


                <div className="check-box_22 flex-center gap-2 un-selecte">
                    <input type="checkbox" name="notStarted" id="check:NotStart" checked={notStarted} onChange={startDateToggle} />
                    <label htmlFor="check:NotStart" className="pointer">
                        The project has not started yet.
                    </label>
                </div>

                <FormDatePicker
                    onSelect={dateSelectHandler}
                    currentDate={ProjectDate.current?.startDate as string | DateObject}
                    currentMode={ProjectDate.current?.calenderMode as string}
                    editMode={editMode ? true : false}
                    disabled={notStarted}
                />

                <div className="flex-center gap-3">
                    <Input
                        name="deadline"
                        label={"Deadline"}
                        placeHolder='How many days?'
                        defaultValue={ProjectDate.current?.deadline}
                        type='number'
                        onchage={deadlineChangeHandler as ChangeFunc}
                        disabled={notStarted}
                        error={error}
                    />
                    <span className="self-end" style={{ opacity: notStarted ? 0.3 : 1 }}>
                        Day
                    </span>
                </div>


                <Input
                    ref={endDateInput_ref}
                    name='endDate'
                    label={"End At"}
                    defaultValue={ProjectDate.current?.endDate}
                    readOnly={true}
                    onchage={inputChangeHandler}
                    disabled={notStarted}
                    error={error}
                />

            </div>

            <div className="form-footer_22">

                <NextButton clickHandler={nextButtonHandler} />
                <PreviousButton clickHandler={previousButtonHandler} />
            </div>
        </div>

    </>)
}

export default DateForm