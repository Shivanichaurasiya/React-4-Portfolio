//import logo from './logo.svg';
import './App.css';
//import FunctionComp from './components/FunctionComp';
import Fc from './components/FunctionComp'
import { ClassComp , ClassComp1 } from './components/ClassComp';
import Click from './components/Click';
import { Counter } from './components/Counter';
import ParentComp from './components/ParentComp'
import NwwComp from './components/NwwComp';


function App() {
  return (
    <div>
    {/* <h1>Hello</h1>
    <Fc></Fc> */}
   
    {/* <ClassComp></ClassComp>
    <ClassComp1></ClassComp1>
    <Click></Click>
    <Counter></Counter>
    <ParentComp></ParentComp> */}
    <NwwComp></NwwComp>
    </div>  
  )
}

export default App;
