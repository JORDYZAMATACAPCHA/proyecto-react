import styled from '@emotion/styled';

export const Caja = styled.div`
  background: ${(props) => props.theme.colors.card};
  padding: ${(props) => props.theme.spacing.large};
  border-radius: ${(props) => props.theme.radius};
`;

export const Titulo = styled.h1`
  color: ${(props) => props.theme.colors.gold};
  margin: 0;
`;

export const Boton = styled.button`
  padding: ${(props) => props.theme.spacing.small};
  background: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
`;

export const Subtitulo = styled.h2`
  color: ${(props) => props.theme.colors.gold};
  border-bottom: 2px solid ${(props) => props.theme.colors.white};
  padding-bottom: ${(props) => props.theme.spacing.small};
`;

export const Resumen = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${(props) => props.theme.spacing.large};
`;

export const Tarjeta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${(props) => props.theme.spacing.small};
  min-height: 220px;
  background: ${(props) => props.theme.colors.background};
  color: ${(props) => props.theme.colors.white};
  border: 2px solid ${(props) => props.theme.colors.primary};
  padding: ${(props) => props.theme.spacing.large};
  border-radius: ${(props) => props.theme.radius};

  strong {
    font-size: 22px;
  }
`;

export const Numero = styled.p`
  color: ${(props) => props.theme.colors.primary};
  font-size: 72px;
  font-weight: bold;
  margin: 0;
`;