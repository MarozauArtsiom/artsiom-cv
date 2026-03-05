"use client";

import styled from "styled-components";
import data from "@/lib/data";
import TimelineEntry from "./TimelineEntry";

const Section = styled.section`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.lg}
    ${({ theme }) => theme.spacing.xxxl};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.md}
      ${({ theme }) => theme.spacing.xxl};
  }
`;

const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

export default function Timeline() {
  const sortedExperience = [...data.experience].sort((a, b) => {
    const dateA = a.endDate ?? "9999-12";
    const dateB = b.endDate ?? "9999-12";
    return dateB.localeCompare(dateA);
  });

  return (
    <Section>
      <SectionTitle>Experience</SectionTitle>
      {sortedExperience.map((exp, index) => (
        <TimelineEntry key={index} experience={exp} />
      ))}
    </Section>
  );
}
