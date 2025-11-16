import timetable from "../data/timetable.json" with { type: "json" };

export const getTimetable = (req, res) => {
  res.json(timetable);
};
