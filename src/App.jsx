import { useState } from 'react'
import './App.css'
import FullContainer from "/src/components/FullContainer.jsx";

function App() {
  const [billAmount, setBillAmount] = useState(""); 
  //inizialmente stringa
  const [tipPercentum, setTipPercentum] = useState("");

  const [numTotal, setNumTotal] = useState(0);// numero iniziale per poter fare il calcolo finale

  function Total() {
    const billNum = Number(billAmount)
    //| converte in numeri |//
    const tipNum = Number(tipPercentum)

    const tipValue = billNum * tipNum / 100 //calcola la percentuale
    setNumTotal(billNum + tipValue) // aggiorna lo stato del totale cosi alla fine del calcolo appare al num totale finale
  }

  return (
    <>
      <FullContainer
        billAmount={billAmount} 
        setBillAmount={setBillAmount} 
        tipPercentum={tipPercentum} 
        setTipPercentum={setTipPercentum}
        numTotal={numTotal}
        Total={Total}/>
    </>
  )
}

export default App
