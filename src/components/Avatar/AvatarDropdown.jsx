import { useEffect, useState } from "react";
import styled from "styled-components";
import Spinner from "../Spinner/Spinner";
import User from "../User/User";
import LogoutButton from "../Logout/LogoutButton";
import { Link } from "react-router-dom";
import Modal from "../Modal";
import UserForm from "../User/UserForm";

const StyledAvatarDropdown = styled.div`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    position: absolute;
    z-index: 10;
    top: 35px;
    right: 0;
    padding: 1rem;
    background-color: rgb(222, 227, 234);
    border-radius: 0.5rem;
    color: #000;
`;

const ActionButtons = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    width: 100%;
`;

const StyledButton = styled.button`
    display: flex;
    justify-content: center;
    border: none;
    background-color: ${props => props.$type === 'edit' ? 'rgb(36, 83, 98)' : ''};
    color: #fff;
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    font-size: 0.75rem;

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
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    text-decoration: none;
    font-size: 0.75rem;

    &:hover {
        background-color: rgb(28, 65, 78);
    }
`;

const LogOutButton = styled(LogoutButton)`
    display: flex;
    justify-content: center;
    border: none;
    background-color:rgb(135, 6, 6);
    color: #fff;
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    font-size: 0.75rem;

    &:hover {
        background-color: rgb(102, 3, 3);
    }
`;

function AvatarDropdown() {
    const API_URL = import.meta.env.VITE_APP_URL;
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    console.log("user in AvatarDropdown: ", user);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const onCloseModal = () => {
        console.log("this funciton ran!");
        setIsModalOpen(false)};

    useEffect(() => {
        async function getUser() {
        try {
        const res = await fetch(`${API_URL}/user`, {
            credentials: "include",
        });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Something went wrong!");
        }
        const fetchedUser = await res.json();
        console.log("fetched user: ", fetchedUser);

        setUser(fetchedUser);
        setLoading(false);

        } catch (err) {
        console.log(err);
        }
    }
        getUser();
    }, [API_URL])

    if (loading) return <StyledAvatarDropdown>
        <Spinner $size={24} />
    </StyledAvatarDropdown>

    return (
        <StyledAvatarDropdown>
            <User user={user} setUser={setUser} />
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
                <LogOutButton />
            </ActionButtons>
        </StyledAvatarDropdown>
    )
}

export default AvatarDropdown
