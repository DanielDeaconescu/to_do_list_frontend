import styled from "styled-components"

const StyledFormRow = styled.div`
    margin-bottom: 1rem;
`;

const Label = styled.label`
    font-weight: 500;
`;

const Error = styled.span`
    /* font-size: 1.4rem; */
    color: rgb(255, 83, 83);
`;

function FormRow({label, error, children}) {
    return (
        <StyledFormRow>
            {label && <Label>{label}</Label>}
            {children}
            {error && <Error>{error}</Error>}
        </StyledFormRow>
    )
}

export default FormRow
