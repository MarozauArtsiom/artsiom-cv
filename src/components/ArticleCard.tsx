"use client";

import styled from "styled-components";
import { Article } from "@/lib/types";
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
    border-color: ${({ theme }) => theme.colors.highlight};
  }

  &:target {
    animation: highlightTarget 2s ease-out;
  }
`;

const CardLink = styled.a`
  color: inherit;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
  }

  &:hover {
    opacity: 1;
  }
`;

const ArticleDate = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: ${({ theme }) => theme.typography.monoFamily};
  margin-bottom: ${({ theme }) => theme.spacing.xs};
  display: block;
`;

const Title = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const Summary = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

const ReadMore = styled.span`
  display: inline-block;
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.highlight};
`;

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card id={article.id}>
      <ShareLinkButton path="/articles" elementId={article.id} />
      <ArticleDate>{formatDate(article.date)}</ArticleDate>
      <Title>
        <CardLink href={article.url} target="_blank" rel="noopener noreferrer">
          {article.title}
        </CardLink>
      </Title>
      <Summary>{article.summary}</Summary>
      <ReadMore>Read article &rarr;</ReadMore>
    </Card>
  );
}
