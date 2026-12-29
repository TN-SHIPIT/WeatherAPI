
import './App.css'
 import {useRef} from 'react'
function HomePage(){

const contentBox=useRef(null)
const inputBox=useRef(null)

return(
  <>
  <main className='h-screen w-screen flex items-center'>
    <div ref={contentBox} className='flex items-center  w-full  h-150 justify-center-safe'>
      <div className='flex flex-col  border rounded-lg  gap-y-20 justify-center-safe  h-full w-2/4'>
      <h2 className=' h-40 text-6xl flex justify-center items-center'>Find about the Weather</h2>
      <div ref={inputBox} className='w-full gap-y-10 flex flex-col'>
       <input type='text' placeholder='Enter a City/Town e.g. London' className='text-center pt-7 text-[40px] h-24 bg-gray-200 pb-5 border-2'>
       </input>
       <div className='flex justify-center'>
      <button type='submit' className='bg-blue-200 w-3/10 h-15 text-[30px]'>Enter</button>
      </div>
      </div>
      </div>
    </div>
  </main>
  </>
)
}
export default HomePage