import results from "../data/results.json" with { type: "json" };

export const getResults = (req, res) => {
  res.json(results);
};
