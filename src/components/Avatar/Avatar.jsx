import styled from "styled-components"
import { useAuth } from "../../contexts/AuthContext";
import {Link} from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import LogoutButton from "../Logout/LogoutButton";

const StyledAvatar = styled.div`
    position: relative;
`;

const StyledLink = styled(Link)`
    display: flex;
    gap: 0.5rem;
    text-decoration: none;
    
`;

const DropDownButton = styled.button`
    background: transparent;
    color: #fff;
    border: none;
    font-size: 0.75rem;
`;

const LinkContent = styled.div``;

const ImageContainer = styled.div``;

const EmailContainer = styled.div``;

const DropDownContent = styled.div`
    display: flex;
    justify-content: center;
    position: absolute;
    top: 125%;    
    background-color: rgb(34, 79, 131);
    border-bottom-left-radius: 0.5rem;
    border-bottom-right-radius: 0.5rem;
    width: 100%;
    padding: 0.5rem 0.25rem;
    color: #000;
`;

const DropDownLogOutButton = styled(LogoutButton)`
    background-color: #860303;
    border: none;
    font-weight: 500;
    color: #fff;
    padding: 0.25rem 0.75rem;
`;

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

    console.log("currentUser: ", currentUser);
    
    const ref = useRef(null);

    useEffect(() => {
        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) setDropdown(false);
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [])

    if (loading) return <div>Loading...</div>;

    const API_URL = import.meta.env.VITE_APP_URL;

    

    return (
        <StyledAvatar ref={ref}>
            <div className="d-flex">
                <StyledLink to="/me">
                {/* image */}
                    <ImageContainer>
                        <StyledImg src={API_URL + "/" + currentUser?.profilePic} alt="" />
                    </ImageContainer>
                    {/* email address */}
                    <EmailContainer>
                        <StyledP>{currentUser?.email}</StyledP>
                    </EmailContainer>
                </StyledLink>
                <DropDownButton onClick={() => setDropdown((o) => !o)}>
                    <FontAwesomeIcon icon={dropdown ? faChevronUp : faChevronDown} />
                </DropDownButton>
            </div>
            {dropdown && <DropDownContent>
                    <DropDownLogOutButton />
                </DropDownContent>}
        </StyledAvatar>
    )
}

export default Avatar
