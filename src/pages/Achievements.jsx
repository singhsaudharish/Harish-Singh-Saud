
import { useEffect, useState } from "react";

import {
  Trophy,
  Medal,
  Star,
  Award,
  CalendarDays,
  ExternalLink
} from "lucide-react";

const achievements = [
  {
    title: "Academic Achievements",
    description: "Add your academic awards, results and accomplishments.",
    date: "September 2025",
    image: "/images/achievement-1.jpg",
    icon: Trophy
  },
  {
    title: "Competition Achievements",
    description: "Add your hackathons, coding competitions and project competitions.",
    date: "Add achievement date",
    image: "/images/achievement-2.jpg",
    icon: Medal
  },
  {
    title: "Project Milestones",
    description: "Showcase important milestones from your development projects.",
    date: "Add achievement date",
    image: "/images/achievement-3.jpg",
    icon: Star
  },
  {
    title: "Other Achievements",
    description: "Add awards, recognitions and extracurricular accomplishments.",
    date: "Add achievement date",
    image: "/images/achievement-4.jpg",
    icon: Award
  }
];

export default function Achievements() {
  const [leetcode, setLeetcode] = useState(null);
  const [leetcodeLoading, setLeetcodeLoading] = useState(true);
  const [leetcodeError, setLeetcodeError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchLeetCode() {
      try {
        setLeetcodeLoading(true);
        setLeetcodeError("");

        const response = await fetch(
          "/api/leetcode/saud-harish"
        );

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();

        if (result.status !== "success") {
          throw new Error(
            result.message || "Unable to retrieve LeetCode statistics."
          );
        }

        const updatedStats = {
          totalSolved: result.totalSolved ?? 0,
          easySolved: result.easySolved ?? 0,
          mediumSolved: result.mediumSolved ?? 0,
          hardSolved: result.hardSolved ?? 0,
          ranking: result.ranking ?? null,
          acceptanceRate: result.acceptanceRate ?? 0,
          currentRating: result.data?.currentRating ?? null,
          activeDays: result.data?.totalActiveDays ?? 0
        };

        if (!cancelled) {
          setLeetcode(updatedStats);
          console.log("LeetCode Stats:", updatedStats);
        }
      } catch (error) {
        console.error("LeetCode Fetch Error:", error);

        if (!cancelled) {
          setLeetcode(null);
          setLeetcodeError(error.message);
        }
      } finally {
        if (!cancelled) {
          setLeetcodeLoading(false);
        }
      }
    }

    fetchLeetCode();

    return () => {
      cancelled = true;
    };
  }, []);

  const difficulty = [
    {
      name: "Easy",
      value: leetcode?.easySolved,
      className: "easy"
    },
    {
      name: "Medium",
      value: leetcode?.mediumSolved,
      className: "medium"
    },
    {
      name: "Hard",
      value: leetcode?.hardSolved,
      className: "hard"
    }
  ];

  return (
    <section className="inner-page achievements-page">

      {/* Page Heading */}
      <div className="page-heading">
        <span className="section-label">
          MY JOURNEY / MILESTONES
        </span>

        <h1>
          My <em>Achievements</em>
        </h1>

        <p>
          A collection of my accomplishments,
          milestones and recognitions.
        </p>
      </div>

      {/* Featured LeetCode Achievement */}
      <section className="leetcode-featured">

        <div className="leetcode-featured-top">
          <span className="leetcode-featured-label">
            FEATURED ACHIEVEMENT
          </span>

          <span className="leetcode-featured-number">
            CODING
          </span>
        </div>

        <div className="leetcode-featured-profile">

          <div className="leetcode-brand-icon">
            <img
              src="https://cdn.simpleicons.org/leetcode/FFA116"
              alt="LeetCode logo"
            />
          </div>

          <div className="leetcode-profile-details">
            <h2>LeetCode Journey</h2>

            <p>@saud-harish</p>

            <div className="leetcode-global-rank">

              <span>Global Rank:</span>

              <strong>
                {leetcodeLoading
                  ? "..."
                  : leetcode?.ranking
                    ? `#${Number(leetcode.ranking).toLocaleString("en-IN")}`
                    : "--"}
              </strong>
            </div>
          </div>

          <span className="leetcode-live-label">
            <span></span>
            Coding Profile
          </span>

        </div>

        {/* Total Solved */}
        <div className="leetcode-main-stat">
          <div>
            <span>Total Problems Solved</span>

            <h3>
              {leetcodeLoading
                ? "..."
                : leetcode?.totalSolved ?? "--"}
            </h3>
          </div>

          <div className="leetcode-solved-icon">
          </div>
        </div>

        {/* Difficulty Breakdown */}
        <div className="leetcode-featured-stats">

          {difficulty.map((item) => (
            <div
              className={`leetcode-difficulty-box ${item.className}`}
              key={item.name}
            >
              <span>{item.name}</span>

              <strong>
                {leetcodeLoading
                  ? "..."
                  : item.value ?? "--"}
              </strong>
            </div>
          ))}

        </div>

        {/* Footer Statistics */}
        <div className="leetcode-featured-footer">

          <div className="leetcode-rating">
            <div>
              <span>Acceptance Rate</span>

              <strong>
                {leetcodeLoading
                  ? "..."
                  : leetcode
                    ? `${leetcode.acceptanceRate}%`
                    : "--"}
              </strong>
            </div>

            <div>
              <span>Active Days</span>

              <strong>
                {leetcodeLoading
                  ? "..."
                  : leetcode?.activeDays ?? "--"}
              </strong>
            </div>

            <div>
              <span>Contest Rating</span>

              <strong>
                {leetcodeLoading
                  ? "..."
                  : leetcode?.currentRating ?? "--"}
              </strong>
            </div>
          </div>

          <a
            href="https://leetcode.com/u/saud-harish/"
            target="_blank"
            rel="noopener noreferrer"
            className="leetcode-profile-button"
          >
            View LeetCode Profile
            <ExternalLink size={17} />
          </a>

        </div>

        {/* API Error Message */}
        {!leetcodeLoading && !leetcode && (
          <p className="leetcode-api-note">
            Live statistics are temporarily unavailable.
            {leetcodeError && ` ${leetcodeError}`}
            {" "}Visit my LeetCode profile to see my progress.
          </p>
        )}

      </section>

      {/* Other Achievements */}
      <div className="other-achievements-heading">
        <div>
          <span className="section-label">
            MORE MILESTONES
          </span>

          <h2>Other Achievements</h2>
        </div>
      </div>

      <div className="achievement-grid">

        {achievements.map((item, index) => {
          const Icon = item.icon;

          return (
            <article
              className="achievement-card"
              key={item.title}
            >
              <div className="achievement-image">

                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="achievement-image-icon">
                  <Icon size={32} />
                </div>

                <span className="project-number">
                  0{index + 1}
                </span>

              </div>

              <div className="achievement-info">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="achievement-date">
                  <CalendarDays size={16} />
                  <span>{item.date}</span>
                </div>
              </div>

            </article>
          );
        })}

      </div>

    </section>
  );
}
