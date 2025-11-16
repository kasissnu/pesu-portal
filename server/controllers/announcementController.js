import announcements from "../data/announcements.json" with { type: "json" };

export const getAnnouncements = (req, res) => {
  res.json(announcements);
};
