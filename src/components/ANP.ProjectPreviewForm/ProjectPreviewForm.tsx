import { RiResetRightLine } from 'react-icons/ri'
import type { Project } from '../../global/interfaces'
import './ProjectPreviewForm.css' // => Code 23
import { FiCheckCircle } from 'react-icons/fi'

interface Prop {
    project: Project,
    editMode: boolean,
    onReset: () => void
}

// &#128522;   => 😊

const ProjectPreviewForm = ({ project, editMode, onReset }: Prop) => {



    return (
        <div className="preview-form_23">
            <div className="content_23">

                <div className="massege_23 col-span_23">
                    {editMode ? "New project edited successfully " : "New project added successfully "}😊
                </div>

                <div className="item_23 col-span_23">
                    <span className="label_23">
                        Name:
                    </span>
                    <span className="value_23">
                        {project.title}
                    </span>
                </div>
                <div className="item_23 col-span_23">
                    <span className="label_23">
                        CompanyName:
                    </span>
                    <span className="value_23">
                        {project.companyName ||
                            <span className="empty-item_23">#######</span>
                        }
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        Satrt date:
                    </span>
                    <span className="value_23">
                        {project.startDate}
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        End date:
                    </span>
                    <span className="value_23">
                        {project.endDate ||
                            <span className="empty-item_23">#######</span>
                        }
                    </span>
                </div>
                <div className="item_23">
                    <span className="label_23">
                        DeadLine:
                    </span>
                    <span className="value_23">
                        {project.deadline ||
                            <span className="empty-item_23">###</span>
                        } days
                    </span>
                </div>
                <div className="disc_23">
                    <span className="label_23">
                        Discription:
                    </span>
                    <p className="value_23 m-0 no-scrollbar">
                        {project.discription ||
                            <span className="empty-item_23">No explanation given :(</span>
                        }
                    </p>
                </div>

            </div>
            <div className="px-4">

                <button type="button" className="btn flex-center gap-2 reset-btn_23" onClick={onReset}>
                    <span className="icon">
                        {editMode ?
                            <FiCheckCircle size={24} />
                            :
                            <RiResetRightLine size={24} />
                        }
                    </span>
                    <span>
                        {editMode ? "Confirm" : "Add New One"}

                    </span>
                </button>
            </div>

        </div>
    )
}
export default ProjectPreviewForm