import React from "react";
import "./CardContainer.css";
import CardHeader from "../CardHeader/CardHeader";
import TaskCard from "../TaskCard/TaskCard";

const CardContainer = ({ title, count, children }) => {
  return (
    <section className="card-container">
      <CardHeader title={title} count={count} />

      <div className="card-container__body">
        <TaskCard
          title="Design new UI for the dashboard"
          description="Create a modern and user-friendly interface for the dashboard."
          assignee="Alice"
          attachmentCount={2}
          date="2024-06-15"
        />
      </div>
    </section>
  );
};

export default CardContainer;