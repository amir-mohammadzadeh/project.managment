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
                path:"t",
                element:<TodoPage/>
            },
            {
                path:"a",
                element:<AddNewProject />
            },
        ]
        
    }
    
]as RouteObject[])

export default routes