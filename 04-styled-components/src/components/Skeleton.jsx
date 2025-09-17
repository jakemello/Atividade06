import styled, { keyframes } from "styled-components"

const pulse = keyframes`
  0%,100% { opacity: 1; }
  50% { opacity: 0.4; }
`

const SkeletonWrapper = styled.div`
  display: flex; flex-direction: column; gap: 8px;
  min-height: 320px;
  padding: 16px;
  background: ${({ theme }) => theme.cardBg};
  border: 1px solid ${({ theme }) => theme.cardBorder};
  border-radius: ${({ theme }) => theme.radius};
`

const Media = styled.div`
  width: 100%; aspect-ratio: 1;
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.cardBorder};
  animation: ${pulse} 1.5s infinite;
`

const Line = styled.div`
  height: 12px;
  border-radius: 6px;
  background: ${({ theme }) => theme.cardBorder};
  animation: ${pulse} 1.5s infinite;
  &.short { width: 40%; }
  &.long { width: 80%; }
  &.small { width: 30%; }
`

export default function Skeleton() {
    return (
        <SkeletonWrapper>
            <Media role="status" aria-busy="true" />
            <Line className="short" />
            <Line className="long" />
            <Line className="small" />
        </SkeletonWrapper>
    )
}
