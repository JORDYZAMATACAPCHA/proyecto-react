import styled from '@emotion/styled';
import { NavLink } from 'react-router-dom';

export const Lateral = styled.nav`
  border-right: 1px solid ${(props) => props.theme.colors.secundary};
  background: ${(props) => props.theme.colors.card};
  width: 200px;
  height: 100vh;
  flex-shrink: 0;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  align-self: flex-start;
  padding: ${(props) => props.theme.spacing.medium};
  display: flex;
  flex-direction: column;
  gap: ${(props) => props.theme.spacing.small};
`;

export const Enlace = styled(NavLink)`
  color: ${(props) => props.theme.colors.text};
  text-decoration: none;
  padding: ${(props) => props.theme.spacing.small};

  &.active {
    background: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.white};
  }
`;
