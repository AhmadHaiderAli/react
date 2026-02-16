import {createBrowserRouter} from "react-router-dom";
import App from "../App";
export const router = createBrowserRouter([
    {
        path:"/",
        element: <App/>,
        errorElement: <AppError/>,
        children:[
            {index: true, element:<Showcase/>},
            {path:"about",element:<About />}
        ]
    }
])
