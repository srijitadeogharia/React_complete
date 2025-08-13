import React from "react" 
function Calculator({ handleClick , name , value , className , calculator}){
    return(
        <>
    <button className={className} onClick={handleClick} name={name} value={value}>{calculator}</button>
    </>
    )
    
} 
export default Calculator;