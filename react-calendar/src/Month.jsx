import React from "react";
import Day from "./Day";

export default function Month({ days }) {
  return (
    <div className="month">
      {days.map(d => (
        <Day key={d.toISOString()} date={d} />
      ))}
    </div>
  );
}
