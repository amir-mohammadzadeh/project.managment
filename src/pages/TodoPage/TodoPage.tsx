import { useRef } from 'react'
import ProjectDetailes from '../../components/ProjectDetailes/ProjectDetailes'
import AddButton from '../../components/AddButton/AddButton'
import ToDoCard from '../../components/ToDoCard/ToDoCard'
import './TodoPage_p2.css' // => Code p2


const TodoPage = () => {
    const themeflag = useRef(THEME);


    const GrideContent = () => {
        const NOTES: number[] = Array.from(Array(10).keys())

        const content = useRef<HTMLDivElement>(null);

        const setCardTheme = () => {
            if (themeflag.current.length == 0) themeflag.current = THEME;
            const _idx = Math.floor(Math.random() * THEME.length)
            const _ct = THEME[_idx]
            themeflag.current = themeflag.current.filter(i => i.id != _ct.id)
            return [_ct.shadowColor, _ct.lightColor, _ct.darkColor]

        }
        return (
            <div ref={content} className="todo-grid_p2 no-scrollbar">

                {NOTES.map(note =>
                    <ToDoCard key={note} id={note + 1} theme={setCardTheme()} />
                )}

            </div>
        )
    }


    return (
        <div className="main_p2 h-full">
            <div className="page-content_p2">
                <div className="todo-content_p2">
                    <AddButton />
                    <GrideContent />
                </div>

                <div className="project-info_p2">
                    <ProjectDetailes />
                </div>

                <div className="testbtn" hidden>
                    <div className="icon">
                        {"<"}
                    </div>
                </div>

            </div>
        </div>
    )
}
export default TodoPage

const THEME = [
  {
    id: 1,
    shadowColor: "#fcb0ab",
    lightColor: "#ed0000",
    darkColor: "#ed0000"
  },
  {
    id: 2,
    shadowColor: "#ce666f",
    lightColor: "#f41304",
    darkColor: "#f41304"
  },
  {
    id: 3,
    shadowColor: "#fcfbab",
    lightColor: "#8f8d00",
    darkColor: "#e9e60c"
  },
  {
    id: 4,
    shadowColor: "#c7fcab",
    lightColor: "#266e00",
    darkColor: "#55e906"
  },
  {
    id: 5,
    shadowColor: "#abfccb",
    lightColor: "#037b33",
    darkColor: "#0cec66"
  },
  {
    id: 6,
    shadowColor: "#abfcf4",
    lightColor: "#006b60",
    darkColor: "#0af1d9"
  },
  {
    id: 7,
    shadowColor: "#abcbfc",
    lightColor: "#003380",
    darkColor: "#0d66ee"
  },
  {
    id: 8,
    shadowColor: "#beabfc",
    lightColor: "#3203cc",
    darkColor: "#a891f3"
  },
  {
    id: 9,
    shadowColor: "#e2abfc",
    lightColor: "#7200a8",
    darkColor: "#b54fe6"
  },
  {
    id: 10,
    shadowColor: "#fcabef",
    lightColor: "#bf00a0",
    darkColor: "#ef1dcd"
  },
  {
    id: 11,
    shadowColor: "#fcabc5",
    lightColor: "#e7004a",
    darkColor: "#f43b76"
  }
]


/*
const THEME = [
    {
        id: 1,
        bg: "#fcb0ab",
        color: "#ed0000"
    },
    {
        id: 2,
        bg: "#fcd4ab",
        color: "#f41304"
    },
    {
        id: 3,
        bg: "#fcfbab",
        color: "#8f8d00"
    },
    {
        id: 4,
        bg: "#c7fcab",
        color: "#266e00"
    },
    {
        id: 5,
        bg: "#abfccb",
        color: "#037b33"
    },
    {
        id: 6,
        bg: "#abfcf4",
        color: "#006b60"
    },
    {
        id: 7,
        bg: "#abcbfc",
        color: "#003380"
    },
    {
        id: 8,
        bg: "#beabfc",
        color: "#3203cc"
    },
    {
        id: 9,
        bg: "#e2abfc",
        color: "#7200a8"
    },
    {
        id: 10,
        bg: "#fcabef",
        color: "#bf00a0"
    },
    {
        id: 11,
        bg: "#fcabc5",
        color: "#e7004a"
    }
]
*/