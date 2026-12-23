"use client";

import { useEffect, useState } from "react";
import { skills } from "@/components/config/skills";
import SkillCard from "./SkillCard";

const SkillsSection = () => {
  const [columns, setColumns] = useState(2);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      setColumns(
        width >= 1280
          ? 6
          : width >= 1024
            ? 5
            : width >= 768
              ? 4
              : width >= 640
                ? 3
                : 2,
      );
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  return (
    <section
      id="skills"
      className="w-full lg:max-w-6xl mx-auto py-16 px-6 lg:px-0"
    >
      <h2 className="text-4xl font-bold text-center mb-12">My Skills</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 justify-items-center">
        {skills.map((skill, index) => (
          <SkillCard
            key={skill.name}
            skill={skill}
            delay={(index % columns) * 0.08}
          />
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
