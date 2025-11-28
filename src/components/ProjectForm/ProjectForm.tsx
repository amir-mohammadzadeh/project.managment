import { useEffect, useRef, useState, type FormEvent } from 'react';
import FormDatePicker, { type SelectFunc } from '../AP.FormDatePicker/FormDatePicker'
import Input, { TextInput, type ChangeFunc, type InputHandleRef } from '../Input/Input'
import { DateObject } from 'react-multi-date-picker';
import { useMatch, useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { FaEdit } from 'react-icons/fa';
import { RiFunctionAddFill } from 'react-icons/ri';
import type { RootState } from '../../Redux/store';
import type { Project } from '../../global/interfaces';
import './ProjectForm.css' // => Code 22

interface FormValues {
    title?: string,
    companyName?: string,
    deadline?: string,
    discription?: string,
    startDate?: DateObject | null,
    endDate?: string,
    calenderMode?: string,
}

interface Prop {
    onSubmit: (form: FormData, action: string) => void,

}

const ProjectForm = ({ onSubmit }: Prop) => {
    const params = useParams()
    const _editMode = useMatch("/edit-project/:projectID")
    const [, _refresh] = useState(0);
    const [error, setError] = useState("");
    const form_ref = useRef<HTMLFormElement>(null)
    const formValues = useRef<FormValues | Project | null>(null)
    const endDateInput_ref = useRef<InputHandleRef>(null)
    const projectList = useSelector((statte: RootState) => statte._projects)
    const resetForm = () => _refresh(prevent => prevent += 1)

    //---->  Edit mode Handling:
    useEffect(() => {
        if (_editMode) {
            const curentProject = projectList.find(_P => _P.projectId == Number(params.projectID))
            formValues.current = curentProject as FormValues;
            resetForm()
        }
    }, [])


    const inputChangeHandler: ChangeFunc = (text, ev) => {
        const n = ev?.currentTarget.name as string;
        formValues.current = { ...formValues.current, [n]: text }
    }

    const deadlineChangeHandler: ChangeFunc = (t) => {
        formValues.current = { ...formValues.current, deadline: t }

        handelEndDate(Number(t))
    }

    const handelEndDate = (n: number) => {
        if (!formValues.current?.deadline) return;
        const startDate = formValues.current?.startDate as DateObject;
        const dateCopy = new DateObject(startDate)

        const _enddate = dateCopy?.add(n, "days")
        endDateInput_ref.current?.changeValue(_enddate?.toString() as string)
        formValues.current = { ...formValues.current, endDate: _enddate?.toString() as string }
    }

    const dateSelectHandler: SelectFunc = (payload) => {
        formValues.current = {
            ...formValues.current,
            startDate: payload,
            calenderMode: payload?.calendar.name
        }

        const count = Number(formValues.current.deadline || 0)
        handelEndDate(count)
    }

    const submitHandler = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        createForm()

    }

    const createForm = () => {
        const form = new FormData(form_ref.current || undefined)
        form.append('startDate', formValues.current?.startDate?.toString() as string)
        form.append('calenderMode', formValues.current?.calenderMode as string)
        if (!formValues.current?.deadline) {
            form.set("endDate", "")
        }

        let _error = false;

        if (form.get("title") == "") {
            setError("The project name must not be blank :(")
            _error = true;
        }

        if (!_error) {
            _editMode ? onSubmit(form, "EDIT") : onSubmit(form, "CREATE")
        }

    }

    return (<>
        <form ref={form_ref} id="ProjectForm" className="form_22 no-scrollbar" onSubmit={submitHandler}>
            <div className="form-content_22">

                <Input
                    name="title"
                    defaultValue={formValues.current?.title}
                    label={"Project Title"}
                    onchage={inputChangeHandler}
                    error={error}
                />
                <Input
                    name="companyName"
                    defaultValue={formValues.current?.companyName}
                    label={"Company Name"}
                    onchage={inputChangeHandler}
                />
                <FormDatePicker
                    onSelect={dateSelectHandler}
                    currentDate={formValues.current?.startDate as string | DateObject}
                    currentMode={formValues.current?.calenderMode as string}
                    editMode={_editMode ? true : false}
                />

                <div className="flex-center gap-3">
                    <Input name="deadline" label={"Deadline"} placeHolder='How many days?' defaultValue={formValues.current?.deadline} type='number' onchage={deadlineChangeHandler as ChangeFunc} />
                    <span className="self-end">
                        Day
                    </span>
                </div>


                <Input ref={endDateInput_ref} name='endDate' label={"End At"} defaultValue={formValues.current?.endDate} readOnly={true} onchage={inputChangeHandler} />


                <TextInput name="discription" label={"Discription"} placeHolder='About the project' defaultValue={formValues.current?.discription} className="disc-input_22" onchage={inputChangeHandler} />
            </div>

            <div className="px-4">


                <button type="submit" form="ProjectForm" className="btn flex-center gap-2 justy-center confirm_22" >
                    <span className="icon">
                        {_editMode ?
                            <FaEdit size={20} />
                            :
                            <RiFunctionAddFill size={24} />
                        }
                    </span>
                    <span>
                        {_editMode ? "Edit Project" : "Add Project"}
                    </span>
                </button>
            </div>
        </form>


    </>)
}
export default ProjectForm


/*
        const [_y, _m, _d] = uu?.split("/") as string[];
        let newDay = n + Number(_d)
        let newMonth = Number(_m)
        let newYear = Number(_y)
 
        if (newDay > 30) {
            let y1 = Math.floor(newDay / 30)
            let y2 = Math.floor(newDay % 30)
            newDay = y2;
            newMonth = Number(_m) + y1;
        }
 
        if (newMonth > 12) {
            let y1 = Math.floor(newMonth / 12)
            let y2 = Math.floor(newMonth % 12)
            newMonth = y2;
            newYear = Number(_y) + y1;
        }
 
        let date = `${newYear}/${newMonth < 10 ? "0" + newMonth : newMonth}/${newDay < 10 ? "0" + newDay : newDay}`;
 
        if (formValues.current?.calenderMode == "persian") {
            //const d = new DateObject(`${newYear}/${newMonth}/${newDay}`).convert(persian, persian_en);
            const d = new DateObject({date:`${newYear}/${newMonth}/${newDay}`,calendar:persian , locale: persian_en,format:"YYYY/MM/DD - MMM"});
            date = d.toString();
        }
 
 
endDateInput_ref.current?.changeValue(date)
formValues.current = { ...formValues.current, endDate: date }
*/
