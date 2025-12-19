import { useImperativeHandle, useState, type Ref } from "react";
import { useNavigate } from "react-router";
import { SubmitButton, PreviousButton, ResetButton, ConfirmButton } from "../FooterButtons/FooterButtons";
import type { DateFormValues, FormInputes, InfoFormValues, PF_ExternalFunc } from "../Interface";
import './PreviewForm.css' // => Code 23
import useFormContext from "../../../Hook/useFormContext";

interface Prop {
    onPrevious: () => void,
    ref: Ref<PF_ExternalFunc>
}

type Previewdata = InfoFormValues & DateFormValues;

// &#128522;   => 😊

const PreviewForm = ({ onPrevious, ref }: Prop) => {
    const navigation = useNavigate()

    const [submitStatus, setSubmitStatus] = useState<string | null>("DEMO");

    const [project, setProject] = useState<Previewdata | null>(null);

    const { ProjectDate, ProjectInformation,editMode, onFormReset } = useFormContext();

    useImperativeHandle(ref, () => ({
        setPriveiwData() {
            const _ns = ProjectDate.current.noStarted;
            let _df = {
                startDate: _ns ?
                    "The project will start in the future..." :
                    ProjectDate.current.startDate?.toString(),
                endDate: _ns ? null : ProjectDate.current.endDate,
                deadline: _ns ? null : ProjectDate.current.deadline,
                calenderMode: ProjectDate.current.calenderMode
            } as DateFormValues;

            setProject({
                ...ProjectInformation.current,
                ..._df
            })

        },
        setSubmitResult(status: boolean) {
            setSubmitStatus(status ? "SUCCESS" : "ERROR")
        }
    }))


    const confirmButtonHandler = () => {
        navigation('/', { replace: true })
    }


    if (!project) return null;
    return (
        <div className="flex-column gap-4 h-full">
            <div className="content_23">

                {submitStatus == "SUCCESS" &&
                    <div className="massege_23 col-span_23" >
                        {editMode ? "The project edited successfully " : "New project added successfully "}😊
                    </div>
                }

                {submitStatus == "ERROR" &&
                    <div className="error_23 col-span_23" >
                        Sorry, an error occurred. Please try again.😓
                    </div>
                }

                <div className="item_23 col-span_23">
                    <span className="label_23">
                        Name:
                    </span>
                    <span className="value_23">
                        {project?.title}
                    </span>
                </div>
                <div className="item_23 col-span_23">
                    <span className="label_23">
                        CompanyName:
                    </span>
                    <span className="value_23">
                        {project?.companyName ||
                            <span className="empty-item_23"> &#10008; &#10008; &#10008; </span>
                        }
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        Satrt date:
                    </span>
                    <span className="value_23">
                        {project?.startDate?.toString()}
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        End date:
                    </span>
                    <span className="value_23">
                        {project?.endDate ||
                            <span className="empty-item_23"> &#10008; &#10008; &#10008; </span>
                        }
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        DeadLine:
                    </span>
                    <span className="value_23">
                        {project?.deadline ?
                            `${project?.deadline} days` :
                            <span className="empty-item_23"> &#10008; &#10008; &#10008; </span>
                        }
                    </span>
                </div>
                <div className="disc_23">
                    <span className="label_23">
                        Discription:
                    </span>
                    <p className="value_23 m-0 no-scrollbar">
                        {project?.discription ||
                            <span className="empty-item_23">No explanation given :(</span>
                        }
                    </p>
                </div>

            </div>

            <div className="form-footer_22">

                {submitStatus == "SUCCESS" ? <>

                    <ConfirmButton clickHandler={confirmButtonHandler} />
                    {!editMode && <ResetButton clickHandler={onFormReset} />} 

                </> : <>

                    <SubmitButton editMode={editMode} />
                    <PreviousButton clickHandler={onPrevious} />
                </>
                }

            </div>
        </div>
    )
}
export default PreviewForm