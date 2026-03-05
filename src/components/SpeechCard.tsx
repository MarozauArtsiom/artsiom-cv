"use client";

import styled from "styled-components";
import { Speech } from "@/lib/types";
import DownloadButton from "./DownloadButton";

const Card = styled.article`
  padding: ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) => theme.colors.cardShadow};
  transition: ${({ theme }) => theme.transition};
  scroll-margin-top: 80px;

  &:hover {
    box-shadow: ${({ theme }) => theme.colors.cardShadowHover};
  }

  &:target {
    animation: highlightTarget 2s ease-out;
  }
`;

const EventMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const EventName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.highlight};
`;

const EventDate = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.typography.monoFamily};

  &::before {
    content: "·";
    margin-right: ${({ theme }) => theme.spacing.sm};
  }
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const RelatedLink = styled.a`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.highlight};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transition};

  &:hover {
    border-color: ${({ theme }) => theme.colors.highlight};
    opacity: 1;
  }
`;

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface SpeechCardProps {
  speech: Speech;
}

export default function SpeechCard({ speech }: SpeechCardProps) {
  return (
    <Card id={speech.id}>
      <EventMeta>
        <EventName>{speech.event}</EventName>
        <EventDate>{formatDate(speech.date)}</EventDate>
      </EventMeta>
      <Title>{speech.title}</Title>
      <Description>{speech.description}</Description>
      <Actions>
        {speech.slidesPath && (
          <DownloadButton href={speech.slidesPath} label="Download Slides" />
        )}
        {speech.relatedLinks?.map((link, index) => (
          <RelatedLink
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.label}
          </RelatedLink>
        ))}
      </Actions>
    </Card>
  );
}
