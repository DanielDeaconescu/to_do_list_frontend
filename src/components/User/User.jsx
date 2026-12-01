import { useState } from "react";
import styled from "styled-components"
import Modal from "../Modal";
import UserForm from "./UserForm";
import { Link } from "react-router-dom";
import { imageUrl } from "../../helpers/url";
import LogoutButton from "../Logout/LogoutButton";

const StyledUser = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    /* align-items: center; */
    margin-top: 4rem;
`;

const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const UserName = styled.div`
    margin: auto;
`;

const Label = styled.label`
    font-weight: 500;
`;

const UserEmail = styled.div`
    margin: auto;
`;
const UserProfilePic = styled.div`
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background-image: url(${props => props.$bg});
    background-position: center;
    background-size: contain;
`;

const ActionButtons = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const StyledButton = styled.button`
    display: flex;
    justify-content: center;
    border: none;
    background-color: ${props => props.$type === 'edit' ? 'rgb(36, 83, 98)' : ''};
    color: #fff;
    padding: 0.5rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;

    &:hover {
        background-color: rgb(28, 65, 78);
    }
`;

const StyledLink = styled(Link)`
    display: flex;
    justify-content: center;
    border: none;
    background-color: rgb(13, 25, 29);
    color: #fff;
    padding: 0.5rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    text-decoration: none;

    &:hover {
        background-color: rgb(28, 65, 78);
    }
`;

const DropDownLogOutButton = styled(LogoutButton)`
    display: flex;
    justify-content: center;
    border: none;
    background-color:rgb(135, 6, 6);
    color: #fff;
    padding: 0.5rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;

    &:hover {
        background-color: rgb(102, 3, 3);
    }
`;


function User({user, setUser}) {

    const [isModalOpen, setIsModalOpen] = useState(false);
    

    const onCloseModal = () => setIsModalOpen(false);

    // fetch the user and send it to UserForm
    
    
  

    return (
        <StyledUser>
            <UserInfo className="d-flex">
                <UserProfilePic $bg={imageUrl(user.profilePic)}></UserProfilePic>
                <UserName>
                    <Label>Name: </Label>
                    {user.name}
                </UserName>
                <UserEmail>
                    <Label>Email: </Label>
                    {user.email}
                </UserEmail>
            </UserInfo>
            

            <ActionButtons>
                <StyledButton onClick={() => setIsModalOpen(true)} $type='edit'>Edit info</StyledButton>

                {
                    isModalOpen && <Modal isModalOpen={isModalOpen} onCloseModal={onCloseModal}>
                        <UserForm user={user} setUser={setUser} onCloseModal={onCloseModal} />
                    </Modal>
                }
                <StyledLink to="/reset">
                    Reset password
                </StyledLink>

                <DropDownLogOutButton></DropDownLogOutButton>
                
            </ActionButtons>
        </StyledUser>
    )
}

export default User
