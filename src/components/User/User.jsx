import { useState } from "react";
import styled from "styled-components";
import { imageUrl } from "../../helpers/url";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faUser } from "@fortawesome/free-solid-svg-icons";

const StyledUser = styled.div`
    display: flex;
    flex-direction: column;
`;

const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
`;

const UserName = styled.div`
    display: flex;
    align-items: center;
`;

const UserEmail = styled.div`
    display: flex;
    align-items: center;
`;
const UserProfilePic = styled.div`
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-image: url(${(props) => props.$bg});
    background-position: center;
    background-size: contain;
`;

function User({user, setUser}) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    console.log("user in User: ", user);

    return (
        <StyledUser>
            <UserInfo className="d-flex">
                <UserProfilePic $bg={user.profilePic}></UserProfilePic>
                <UserName>
                    <FontAwesomeIcon icon={faUser} />
                    {user.name}
                </UserName>
                <UserEmail>
                    <FontAwesomeIcon icon={faEnvelope} />
                    {user.email}
                </UserEmail>
            </UserInfo>
        </StyledUser>
    )
}

export default User
