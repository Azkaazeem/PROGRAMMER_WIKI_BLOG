import topics from "../models/topics.js";

export const getAllTopics = (req, res) => {
  res.json(topics);
};

export const getTopicById = (req, res) => {
  const topicId = Number(req.params.id);
  const topic = topics.find((item) => item.id === topicId);

  if (!topic) {
    return res.status(404).json({ message: "Topic not found" });
  }

  return res.json(topic);
};
