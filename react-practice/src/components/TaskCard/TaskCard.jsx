import React from "react";
import "./TaskCard.css";

const TaskCard = ({
  title,
  description,
  assignee,
  attachmentCount,
  date,
}) => {
  return (
    <article className="task-card">
      <div className="task-card__top">
        <h4 className="task-card__title">{title}</h4>
        <button className="task-card__edit-button">✎</button>
      </div>

      <div className="task-card__body">
        <p className="task-card__description">{description}</p>

        <span className="task-card__tag">{assignee}</span>
      </div>

      <div className="task-card__footer">
        <div className="task-card__meta task-card__meta--attachments">
          <span className="task-card__icon">📎</span>
          <span className="task-card__meta-text">{attachmentCount}</span>
        </div>

        <div className="task-card__meta task-card__meta--flag">
          <span className="task-card__icon">🚩</span>
        </div>

        <div className="task-card__meta task-card__meta--date">
          <span className="task-card__icon">🕒</span>
          <span className="task-card__meta-text">{date}</span>
        </div>
      </div>
    </article>
  );
};

export default TaskCard;