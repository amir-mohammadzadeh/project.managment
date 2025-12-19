import { useState } from "react";
import Input, { TextInput, type ChangeFunc } from "../../Input/Input";
import { NextButton } from "../FooterButtons/FooterButtons";
import type { FormCardProp } from "../Interface";
import useFormContext from "../../../Hook/useFormContext";


const InformationForm = ({ onFormSwitch }: FormCardProp) => {
    const [error, setError] = useState("");
    const { ProjectInformation, setProjectInformation } = useFormContext();


    const inputChangeHandler: ChangeFunc = (text, ev) => {
        const n = ev?.currentTarget.name as string;
        setProjectInformation(n, text)
    }

    const nextButtonHandler = () => {

        if (ProjectInformation.current?.title) {
            onFormSwitch(1)
        } else {
            setError("The project title must not be empty :(")
        }
    }

    return (<>
        <div className="flex-column gap-4 h-full">

            <div className="form_22 stepA_22">

                <div className="sub-title_22 h4 text-ligh">
                    Enter project information...
                </div>

                <Input
                    name="title"
                    label={"Project Title"}
                    defaultValue={ProjectInformation.current?.title}
                    onchage={inputChangeHandler}
                    error={error}
                />
                <Input
                    name="companyName"
                    label={"Company Name"}
                    defaultValue={ProjectInformation.current?.companyName}
                    onchage={inputChangeHandler}
                />

                <TextInput
                    name="discription"
                    label={"Discription"}
                    placeHolder='About the project'
                    defaultValue={ProjectInformation.current?.discription}
                    className="disc-input_22"
                    onchage={inputChangeHandler}
                />
            </div>

            <div className="form-footer_22">
                <NextButton clickHandler={nextButtonHandler} />
            </div>

        </div>

    </>)
}

export default InformationForm