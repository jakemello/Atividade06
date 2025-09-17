import styled from 'styled-components'

const CardContainer = styled.div`
  background: ${props => props.theme.cardBg};
  color: ${props => props.theme.text};
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  overflow: hidden;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
`;

const CardContent = styled.div`
  padding: 1.5rem;
`;

const Title = styled.h3`
  font-size: 1.25rem;
  font-weight: bold;
  margin: 0 0 0.5rem 0;
`;

const Description = styled.p`
  font-size: 1rem;
  color: ${props => props.theme.text}99; /* Cor do texto com 99 de opacidade */
`;

const Price = styled.p`
  font-size: 1.75rem;
  font-weight: bold;
  color: ${props => props.theme.colors.primary};
  margin-top: 1rem;
`;

const StyledButton = styled.button`
  width: 100%;
  margin-top: 1.5rem;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  font-family: ${props => props.theme.fontFamily};
  font-weight: 600;
  padding: 12px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.9;
  }
`

export default function ProductCard({ product }) {
  return (
    <CardContainer>
      <CardImage src={product.image} alt={product.name} />
      <CardContent>
        <Title>{product.name}</Title>
        <Description>{product.description}</Description>
        <Price>R$ {product.price.toFixed(2)}</Price>
        <StyledButton>Adicionar ao Carrinho</StyledButton>
      </CardContent>
    </CardContainer>
  )
}