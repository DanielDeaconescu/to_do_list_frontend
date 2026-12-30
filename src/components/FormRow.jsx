import styled from "styled-components"

const StyledFormRow = styled.div`
    margin-bottom: ${(props) => props.$direction === 'inline' ? '0' : '1rem'};
    display: ${(props) => props.$direction === 'inline' ? 'flex' : ''};
    align-items: center;
    gap: 0.5rem;
    flex: ${(props) => props.$direction === 'inline' ? '1' : 'unset'};
    color: ${(props) => props.$color === 'white' ? '#fff' : '#000'};
`;

const Label = styled.label`
    font-weight: 500;
`;

const Error = styled.span`
    /* font-size: 1.4rem; */
    color: rgb(255, 83, 83);
`;

function FormRow({label, error, children, direction, color}) {
    return (
        <StyledFormRow $direction={direction} $color={color}>
            <div>
                {label && <Label>{label}</Label>}
            </div>
            {children}
            {error && <Error>{error}</Error>}
        </StyledFormRow>
    )
}

export default FormRow
