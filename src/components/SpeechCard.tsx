"use client";

import styled from "styled-components";
import { Speech, RelatedLinkType } from "@/lib/types";
import DownloadButton from "./DownloadButton";
import ShareLinkButton from "./ShareLinkButton";

const Card = styled.article`
  position: relative;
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

  a {
    color: inherit;
    transition: ${({ theme }) => theme.transition};

    &:hover {
      opacity: 0.7;
    }
  }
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

const LabelBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textSecondary};
  background: ${({ theme }) => theme.colors.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  padding: 2px ${({ theme }) => theme.spacing.sm};

  svg {
    flex-shrink: 0;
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

const MaterialLink = styled.a<{ $variant?: RelatedLinkType }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.highlight};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transition};
  font-size: ${({ $variant, theme }) =>
    $variant === "presentation"
      ? theme.typography.fontSize.base
      : theme.typography.fontSize.sm};
  padding: ${({ $variant, theme }) =>
    $variant === "presentation"
      ? `${theme.spacing.sm} ${theme.spacing.lg}`
      : `${theme.spacing.xs} ${theme.spacing.md}`};

  svg {
    flex-shrink: 0;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.highlight};
    opacity: 1;
  }
`;

function LockIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function PresentationIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h20" />
      <path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" />
      <path d="m7 21 5-5 5 5" />
    </svg>
  );
}

function ArticleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      <path d="M8 7h6" />
      <path d="M8 11h8" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function getMaterialIcon(type?: RelatedLinkType) {
  switch (type) {
    case "presentation":
      return <PresentationIcon />;
    case "article":
      return <ArticleIcon />;
    default:
      return <LinkIcon />;
  }
}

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
      <ShareLinkButton path="/speeches" elementId={speech.id} />
      <EventMeta>
        <EventName>
          {speech.eventLink ? (
            <a href={speech.eventLink} target="_blank" rel="noopener noreferrer">
              {speech.event}
            </a>
          ) : (
            speech.event
          )}
        </EventName>
        <EventDate>{formatDate(speech.date)}</EventDate>
        {speech.labels?.map((label) => (
          <LabelBadge key={label}>
            <LockIcon />
            {label}
          </LabelBadge>
        ))}
      </EventMeta>
      <Title>{speech.title}</Title>
      <Description>{speech.description}</Description>
      <Actions>
        {speech.slidesPath && (
          <DownloadButton href={speech.slidesPath} label="Download Slides" />
        )}
        {speech.relatedLinks?.map((link, index) => (
          <MaterialLink
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            $variant={link.type}
          >
            {getMaterialIcon(link.type)}
            {link.label}
          </MaterialLink>
        ))}
      </Actions>
    </Card>
  );
}
