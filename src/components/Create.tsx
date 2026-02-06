
import { FileUploadDemo } from './FileUploadDemo'
import GptSearchBar from './GptSearchBar'
import Header from './Header'
import { Hammer,PencilRuler } from 'lucide-react'
const Create = () => {
  return (
    <div className="bg-amber-100 dark:bg-amber-900 w-full">
        <Header/>
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="mt-30 flex text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
                You think it 
                <PencilRuler className="ml-2 dark:text-amber-200 text-amber-950 items-center " size={50} strokeWidth={1.5}/>
            </h1>
                <h1 className="flex text-5xl font-bold font-mono text-amber-950 dark:text-amber-50">
                <Hammer 
                    className="mr-2 dark:text-amber-200 text-amber-950 items-center" size={50} strokeWidth={1.5}/>
                we help you build it</h1>
                <FileUploadDemo/>
        </div>
    </div>
  )
}

export default Create