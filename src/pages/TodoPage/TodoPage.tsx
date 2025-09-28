import { useRef } from 'react'
import ProjectDetailes from '../../components/ProjectDetailes/ProjectDetailes'
import AddButton from '../../components/AddButton/AddButton'
import TodoGridContainer from '../../components/TodoGridContainer/TodoGridContainer'
import { useOutClicker } from '../../Hook/useOutsideClick'
import './TodoPage_p2.css' // => Code p2


const TodoPage = () => {
  const todo_content = useRef<HTMLDivElement | any>(null);
  const clickAction = useOutClicker(closeDetiles)

  function closeDetiles() {
    const elem = todo_content.current?.querySelector(".collapse-btn_14")
    elem?.classList.remove("collapse-active_14")
    elem?.parentElement?.style.removeProperty("--transform")
    setTimeout(() => {
      todo_content.current?.style.removeProperty("width")
      todo_content.current?.style.removeProperty("backdrop-filter")
    }, 300)
  }


  return (
    <div className="main_p2 h-full">
      <div className="page-content_p2">
        <div className="todo-content_p2">
          <AddButton />
          <TodoGridContainer className="todo-grid_p2 no-scrollbar" />
        </div>

        <div ref={todo_content} className="project-info_p2" onClick={ev => clickAction(ev, todo_content.current?.children[0])}>
          <ProjectDetailes />
        </div>
      </div>
    </div>
  )
}
export default TodoPage