import Input, { TextInput } from '../../components/Input/Input'
import DatePicker from "react-multi-date-picker"
import './AddNewProject.css' // => Code p3
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import FormDatePicker from '../../components/AP.FormDatePicker/FormDatePicker'
import { TbSquareRoundedChevronLeft } from "react-icons/tb";

const AddNewProject = () => {



  const inputChangeHandler = (text: string) => {
    console.log(text)
  }

  const t = new Date()
  t.setDate(t.getDate() + 3);


  return (
    <div className="main_p3">




      <header className="header_p3">
        <div className="h3 m-0">
          Add new project
        </div>

        <div className="flex-center gap-2 back-btn_p3">
          <span className="icon">
            <TbSquareRoundedChevronLeft size={22} />
          </span>
          <span>
            Go Back
          </span>
        </div>
      </header>

      <div className="add-card_p3">
        <form className="form_p3">

          <Input
            label={"Project Title"}
            onchage={inputChangeHandler}
          />
          <Input
            label={"Company Name"}
            onchage={inputChangeHandler}
          />
          <FormDatePicker />

          <div className="flex-center gap-3">

            <Input label={"Deadline"} placeHolder='How many days?' type='number' onchage={inputChangeHandler} />
            <span className="self-end">
              Day
            </span>
          </div>

          <div className="">
            <Input label={"End At"} readOnly={true} defaultValue={t.toISOString().split('T')[0]} onchage={inputChangeHandler} />

          </div>

          <TextInput label={"Discription"} placeHolder='About the project' className="disc-input_p3" onchage={inputChangeHandler} />


        </form>

        <div className="footer_p3">
          <div className="btn flex-center gap-2 justfy-center confirm_p3">
            <span className="icon">

            </span>
            Add
          </div>

        </div>

      </div>



    </div>
  )
}
export default AddNewProject