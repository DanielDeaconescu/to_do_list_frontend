import styled from "styled-components"
import { useAuth } from "../../contexts/AuthContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import AvatarDropdown from "./AvatarDropdown";
import { useClickOutside } from "../../hooks/useClickOutside";

const StyledAvatar = styled.div`
    position: relative;
`;

const DropDownButton = styled.div`
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: #fff;
    cursor: pointer;
    font-size: 0.75rem;
`;

const ImageContainer = styled.div``;

const EmailContainer = styled.div``;

const StyledImg = styled.img`
    width: 30px;
    height: 30px;
    border-radius: 50%;
`;

const StyledP = styled.p`
    color: #fff;
    margin: 0;
`;

function Avatar() {
    const {loading, currentUser, getUser} = useAuth();
    const [dropdown, setDropdown] = useState(false);

    const closeDropdown = (e) => {
        if (e.target.closest('.overlay')) return;
        setDropdown(false);
    }

    const ref = useClickOutside(closeDropdown);

    if (loading) return <div>Loading...</div>;

    const API_URL = import.meta.env.VITE_APP_URL;
    
    console.log("currentUser in Avatar: ", currentUser);

    return (
        <StyledAvatar ref={ref}>        
                <DropDownButton onClick={() => setDropdown((o) => !o)}>
                    <ImageContainer>
                        <StyledImg src={currentUser.profilePic} alt="" />
                    </ImageContainer>
                    <EmailContainer>
                        <StyledP>{currentUser?.email}</StyledP>
                    </EmailContainer>                
                    <FontAwesomeIcon icon={dropdown ? faChevronUp : faChevronDown} />
                </DropDownButton>
            {dropdown && <AvatarDropdown currentUser={currentUser} />}
        </StyledAvatar>
    )
}

export default Avatar
