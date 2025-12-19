import { useRef, useState, type AnimationEvent, type FormEvent } from 'react';
import DateForm from './FormContents/DateForm';
import PreviewForm from './FormContents/PreviewForm';
import InformationForm from './FormContents/InformationForm';
import useFormEditModeData from '../../Hook/useFormEditModeData';
import type { FormContentProp, PF_ExternalFunc, SubmitFunc } from './Interface';
import useFormContext from '../../Hook/useFormContext';
import useDateConvert from '../../Hook/useDateConvert';
import { EDIT_PAGE_ROUTE } from './contextAPI';
import './ProjectForm.css' // => Code 22
import './FormContents/FormContents.css' // => Code 22

const NOT_START_KEY = 3;

const ProjectForm = ({ onCreateSubmit, onEditSubmit }: FormContentProp) => {
    const convert = useDateConvert()
    const step = useRef<number>(1)
    const form_ref = useRef<HTMLFormElement>(null)
    const previewForm_func = useRef<PF_ExternalFunc>(null)

    const { ProjectDate, editMode } = useFormContext();
    //___ Set form's default values and reset form handler:
    const { dateForm_func } = useFormEditModeData(NOT_START_KEY, EDIT_PAGE_ROUTE)


    const formSwitchHandler = (n: number) => {
        step.current += n;
        let ACTIVE_ANIM = ".3s active_anim_22 forwards";
        let DEACTIVE_ANIM = ".3s goback_anim_22 forwards";
        const cards = form_ref.current?.childNodes as NodeListOf<HTMLDivElement>

        let currentForm = form_ref.current?.parentElement?.querySelector(".active-form_22") as HTMLDivElement;
        let nextForm = cards.item(step.current - 1) as HTMLDivElement;

        if (n < 0) {
            ACTIVE_ANIM = ".3s goback_anim_22 reverse forwards";
            DEACTIVE_ANIM = ".3s active_anim_22 reverse forwards";
        }

        currentForm.style.setProperty("animation", DEACTIVE_ANIM)
        nextForm?.style?.setProperty("animation", ACTIVE_ANIM)

        if (step.current == 3)
            previewForm_func.current?.setPriveiwData()

    }

    const cardAnimationEndHandler = (ev: AnimationEvent<HTMLDivElement>) => {
        let className = "form-card_22";
        const key = ev.currentTarget.accessKey;

        if (Number(key) < step.current)
            className = `${className} deactive-form_22`;
        else if (Number(key) > step.current)
            className = `${className} inline-form_22`;
        else if (Number(key) == step.current)
            className = `${className} active-form_22`;

        ev.currentTarget.style.removeProperty("animation");
        ev.currentTarget.className = className;

    }

    //========= Form Submit Handler =================\\
    const submitHandler = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        createForm()
    }

    const createForm = async () => {
        const form = new FormData(form_ref.current || undefined)
        if (ProjectDate.current.calenderMode == "persian") {
            const _sd = convert.toGregorian(ProjectDate.current?.startDate!).toString();
            const _ed = convert.toGregorian(ProjectDate.current.endDate!).toString();
            form.append('startDate', _sd);
            form.set("endDate", _ed);
        } else {
            form.append('startDate', ProjectDate.current?.startDate?.toString()!)
        }
        form.append('calenderMode', ProjectDate.current?.calenderMode!)

        if (!ProjectDate.current?.deadline) {
            form.set("endDate", "")
        }

        let result: boolean = false;

        editMode ?
            result = await onEditSubmit(form) :
            result = await onCreateSubmit(form);


        previewForm_func.current?.setSubmitResult(result)

    }

    return (<>

        <form ref={form_ref} id="ProjectForm" className="form-container_22 no-scrollbar" onSubmit={submitHandler}>

            <div className="form-card_22 active-form_22" accessKey='1' onAnimationEnd={cardAnimationEndHandler}>
                <InformationForm onFormSwitch={formSwitchHandler} />
            </div>
            <div className="form-card_22 inline-form_22" accessKey='2' onAnimationEnd={cardAnimationEndHandler}>
                <DateForm ref={dateForm_func} onFormSwitch={formSwitchHandler} />
            </div>

            <div className="form-card_22 inline-form_22" accessKey='3' onAnimationEnd={cardAnimationEndHandler}>
                <PreviewForm ref={previewForm_func} onPrevious={() => formSwitchHandler(-1)} />
            </div>

        </form>


    </>)
}
export default ProjectForm
