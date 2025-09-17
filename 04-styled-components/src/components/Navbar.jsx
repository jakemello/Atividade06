import styled from 'styled-components'
import { MdShoppingCart } from 'react-icons/md'
import { FiSun, FiMoon } from 'react-icons/fi'

const NavContainer = styled.nav`
  position: sticky;
  top: 1rem;
  margin: 1rem;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${props => props.theme.navbarBg};
  backdrop-filter: blur(10px);
  border-radius: ${props => props.theme.borderRadius};
  box-shadow: ${props => props.theme.shadow};
  z-index: 10;
`

const Logo = styled.h1`
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0;
`

const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const ThemeButton = styled.button`
  background: none;
  border: none;
  color: ${props => props.theme.text};
  cursor: pointer;
  font-size: 1.5rem;
`

export default function Navbar({ toggleTheme, isDarkMode }) {
  return (
    <NavContainer>
      <Logo>Mercado Livre</Logo>
      <NavActions>
        <span>
          <MdShoppingCart size={24} style={{ marginRight: '8px' }} />
        </span>
        <ThemeButton onClick={toggleTheme}>
          {isDarkMode ? (
            <FiSun size={24} color="#f7c948" />
          ) : (
            <FiMoon size={24} color="#0000FF" />
          )}
        </ThemeButton>
      </NavActions>
    </NavContainer>
  )
}