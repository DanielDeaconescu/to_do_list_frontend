import { faCheckCircle, faEquals } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components"

const StyledLegend = styled.div`
    margin-left: auto;
    background-color: rgb(10, 38, 71);
    color: #fff;
    display: flex;
    align-items: center;
    padding: 0.5rem;
    border-radius: 0.5rem;
`;

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    color: #76C457;
`;

const StyledText = styled.span`
    font-size: 1rem;
`;

function Legend() {
    return (
        <StyledLegend>
            <StyledFontAwesomeIcon icon={faCheckCircle} />
            <FontAwesomeIcon icon={faEquals} />
            <StyledText>day with completed tasks</StyledText>
        </StyledLegend>
    )
}

export default Legend
