import { useEffect, useRef, useState } from 'react'
import './Picker.css' // => Code 88
import { TiChevronLeft, TiChevronRight } from 'react-icons/ti'


const Picker = () => {
    return (
        <div className="container_88">



            <div className="picker-card_88">

                <div className="card-content_88">

                    <div className="header_88">


                        <div className="next-btn_88">
                            <TiChevronLeft size={20} />
                        </div>

                        <div className="year-month_88">

                            <div className="month_88">
                                Apryl
                            </div>
                            <div className="year_88">
                                2025
                            </div>
                        </div>
                        <div className="prevens-btn_88">
                            <TiChevronRight size={20} />
                        </div>

                    </div>

                    <div className="daies-name_88">
                        <table>
                            <thead>
                                <tr className="daies-list_88">

                                    {DAY_OF_WEEK.map(d =>
                                        <th key={d.id}>
                                            {d.key.slice(0, 2)}
                                        </th>
                                    )}
                                </tr>


                            </thead>

                            <DayNumbers />
                        </table>
                    </div>

                </div>


            </div>





        </div>
    )
}
export default Picker

const testDate = [
    [1, 2, 3, 4, 5, 6, 7],
    [8, 9, 10, 11, 12, 13, 14],
    [15, 16, 17, 18, 19, 20, 21],
    [22, 23, 24, 25, 26, 27, 28],
    [29, 30]
]


const DAY_OF_WEEK = [
    {
        id: 1,
        day: "Sunday",
        key: "Sun",
    },
    {
        id: 2,
        day: "Monday",
        key: "Mon",
    },
    {
        id: 3,
        day: "Tuesday",
        key: "Tue",
    },
    {
        id: 4,
        day: "Wednesday",
        key: "Wed",
    },
    {
        id: 5,
        day: "Thursday",
        key: "Thu",
    },
    {
        id: 6,
        day: "Friday",
        key: "Fri",
    },
    {
        id: 7,
        day: "Saturday",
        key: "Sat",
    }
]


const DayNumbers = () => {

    const [data, setData] = useState(testDate);
    const d = new Date()
    const currentDay = {
        y: d.getFullYear(),
        m: d.getMonth(),
        d: d.getDate()
    }
    const fristDay = `${currentDay.y}/${currentDay.m}/1`
    const _fd = new Date(currentDay.y, currentDay.m, 1)

    console.log(data)

    const CreatDayList = () => {
        let list = [];
        const fristDay = new Date(currentDay.y, currentDay.m, 1)
        const lastDay = new Date(currentDay.y, currentDay.m, 30)

        const _fd_Num = fristDay.getDay() + 1
        const _ld_Num = lastDay.getDay() + 1

        const startNum = _fd_Num != 1 ? 30 - _fd_Num + 2 : 1;
        const endNum = 7 - _ld_Num;



        const _r1 = Array.from({ length: _fd_Num - 1 }, (i, n) => n + startNum)
        const currentRange = Array.from({ length: 30 }, (i, n) => n + 1)
        const _r2 = endNum > 0 ? Array.from({ length: endNum }, (i, n) => n + 1) : []
        let day_Of_Month = [..._r1, ...currentRange, ..._r2]

        const _wCount = Math.ceil((30 + _fd_Num) / 7)
        for (let i = 0; i < _wCount; i++) {
            let uu = day_Of_Month.slice(i * 7, i * 7 + 7)
            list.push(uu)
        }

        setData(list)

    }

    const daiesClassGenerator = (d: number, w: number) => {
        const _d = new Date();
        let className = "";
        //
        if (
            (w == data.length - 1 && d <= data[w][6]) ||
            (w == 0 && d >= data[w][0])
        )
            className = "misc-days_88";

        if (d == _d.getDate()) {
            className = "today_88"
        }

        return className;
    }

    useEffect(() => {
        CreatDayList()
    }, [])



    return (
        <tbody>
            {data.map((i, idx) =>
                <tr key={idx}>
                    {i.map((j, k) =>

                        <td
                            key={k}
                            className={daiesClassGenerator(j, idx)}
                        >
                            {j}
                        </td>

                    )}
                </tr>
            )}
        </tbody>
    )
}






/*

    const DayComponenet = ({ d, w }: { d: number, w: number }) => {
        if (w == data.length - 1 && d <= data[w][6])
            return (
                <td className='des'>
                    {d}
                </td>
            )
        else if (w == 0 && d >= data[w][0])
            return (
                <td className='des'>
                    {d}
                </td>
            )
        else return (
            <td>
                {d}
            </td>
        )
    }


*/