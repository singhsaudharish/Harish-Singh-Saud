
export default async function handler(req, res) {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({
      error: "LeetCode username is required"
    });
  }

  try {
    const response = await fetch(
      `https://leetcode-stats.tashif.codes/${encodeURIComponent(username)}`
    );

    if (!response.ok) {
      return res.status(response.status).json({
        error: "Failed to fetch LeetCode statistics"
      });
    }

    const data = await response.json();

    return res.status(200).json(data);

  } catch (error) {
    console.error("LeetCode API Error:", error);

    return res.status(500).json({
      error: "Unable to fetch LeetCode statistics"
    });
  }
}
