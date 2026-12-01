import styled from "styled-components";

const StyledFooter = styled.footer`
  display: flex;
  justify-content: space-around;
  align-items: center;
  background-color: rgb(34, 79, 131);
  color: #fff;
  padding: 0.75rem;
  font-size: 0.9rem;
`;

function Footer() {
  return (
    <StyledFooter>
      <div>Created by Webvertize</div>
      <div>All rights reserved</div>
      <div>2026</div>
    </StyledFooter>
  );
}

export default Footer;
