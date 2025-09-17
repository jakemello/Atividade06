import styled from "styled-components";

const StyledButton = styled.button`
  padding: 12px 20px;
  border-radius: ${({ theme }) => theme.radius};
  font-weight: 600;
  transition: transform 200ms, background-color 200ms, color 200ms;
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${({ variant, theme }) => {
    switch (variant) {
        case "outline":
            return `
          background: transparent;
          color: ${theme.primary};
          border: 2px solid ${theme.primary};
          &:hover { transform: translateY(-2px); background: ${theme.primary}; color: ${theme.textButton}; }
        `;
        case "ghost":
            return `
          background: transparent;
          color: ${theme.primary};
          &:hover { transform: translateY(-2px); background: rgba(30,144,255,0.1); }
        `;
        case "solid":
        default:
            return `
          background: ${theme.primary};
          color: ${theme.textButton};
          border: none;
          &:hover { transform: translateY(-2px); background: ${theme.primaryHover}; }
        `;
    }
}}
`

export default function Button({ variant = "solid", disabled, onClick, children, "aria-label": aria }) {
    return (
        <StyledButton variant={variant} disabled={disabled} onClick={onClick} aria-label={aria}>
            {children}
        </StyledButton>
    )
}
