import { Clock,Flame } from 'lucide-react';
import { useData } from '@/utils/useData';
import Header from './Header'

const PlanGrid = () => {
  const prjData= useData((s) => s.projectData);
  console.log("PlanGrid Project Data:", prjData); // Debugging line to check if data is received correctly
  const border="border-4 border-amber-800 dark:border-amber-100 rounded-lg";
  return (
    <div className=" bg-amber-100 dark:bg-amber-900 min-h-screen w-full">
        <Header/>
        <div className='pt-40 max-w-4xl mx-auto '>
          <div className={`grid grid-cols-12 grid-rows-12 ${border}`}>
              
              <div className='col-span-12 row-span-1 m-2 flex'>
                  <h1 className={`p-2 ${border} text-2xl font-bold text-amber-950 dark:text-amber-50`}>{prjData?.title}</h1>
                  
                  <div className={`p-2 ${border}  font-bold text-amber-950 dark:text-amber-50 flex items-center ml-auto`}>
                    <Clock className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">{prjData?.estimated_time}</span>  
                  </div>
                  <div className={`p-2 ${border}  font-bold text-amber-950 dark:text-amber-50 flex items-center `}>
                    <Flame className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">Difficulty : {prjData?.difficulty}</span>  
                  </div>
              </div>
              
          </div>
        </div>
    </div>
  )
}

export default PlanGrid