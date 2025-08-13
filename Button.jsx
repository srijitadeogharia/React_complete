import React from "react";
import Calculator from "./Calculator";
function Button({ handleClick, operatorClick, handleEqual }) {
  return (
    <div className="btn-wrapper">
      <div className="btn-container">
        <Button handleClick={handleClick} name={1} value={1} />
        <Button handleClick={handleClick} name={2} value={2} />
        <Button handleClick={handleClick} name={3} value={3} />
        <Button
          handleClick={() => operatorClick("+")}
          className="colored-btn"
          name={"+"}
          value={"+"}
        />
      </div>
    </div>
  )
}