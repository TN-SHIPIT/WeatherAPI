
import './App.css'
 import {useRef} from 'react'
import { fetchImage } from './FetchImage'
function HomePage(){

const contentBox=useRef(null)
const inputBox=useRef(null)

return(
  <>
  <main className='sky h-screen w-screen flex items-center overflow-hidden'>
    <div className='clouds' aria-hidden='true'>
      <span className='cloud cloud-one'></span>
      <span className='cloud cloud-two'></span>
      <span className='cloud cloud-three'></span>
      <span className='cloud cloud-four'></span>
    </div>
    <div ref={contentBox} className='flex items-center  w-full  h-150 justify-center-safe'>
      <div className='content-card flex flex-col rounded-3xl gap-y-20 justify-center-safe h-full w-2/4'>
      <h2 className='weather-title h-40 text-6xl flex justify-center items-center'>Find about the Weather</h2>
      <div className='w-full gap-y-10 flex flex-col'>
       <input ref={inputBox} type='text' placeholder='Enter a City/Town e.g. London' className='weather-input text-center pt-7 text-[40px] h-24 pb-5'>
       </input>
       <div className='flex justify-center'>
      <button type='submit' className='weather-button w-3/10 h-15 text-[30px]' onClick={async()=>{
          fetchImage(inputBox.current.value)
      }}>Enter</button>
      </div>
      </div>
      </div>
    </div>
  </main>
  </>
)
}
export default HomePage