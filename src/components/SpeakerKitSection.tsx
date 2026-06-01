"use client";

import styled from "styled-components";
import data from "@/lib/data";

const PageWrapper = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.xxl} ${({ theme }) => theme.spacing.lg}
    ${({ theme }) => theme.spacing.xxxl};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing.xl} ${({ theme }) => theme.spacing.md}
      ${({ theme }) => theme.spacing.xxl};
  }
`;

const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.typography.fontSize.xxxl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`;

const PageDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const Section = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.xxl};
`;

const SectionLabel = styled.h2`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const BioBlock = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
`;

const BioText = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.text};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
  white-space: pre-wrap;
`;

const CopyHint = styled.span`
  display: block;
  margin-top: ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textSecondary};
  font-style: italic;
`;

const HeadshotRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
  }
`;

const HeadshotPreview = styled.div`
  width: 160px;
  height: 160px;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const HeadshotInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md};
`;

const HeadshotDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`;

const DownloadLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.highlight};
  background: ${({ theme }) => theme.colors.highlightLight};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: ${({ theme }) => theme.transition};
  width: fit-content;

  &:hover {
    background: ${({ theme }) => theme.colors.highlight};
    color: ${({ theme }) => theme.colors.textInverse};
    opacity: 1;
  }
`;

const TopicsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const TopicBadge = styled.span`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.accent};
  background: ${({ theme }) => theme.colors.backgroundAlt};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.full};
`;

const ContactNote = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.base};
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};

  a {
    font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  }
`;

export default function SpeakerKitSection() {
  const { speakerKit, personal } = data;

  return (
    <PageWrapper>
      <PageTitle>Speaker Kit</PageTitle>
      <PageDescription>
        Everything you need to promote me at your event.
      </PageDescription>

      <Section>
        <SectionLabel>Short Bio</SectionLabel>
        <BioBlock>
          <BioText>{speakerKit.shortBio}</BioText>
          <CopyHint>Select and copy for your event page</CopyHint>
        </BioBlock>
      </Section>

      <Section>
        <SectionLabel>Full Bio</SectionLabel>
        <BioBlock>
          <BioText>{speakerKit.longBio}</BioText>
          <CopyHint>Select and copy for your event page</CopyHint>
        </BioBlock>
      </Section>

      <Section>
        <SectionLabel>Headshot</SectionLabel>
        <HeadshotRow>
          <HeadshotPreview>
            <img src={speakerKit.headshotPath} alt={personal.name} />
          </HeadshotPreview>
          <HeadshotInfo>
            <HeadshotDescription>
              High-resolution headshot for event marketing materials.
            </HeadshotDescription>
            <DownloadLink href={speakerKit.headshotPath} download>
              Download Headshot
            </DownloadLink>
          </HeadshotInfo>
        </HeadshotRow>
      </Section>

      <Section>
        <SectionLabel>Speaking Topics</SectionLabel>
        <TopicsList>
          {speakerKit.topics.map((topic) => (
            <TopicBadge key={topic}>{topic}</TopicBadge>
          ))}
        </TopicsList>
      </Section>

      <Section>
        <SectionLabel>Book Me</SectionLabel>
        <ContactNote>
          Interested in having me speak at your event? Reach out via{" "}
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          with details about your event, audience, and preferred topics.
        </ContactNote>
      </Section>
    </PageWrapper>
  );
}
