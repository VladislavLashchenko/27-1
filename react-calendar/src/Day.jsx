import React, { useContext } from "react";
import { CalendarContext } from "./context";
import { format, isSameDay } from "date-fns";
import classNames from "classnames";

export default function Day({ date }) {
  const { selectedDate, setSelectedDate } = useContext(CalendarContext);
  const isSelected = isSameDay(selectedDate, date);

  return (
    <div
      className={classNames("day", { selected: isSelected })}
      onClick={() => setSelectedDate(date)}
    >
      {format(date, "d")}
    </div>
  );
}
