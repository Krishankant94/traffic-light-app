
import './App.css'
import useTrafficControl from './hooks/useTrafficControl'

function Light({isActive , fillColor,children}) {
  return <li className={`${fillColor} ${isActive?'active':''}`}>{isActive?children:null}</li>
}

function App() {
   const {activeLight,counter} = useTrafficControl();
  return (
    <>
      <ul>
         <Light fillColor={'red'} isActive={activeLight==='R'}>{counter}</Light>
         <Light fillColor={'green'} isActive={activeLight==='G'}>{counter}</Light>
         <Light fillColor={'yellow'} isActive={activeLight==='Y'}>{counter}</Light>
      </ul>
    </>
  )
}

export default App
