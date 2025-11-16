import attendance from "../data/attendance.json" with { type: "json" };

export const getAttendance = (req, res) => {
  res.json(attendance);
};
