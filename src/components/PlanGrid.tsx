import { Clock,Flame,Download, Axe, Bolt, Drill, ListCheck, Siren, } from 'lucide-react';
import { useData } from '@/utils/useData';
import { downloadBlueprint } from '@/utils/pdfMaker';

const PlanGrid = () => {
  const prjData= useData((s) => s.projectData);
  console.log("PlanGrid Project Data:", prjData); // Debugging line to check if data is received correctly
  const border="border-4 border-amber-800 dark:border-amber-100 rounded-lg";
  return (
    <div>
        
        <div className='pt-40 max-w-4xl mx-auto '>
          {prjData && <button onClick={()=>downloadBlueprint(prjData)} className="p-2 cursor-pointer bg-amber-500 text-amber-950 dark:bg-amber-700 dark:text-amber-50 rounded-md flex items-center m-2">
            <Download className="mr-2" size={24} />
            Download Blueprint
          </button>}
          <div className={`grid grid-cols-12 grid-rows-12 ${border}`}>
              
              <div className='col-span-12 row-span-1 m-2 flex'>
                  <h1 className={`p-2 ${border} text-2xl font-bold text-amber-950 dark:text-amber-50 flex items-center`}>{prjData?.title}</h1>
                  
                  <div className={`p-2 ${border}  font-bold text-amber-950 dark:text-amber-50 flex items-center ml-auto`}>
                    <Clock className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">{prjData?.estimated_time}</span>  
                  </div>
                  <div className={`p-2 ${border}  font-bold text-amber-950 dark:text-amber-50 flex items-center `}>
                    <Flame className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">Difficulty : {prjData?.difficulty}</span>  
                  </div>
              </div>
              <div className={`col-span-12 row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 font-bold text-amber-950 dark:text-amber-50 flex mx-auto text-2xl`}>Lumber List <Axe size={30}/></h2>
                  <div className="m-2 flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 ml-">
                      <span className="">Item</span>
                      <span className=' ml-auto mr-40'>Actual dimensions (inches)</span>
                      <span className=''>Quantity</span></div>
                  <div className={`p-2  font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.lumber_list.map((item, index) => (<div key={index} className="flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span className="">{item.item}</span>
                      <span className=' ml-auto mr-40'>{item.actual_dim}</span>
                      <span className=''>{item.qty}</span></div>
                    ))}
                  </div>
              </div>
              <div className={`col-span-6 row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Hardware List <Bolt size={30}/></h2>
                  <div className={`p-2  font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.hardware.map((item, index) => (<div key={index} className="flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span className="">{item}</span>
                      </div>
                    ))}
                  </div>
              </div>
              <div className={`col-span-6 row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Tools <Drill size={30}/></h2>
                  <span className='flex justify-between items-center mx-auto font-bold bg-red-700 dark:bg-red-400 p-1 rounded-lg text-amber-200 dark:text-amber-900'><Siren/>HANDLE WITH CARE<Siren/></span>
                  <div className={`p-2  font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.tools.map((item, index) => (<div key={index} className="flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span className="">{item}</span>
                      </div>
                    ))}
                  </div>
              </div>
              <div className={`col-span-12 row-span-5  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Assembly Steps <ListCheck size={30}/></h2>
                  <div className={`p-2  font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.assembly_steps.map((item, index) => (<div key={index} className="flex justify-start border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span className="">{index+1}. {item}</span>
                      </div>
                    ))}
                  </div>
              </div>
              
          </div>
        </div>
    </div>
  )
}

export default PlanGrid