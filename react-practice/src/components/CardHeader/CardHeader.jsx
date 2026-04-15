import React from "react";
import "./CardHeader.css";

const CardHeader = ({ title, count }) => {
  return (
    <div className="card-header">
      <div className="card-header__left">
        <h3 className="card-header__title">{title}</h3>
        <span className="card-header__count">{count}</span>
      </div>

      <div className="card-header__right">
        <button className="card-header__icon-button">+</button>
        <button className="card-header__icon-button">...</button>
      </div>
    </div>
  );
};

export default CardHeader;