import styled from '@emotion/styled';

export const Titulo = styled.h1`
  color: ${(props) => props.theme.colors.gold};
`;

export const Tabla = styled.table`
  width: 100%;
  background: ${(props) => props.theme.colors.card};
  text-align: left;
`;

export const BotonEliminar = styled.button`
  padding: ${(props) => props.theme.spacing.small};
  background: ${(props) => props.theme.colors.primary};
  color: ${(props) => props.theme.colors.white};
  border: none;
`;

export const MensajeError = styled.p`
  color: ${(props) => props.theme.colors.error};
`;

export const Buscador = styled.input`
  padding: ${(props) => props.theme.spacing.small};
  margin-right: ${(props) => props.theme.spacing.medium};
`;