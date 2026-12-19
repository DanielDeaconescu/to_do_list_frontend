import styled from "styled-components";
import logo_text from "../../../public/logo_text.png";
import logo_no_text from "../../../public/logo_no_text.png";
import { Link } from "react-router-dom";

const StyledLogo = styled.div`
  display: flex;
  justify-content: center;
  z-index: 100;
`;

const StyledImg = styled.img`
  width: ${({ $size }) => $size || 300}px;
`;

function Logo({size, text}) {
    return (
        <StyledLogo>
            {text ? <StyledImg $size={size} src={logo_text} /> : <Link to="/"><StyledImg $size={size} src={logo_no_text} /></Link>}
        </StyledLogo>
    )
}

export default Logo
