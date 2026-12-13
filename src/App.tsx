
import { Suspense } from "react";
import MainComponent from "./components/MainComponent"
import type { TCard } from "./Card";



const technologyPromise:Promise<TCard[]> =fetch('/technology.json').then((res)=>res.json());
function App() {
 
  return (
   
    <>
   <Suspense fallback={<p>Loading...</p>}>
    <MainComponent technologyPromise={technologyPromise}/>
   </Suspense>  
 

    </>
  )
}

export default App
