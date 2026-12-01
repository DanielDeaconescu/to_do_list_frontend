import { Link } from "react-router-dom";
import styled from "styled-components";

const StyledSignup = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
`;

const Message = styled.div``;

const StyledLink = styled(Link)`
    color: #fff;
`;


function Signup() {
    return (
            <StyledSignup>
                <Message>
                    Don't have an account?
                </Message>
                <StyledLink to="/signup">Sign up</StyledLink>
            </StyledSignup>
    )
}

export default Signup
