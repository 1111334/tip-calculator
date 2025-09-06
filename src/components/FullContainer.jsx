
function FullContainer({
    billAmount,
    setBillAmount,
    tipPercentum,
    setTipPercentum,
    numTotal,
    Total }) {

    return (
        // CONTAINER
        <div className="w-full min-h-screen flex justify-center items-center">
            {/* CONTENT */}
            <div className="w-[700px] h-[400px] bg-[#f3f3fe] rounded-[20px] p-8 shadow-xl">
                <div className="w-full h-full bg-[#ffffff] rounded-[20px] flex-col shadow-lg flex pt-2">
                    <h1 className="text-[30px] font-bold text-center mb-2">Tip Calculator</h1>
                    <div className="w-full flex justify-start flex-col pl-4 pr-4">
                        <p className="mb-2">Ener the bill amount and tip percentage to calculate the total.</p>
                        <h3 className="text-[20px] font-bold mb-2">Bill amount</h3>
                        <input
                            value={billAmount} // per prendere il valore dell'input che sarà scritto dal cliente
                            onChange={(e) => setBillAmount(e.target.value)} // per far partire l'evento e aggiornare billAmount
                            className="w-full h-[30px] border-none bg-[#f2f2f2] text-[#000] mb-2" type="number" name="number" id="number" />
                        <h3 className="text-[20px] font-bold mb-2">Tip percentage</h3>
                        <input
                            value={tipPercentum}// per prendere il valore dell'input che sarà scritto dal cliente
                            onChange={(e) => setTipPercentum(e.target.value)} // per far partire l'evento e aggiornare la percentuale del tip
                            className="w-full h-[30px] border-none bg-[#f2f2f2] text-[#000] mb-4" type="number" name="number" id="number" />
                        <button 
                        onClick={Total} // per far partire evento che darà il result finale 
                        className="w-full h-[30px] bg-[#4cb051] rounded-[5px] mb-4 font-bold text-[#ffffff]">Calculate</button>
                        <div className="flex gap-x-20">
                            <span>Total: {numTotal.toFixed(2)}</span> 
                            <span>Tip: {numTotal -  Number(billAmount).toFixed(2)}</span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
};

export default FullContainer