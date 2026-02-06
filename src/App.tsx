import { createBrowserRouter,RouterProvider } from "react-router-dom"

import Body from "./components/Body"
function App() {
  const appRouter = createBrowserRouter([
    {
      path:'/',
      element:<Body/>
    },
    {
      path:'/create',
      element:<div>create</div>
    }
  ])
  
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  )
}

export default App
