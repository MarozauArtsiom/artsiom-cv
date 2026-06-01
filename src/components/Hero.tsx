"use client";

import { useState, useCallback } from "react";
import styled from "styled-components";
import data from "@/lib/data";
import DinoEasterEgg from "./DinoEasterEgg";

const HeroSection = styled.section`
  padding: ${({ theme }) => theme.spacing.xxxl} ${({ theme }) => theme.spacing.lg};
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xxl};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    flex-direction: column-reverse;
    text-align: center;
    gap: ${({ theme }) => theme.spacing.xl};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md};
  }
`;

const TextBlock = styled.div`
  flex: 1;
`;

const Headshot = styled.img`
  width: 180px;
  height: 180px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  object-fit: cover;
  object-position: center top;
  flex-shrink: 0;
  box-shadow: 0 4px 24px rgba(59, 130, 246, 0.15);
  border: 3px solid ${({ theme }) => theme.colors.highlightLight};
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.03);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    width: 150px;
    height: 150px;
  }
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize.display};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary};
  line-height: ${({ theme }) => theme.typography.lineHeight.tight};
  margin-bottom: ${({ theme }) => theme.spacing.sm};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    font-size: ${({ theme }) => theme.typography.fontSize.xxxl};
  }
`;

const Role = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.highlight};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Summary = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
  max-width: 680px;
`;

export default function Hero() {
  const { personal, speakerKit } = data;
  const [photoHovered, setPhotoHovered] = useState(false);

  const handleEnter = useCallback(() => setPhotoHovered(true), []);
  const handleLeave = useCallback(() => setPhotoHovered(false), []);

  return (
    <>
      <HeroSection>
        <TextBlock>
          <Title>{personal.name}</Title>
          <Role>{personal.title}</Role>
          <Summary>{personal.summary}</Summary>
        </TextBlock>
        <Headshot
          src={speakerKit.headshotPath}
          alt={personal.name}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        />
      </HeroSection>
      <DinoEasterEgg isPhotoHovered={photoHovered} />
    </>
  );
}
