import { createBrowserRouter,RouterProvider } from "react-router-dom"

import Create from "./Create"
import Home from "./Home"

const Body = () => {
     const appRouter = createBrowserRouter([
    {
      path:'/',
      element:<Home/>
    },
    {
      path:'/create',
      element:<Create />
    },
  ])
  return (
    <div>
        <RouterProvider router={appRouter} />        
    </div>
  )
}
export default Body