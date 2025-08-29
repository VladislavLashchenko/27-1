import React, { useContext } from "react";
import { CalendarContext } from "./context";
import { format } from "date-fns";
import { uk } from "date-fns/locale";

export default function CurrentDay() {
  const { selectedDate } = useContext(CalendarContext);
  return (
    <div className="current-day">
      <h2>Обраний день</h2>
      <div className="weekday">{format(selectedDate, "EEEE", { locale: uk })}</div>
      <div>{format(selectedDate, "d MMMM yyyy", { locale: uk })}</div>
    </div>
  );
}
