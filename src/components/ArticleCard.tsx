"use client";

import styled from "styled-components";
import { Article } from "@/lib/types";

const Card = styled.a`
  display: block;
  padding: ${({ theme }) => theme.spacing.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.background};
  box-shadow: ${({ theme }) => theme.colors.cardShadow};
  transition: ${({ theme }) => theme.transition};
  color: inherit;

  &:hover {
    box-shadow: ${({ theme }) => theme.colors.cardShadowHover};
    border-color: ${({ theme }) => theme.colors.highlight};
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
    <Card href={article.url} target="_blank" rel="noopener noreferrer">
      <ArticleDate>{formatDate(article.date)}</ArticleDate>
      <Title>{article.title}</Title>
      <Summary>{article.summary}</Summary>
      <ReadMore>Read article &rarr;</ReadMore>
    </Card>
  );
}
