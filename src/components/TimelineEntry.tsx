"use client";

import styled from "styled-components";
import { Experience } from "@/lib/types";

const Entry = styled.article`
  position: relative;
  padding-left: ${({ theme }) => theme.spacing.xl};
  padding-bottom: ${({ theme }) => theme.spacing.xl};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 6px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.highlight};
    border: 2px solid ${({ theme }) => theme.colors.background};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.highlight};
  }

  &::after {
    content: "";
    position: absolute;
    left: 5px;
    top: 22px;
    bottom: 0;
    width: 2px;
    background: ${({ theme }) => theme.colors.border};
  }

  &:last-child::after {
    display: none;
  }

  &:last-child {
    padding-bottom: 0;
  }
`;

const EntryHeader = styled.div`
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const Role = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`;

const Company = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.highlight};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`;

const DateRange = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.typography.monoFamily};
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

const AchievementsList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const Achievement = styled.li`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text};
  line-height: ${({ theme }) => theme.typography.lineHeight.normal};
  padding-left: ${({ theme }) => theme.spacing.md};
  position: relative;

  &::before {
    content: "—";
    position: absolute;
    left: 0;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

function formatDate(dateStr: string): string {
  const [year, month] = dateStr.split("-");
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${monthNames[parseInt(month, 10) - 1]} ${year}`;
}

interface TimelineEntryProps {
  experience: Experience;
}

export default function TimelineEntry({ experience }: TimelineEntryProps) {
  const endLabel = experience.endDate
    ? formatDate(experience.endDate)
    : "Present";

  return (
    <Entry>
      <EntryHeader>
        <Role>{experience.role}</Role>
        <Company>@ {experience.company}</Company>
      </EntryHeader>
      <DateRange>
        {formatDate(experience.startDate)} — {endLabel}
      </DateRange>
      <Description>{experience.description}</Description>
      {experience.achievements.length > 0 && (
        <AchievementsList>
          {experience.achievements.map((achievement, index) => (
            <Achievement key={index}>{achievement}</Achievement>
          ))}
        </AchievementsList>
      )}
    </Entry>
  );
}
