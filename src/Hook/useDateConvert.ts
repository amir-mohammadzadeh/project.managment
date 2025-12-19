import { DateObject } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import gregorian from "react-date-object/calendars/gregorian"
import persian_en from "react-date-object/locales/persian_en"
import gregorian_en from "react-date-object/locales/gregorian_en"


type D = DateObject | string;

const DEFAULT_FORMAt = "YYYY/MM/DD - MMM";

const useDateConvert = (dateFormat?: string) => {

    const DATE_FORMAT = dateFormat || DEFAULT_FORMAt;

    const toPersian = (date: D) => {
        const d_obj = new DateObject({
            date: date,
            format: DATE_FORMAT,
            calendar: gregorian,
            locale: gregorian_en
        })
        const newDate = d_obj.convert(persian, persian_en)
        return newDate;
    }

    const toGregorian = (date: D) => {
        const d_obj = new DateObject({
            date: date,
            format: DATE_FORMAT,
            calendar: persian,
            locale: persian_en
        })
        const newDate = d_obj.convert(gregorian, gregorian_en)
        return newDate;
    }

    return { toPersian, toGregorian }
}
export default useDateConvert