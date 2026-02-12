
import Header from './Header'

const PlanGrid = () => {
  return (
    <div className=" bg-amber-100 dark:bg-amber-900 min-h-screen w-full">
        <Header/>
        <div className='pt-40 max-w-4xl mx-auto '>
          <div className='grid grid-cols-12 grid-rows-12 border-4 border-amber-800 dark:border-amber-100 rounded-lg'>
              
              <div className='col-span-4 row-span-4 border-2 flex items-center justify-center'>
                  <h1 className='text-2xl font-bold text-amber-950 dark:text-amber-50'>Cut List</h1>
              </div>
          </div>
        </div>
    </div>
  )
}

export default PlanGrid