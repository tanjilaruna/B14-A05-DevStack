import { use, useState} from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Technology from "./Technology";
import type { TCard } from "../Card";
import { ToastContainer } from "react-toastify";
import Footer from "../footer";



type TMaincomponentProps = {
 technologyPromise: Promise<TCard[]>;
 
};

const MainComponent = ({technologyPromise}:TMaincomponentProps)=> {
  const technologyData = use(technologyPromise);
   const [myStack, setMyStack] = useState<TCard[]>([]);
   

  return (
    <>
      <Navbar />
      <Hero />
      <Technology technologyData={technologyData} myStack={myStack} setMyStack={setMyStack}/>
      <ToastContainer position="bottom-right" autoClose={3000} />
      < Footer/>
    </>
  );
};

export default MainComponent;