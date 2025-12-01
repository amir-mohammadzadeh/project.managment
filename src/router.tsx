import { createBrowserRouter, type RouteObject } from "react-router"
import App from './App.tsx'
import ProjectsPage from "./pages/ProjectsPage/ProjectsPage.tsx"
import TodoPage from "./pages/TodoPage/TodoPage.tsx"
import AddNewProject from"./pages/AddNewProject/AddNewProject.tsx"


const routes = createBrowserRouter([
    {
        path:"/",
        element:<App />,
        children:[
            {
                path:"",
                element:<ProjectsPage/>
            },
            {
                path:"todo-list/:projectID",
                element:<TodoPage/>
            },
            {
                path:"add-new-project",
                element:<AddNewProject />
            },
            {
                path:"edit-project/:projectID",
                element:<AddNewProject />
            },
        ]
        
    }
    
]as RouteObject[] , {basename:"/project.managment/"})

export default routes