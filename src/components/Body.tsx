import { createBrowserRouter,RouterProvider } from "react-router-dom"

import Create from "./Create"
import Home from "./Home"
import PlanGrid from "./PlanGrid"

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
    {
      path:'/plan',
      element:<PlanGrid />
    }
  ])
  return (
    <div>
        <RouterProvider router={appRouter} />        
    </div>
  )
}
export default Body