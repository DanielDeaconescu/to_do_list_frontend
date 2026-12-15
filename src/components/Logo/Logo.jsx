import styled from "styled-components";

const StyledLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 100;
`;

const StyledH2 = styled.h2`
  color: #fff;
  margin-bottom: 0;
`;

const StyledP = styled.p`
  color: #fff;
`;

function Logo() {
    return (
        <StyledLogo>
            <StyledH2>TOD</StyledH2>
            <StyledP>To Do List App With Progress Feature</StyledP>
        </StyledLogo>
    )
}

export default Logo
