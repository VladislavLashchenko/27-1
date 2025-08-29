import React, { useState, useMemo } from "react";
import { CalendarContext } from "./context";
import CurrentDay from "./CurrentDay";
import Month from "./Month";
import { startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";

export default function App() {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);

  // Generate days of current month
  const start = startOfMonth(today);
  const end = endOfMonth(today);
  const days = eachDayOfInterval({ start, end });

  const ctx = useMemo(() => ({ selectedDate, setSelectedDate }), [selectedDate]);

  return (
    <CalendarContext.Provider value={ctx}>
      <div>
        <h1>ReactCalendar</h1>
        <div className="container">
          <CurrentDay />
          <Month days={days} />
        </div>
      </div>
    </CalendarContext.Provider>
  );
}
