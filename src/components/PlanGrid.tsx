import { Clock,Flame,Download, Axe, Bolt, Drill, ListCheck, Siren, } from 'lucide-react';
import { useData } from '@/utils/useData';
import { downloadBlueprint } from '@/utils/pdfMaker';

const PlanGrid = () => {
  const prjData= useData((s) => s.projectData);
  console.log("PlanGrid Project Data:", prjData); // Debugging line to check if data is received correctly
  const border="border-2 md:border-4 border-amber-800 dark:border-amber-100 rounded-lg";
  return (
    <div>
        
        <div className='pt-30 md:pt-40 md:max-w-4xl md:mx-auto'>
          {prjData && (
            <button 
              onClick={() => downloadBlueprint(prjData)} 
              className="p-2 w-full md:w-1/2 relative cursor-pointer justify-center bg-amber-500 text-amber-950 dark:bg-amber-700 dark:text-amber-50 rounded-md flex items-center my-2"
            >
              <div className=" absolute inset-0 pointer-events-none scale-60 animate-[ping_2s_linear_infinite] ring-3 ring-amber-700 dark:ring-amber-300 rounded-md opacity-50 z-0"></div>
              
               <Download className="mr-2" size={24} />
              Download Blueprint
            </button>
          )}
          <div className={`grid grid-cols-12 md:grid-rows-12 ${border}`}>
              
              <div className='col-span-12 md:row-span-1 m-2 flex flex-col md:flex-row'>
                  <h1 className={`p-2 ${border} text-lg md:text-2xl font-bold text-amber-950 dark:text-amber-50 flex items-center`}>{prjData?.title}</h1>
                  
                  <div className={`p-2 ${border} font-bold text-amber-950 dark:text-amber-50 flex items-center md:ml-auto`}>
                    <Clock className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">{prjData?.estimated_time}</span>  
                  </div>
                  <div className={`p-2 ${border}  font-bold text-amber-950 dark:text-amber-50 flex items-center `}>
                    <Flame className=" text-amber-950 dark:text-amber-50 " size={40} />
                    <span className="ml-2">Difficulty : {prjData?.difficulty}</span>  
                  </div>
              </div>
              <div className={`col-span-12 md:row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl md:text-2xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Lumber List <Axe size={30}/></h2>
                  <table className='text-sm md:text-lg m-2 border-separate border-spacing-y-3'>
                    <thead >
                    <tr>
                    <th className='border-2 '>
                      <span className="">Item</span>
                    </th>
                    <th className='border-2'>
                      <span className=''>Actual dimensions (inches)</span>
                    </th>
                    <th className='border-2'>
                      <span className=''>Quantity</span>
                    </th></tr>
                    </thead>
                    <tbody className={`p-2 font-bold text-amber-950 dark:text-amber-50 overflow-y-auto`}>
                    {prjData?.lumber_list.map((item, index) => (<tr key={index} className=" border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <th className="text-center border-2">{item.item}</th>
                      <td className='text-center border-2'>{item.actual_dim}</td>
                      <td className='text-center border-2'>{item.qty}</td></tr>
                    ))}
                
                  </tbody>
                  </table>
                  
              </div>
              <div className={`col-span-12 md:col-span-6 md:row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl md:text-2xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Hardware List <Bolt size={30}/></h2>
                  <div className={`p-2 text-sm md:text-lg font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.hardware.map((item, index) => (<div key={index} className="flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span>{item}</span>
                      </div>
                    ))}
                  </div>
              </div>
              <div className={`col-span-12 md:col-span-6 md:row-span-3  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl md:text-2xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Tools <Drill size={30}/></h2>
                  <span className='flex justify-between items-center mx-auto font-bold bg-red-700 dark:bg-red-400 p-1 rounded-lg text-amber-200 dark:text-amber-900'><Siren/>HANDLE WITH CARE<Siren/></span>
                  <div className={`p-2 text-sm md:text-lg font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.tools.map((item, index) => (<div key={index} className="flex justify-between border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-1">
                      <span>{item}</span>
                      </div>
                    ))}
                  </div>
              </div>
              <div className={`col-span-12 md:row-span-5  m-2 flex flex-col ${border}`}>
                  <h2 className={`p-2 text-xl md:text-2xl font-bold text-amber-950 dark:text-amber-50 flex mx-auto `}>Assembly Steps <ListCheck size={30}/></h2>
                  <div className={`p-2 text-sm md:text-lg font-bold text-amber-950 dark:text-amber-50 flex flex-col ml-2 overflow-y-auto`}>
                    {prjData?.assembly_steps.map((item, index) => (<div key={index} className="flex justify-start border border-amber-800 dark:border-amber-100 rounded-md p-1 mb-3">
                      <span >{index+1}. {item}</span>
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