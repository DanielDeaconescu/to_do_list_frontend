import { faCopyright } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
import Logo from "../Logo/Logo";

const StyledFooter = styled.footer`
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: rgb(34, 79, 131);
  color: #fff;
  padding: 0.75rem;
  font-size: 0.9rem;
  z-index: 10;
`;

function Footer() {
  const newDate = new Date();
  const currentYear = newDate.getFullYear();


  return (
    <StyledFooter>
      <div className="d-flex gap-1">
        <div>
          <Logo size={25} withLink={true} />
        </div>
        Created by 
        Daniel Deaconescu at <strong>Webvertize</strong>
      </div>
      <div>
        <FontAwesomeIcon icon={faCopyright} />
        All rights reserved.</div>
      <div>{currentYear}</div>
    </StyledFooter>
  );
}

export default Footer;
