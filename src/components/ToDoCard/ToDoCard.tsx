import './ToDoCard.css' // => Code 15 & Code 16
import { useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import CardContent from './FrontSide'
import EditCard from './BackSide'


interface Prop {
  id: number,
  theme: string[],
}



const ToDoCard = ({ theme, id }: Prop) => {

  const cardContent = useRef<HTMLDivElement>(null)
  const [isDone, setIsDone] = useState(false);
  const [isPin, setIsPin] = useState(false);

  const cardTheme = {
    background: isDone ? "#404040" : theme[0],
    iconsColor: isDone ? "#060606" : theme[1]
  }

  const cardStyles = {
    "--color-dark": theme[2],
    "--color-light": theme[1],
    "--shadow": theme[0],
    order: isPin ? -1 : 'unset',
  }


  const cardActionsHandler = (actionName: string, ...arg: any) => {

    switch (actionName) {
      case "DONE": setCardToDone(arg[0])

        break
      case "REMAIND":

        break
      case "PIN":

        break
      case "EDIT":

        break
      case "DELETE":

        break

    }
  }


  const setCardToDone = (status: boolean) => {
    const l = cardContent.current?.parentElement
    console.log('Is Done....', status)
    if (status) {
      cardContent.current?.classList.add("tess")
      setTimeout(() => {
        cardContent.current?.classList.remove("tess")
        l?.removeChild(cardContent.current as HTMLDivElement)
        l?.appendChild(cardContent.current as HTMLDivElement)
        setIsDone(status)
      }, 450)
    } else setIsDone(status)

  }



  return (
    <div className="card_15 un-selecte"
      ref={cardContent}
      style={cardStyles as CSSProperties}
      onDoubleClick={() => setIsDone(!isDone)}
    >

      <div className="flip_container flip_action-">

        <CardContent onAction={cardActionsHandler} cardID={id} />
        <EditCard id={2} text='Lorem ipsum dolor sit amet consectetur adipisicing elit.' />

      </div>

    </div>
  )
}

export default ToDoCard


const THEME = [
  {
    id: 1,
    shadowColor: "#fcb0ab",
    lightColor: "#ed0000",
    darkColor: "#ed0000"
  },
  {
    id: 2,
    shadowColor: "#fcd4ab",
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
