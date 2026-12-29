import styled from "styled-components";
import logo_no_text from "../../../public/logo_no_text.png";
import { Link } from "react-router-dom";

const StyledLogo = styled.div`
  display: flex;
  justify-content: center;
  z-index: 100;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const StyledH2 = styled.h2`
  margin-bottom: 0;
  padding: 0;
  color: #fff;
  font-weight: 700;
`;

const StyledP = styled.p`
  color: #fff;
  margin-top: -5px;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledImg = styled.img`
  width: ${({ $size }) => $size || 300}px;
`;

function Logo({size, text, withLink}) {
    return (
        <StyledLogo>
            <LogoContainer>
                {withLink ? <Link to="/"><StyledImg $size={size} src={logo_no_text} /></Link> : <StyledImg $size={size} src={logo_no_text} />}
                {text && <TextContainer>
                  <StyledH2>TOD</StyledH2>
                  <StyledP>Productivity App</StyledP>
                </TextContainer>}
            </LogoContainer> 
        </StyledLogo>
    )
}

export default Logo
