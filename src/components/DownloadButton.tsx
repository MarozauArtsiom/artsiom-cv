"use client";

import styled from "styled-components";

const StyledButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.highlight};
  background: ${({ theme }) => theme.colors.highlightLight};
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transition};
  cursor: pointer;

  &:hover {
    background: ${({ theme }) => theme.colors.highlight};
    color: ${({ theme }) => theme.colors.textInverse};
    opacity: 1;
  }
`;

interface DownloadButtonProps {
  href: string;
  label: string;
}

export default function DownloadButton({ href, label }: DownloadButtonProps) {
  return (
    <StyledButton href={href} download>
      {label}
    </StyledButton>
  );
}
