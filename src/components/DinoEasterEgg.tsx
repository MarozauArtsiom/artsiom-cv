"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import styled, { keyframes } from "styled-components";
import dynamic from "next/dynamic";

const DinoGame = dynamic(() => import("./DinoGame"), { ssr: false });

const DINO_PIXELS = [
  [0, 0, 0, 0, 0, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
  [0, 1, 0, 0, 1, 1, 1, 1, 0, 0],
  [0, 1, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 1, 0, 0, 0],
  [0, 0, 0, 1, 1, 0, 1, 1, 0, 0],
];

function TRexIcon({ size = 48 }: { size?: number }) {
  const cols = Math.max(...DINO_PIXELS.map((r) => r.length));
  const rows = DINO_PIXELS.length;
  return (
    <svg
      width={size}
      height={size * (rows / cols)}
      viewBox={`0 0 ${cols} ${rows}`}
      fill="currentColor"
      style={{ imageRendering: "pixelated" }}
    >
      {DINO_PIXELS.flatMap((row, y) =>
        row.map((p, x) =>
          p ? (
            <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
          ) : null,
        ),
      )}
    </svg>
  );
}

// --- Sliding Dino ---

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const slideDown = keyframes`
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(100%); opacity: 0; }
`;

const DinoCharacter = styled.button<{ $state: "entering" | "leaving" | "idle" }>`
  position: fixed;
  bottom: 0;
  left: 32px;
  z-index: 50;
  background: none;
  border: none;
  padding: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.textSecondary};
  cursor: pointer;
  transition: color 0.2s ease;

  animation: ${({ $state }) =>
      $state === "entering" ? slideUp : $state === "leaving" ? slideDown : "none"}
    0.4s ease-out forwards;

  pointer-events: ${({ $state }) => ($state === "idle" ? "none" : "auto")};

  &:hover {
    color: ${({ theme }) => theme.colors.highlight};
    transform: translateY(-4px);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    left: 16px;
  }
`;

// --- Game Modal ---

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.65);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.lg};
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalBox = styled.div`
  position: relative;
  background: #f7f7f7;
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  max-width: 650px;
  width: 100%;
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.3);

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const ModalTitle = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.lg};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: #535353;
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-family: ${({ theme }) => theme.typography.monoFamily};
`;

const CloseButton = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: transparent;
  color: #999;
  cursor: pointer;
  font-size: 20px;
  transition: all 0.15s ease;
  z-index: 1;

  &:hover {
    background: #e5e5e5;
    color: #535353;
  }
`;

const GameContainer = styled.div`
  border-radius: ${({ theme }) => theme.borderRadius.md};
  overflow: hidden;
  background: #fff;
  border: 1px solid #e5e5e5;
`;

const Hint = styled.p`
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: #999;
  text-align: center;
  font-family: ${({ theme }) => theme.typography.monoFamily};
`;

function GameModal({ onClose }: { onClose: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.code === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  return (
    <Overlay onClick={handleOverlayClick}>
      <ModalBox
        ref={containerRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="T-Rex Runner Game"
      >
        <CloseButton onClick={onClose} aria-label="Close game">
          &times;
        </CloseButton>
        <ModalTitle>T-Rex Runner</ModalTitle>
        <GameContainer>
          <DinoGame />
        </GameContainer>
        <Hint>Space / ↑ / Tap to jump &middot; Esc to close</Hint>
      </ModalBox>
    </Overlay>
  );
}

// --- Easter Egg Controller ---

const DEBOUNCE_MS = 300;
const AUTO_HIDE_MS = 3000;

interface DinoEasterEggProps {
  isPhotoHovered: boolean;
}

export default function DinoEasterEgg({ isPhotoHovered }: DinoEasterEggProps) {
  const [dinoState, setDinoState] = useState<"idle" | "entering" | "leaving">(
    "idle",
  );
  const [gameOpen, setGameOpen] = useState(false);

  const debounceRef = useRef(0);
  const autoHideRef = useRef(0);

  useEffect(() => {
    if (gameOpen) return;

    if (isPhotoHovered) {
      if (dinoState === "leaving") {
        window.clearTimeout(debounceRef.current);
        window.clearTimeout(autoHideRef.current);
        setDinoState("entering");
        autoHideRef.current = window.setTimeout(() => {
          setDinoState("leaving");
        }, AUTO_HIDE_MS);
        return;
      }

      if (dinoState === "entering") {
        window.clearTimeout(autoHideRef.current);
        autoHideRef.current = window.setTimeout(() => {
          setDinoState("leaving");
        }, AUTO_HIDE_MS);
        return;
      }

      if (dinoState === "idle") {
        window.clearTimeout(debounceRef.current);
        debounceRef.current = window.setTimeout(() => {
          setDinoState("entering");
          autoHideRef.current = window.setTimeout(() => {
            setDinoState("leaving");
          }, AUTO_HIDE_MS);
        }, DEBOUNCE_MS);
      }
    } else {
      window.clearTimeout(debounceRef.current);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPhotoHovered, gameOpen]);

  useEffect(() => {
    return () => {
      window.clearTimeout(debounceRef.current);
      window.clearTimeout(autoHideRef.current);
    };
  }, []);

  const handleAnimationEnd = useCallback(() => {
    setDinoState((prev) => {
      if (prev === "leaving") return "idle";
      return prev;
    });
  }, []);

  const handleDinoClick = useCallback(() => {
    window.clearTimeout(autoHideRef.current);
    window.clearTimeout(debounceRef.current);
    setDinoState("idle");
    setGameOpen(true);
  }, []);

  const handleCloseGame = useCallback(() => {
    setGameOpen(false);
  }, []);

  return (
    <>
      {dinoState !== "idle" && (
        <DinoCharacter
          $state={dinoState}
          onClick={handleDinoClick}
          onAnimationEnd={handleAnimationEnd}
          aria-label="Play T-Rex Runner"
        >
          <TRexIcon size={48} />
        </DinoCharacter>
      )}
      {gameOpen && <GameModal onClose={handleCloseGame} />}
    </>
  );
}
