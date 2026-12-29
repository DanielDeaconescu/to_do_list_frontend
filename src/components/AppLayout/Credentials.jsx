import { faKey, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styled from "styled-components"
import { useClickOutside } from "../../hooks/useClickOutside";
import Spinner from "../Spinner/Spinner";

const StyledAppInfo = styled.div`
    position: absolute;
    top: 50%;
    right: 0;
    background-color: rgb(10, 38, 71);
    color: #fff;
    padding: 1rem;
    border-top-left-radius: 1rem;
    border-bottom-left-radius: 1rem;
    z-index: 1100;
    border-top: 2px solid #fff;
    border-left: 2px solid #fff;
    border-bottom: 2px solid #fff;
    font-size: 0.85rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

const StyledButton = styled.button`
    background-color: white;
    border: none;
    color: #000;
    margin-left: auto;
    display: flex;
    position: absolute;
    right: 0;
    top: 0;
    padding: 0.25rem;
    border-bottom-left-radius: 0.5rem;
    font-size: 0.75rem;
`;

const EmptyInfo = styled.button`
    position: absolute;
    top: 50%;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
    border: none;
    background-color: rgb(10, 38, 71);
    color: #fff;
    cursor: pointer;
    padding: 0.25rem;
    border-top-left-radius: 1rem;
    border-bottom-left-radius: 1rem;
    z-index: 1100;
    border-top: 2px solid #fff;
    border-left: 2px solid #fff;
    border-bottom: 2px solid #fff;
`;

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    font-size: 1.25rem;
    padding: 0.25rem;
`;

const StyledUl = styled.ul`
    margin-bottom: 0.5rem;
    list-style-type: none;
    padding: 0;
    margin: 0;
`;

function Credentials() {
    const [open, setOpen] = useState(false);
    const handleClosePopup = () => setOpen(false);
    const ref = useClickOutside(handleClosePopup);

    if (!open) return (<EmptyInfo onClick={() => setOpen(true)}>
                    <StyledFontAwesomeIcon icon={faKey} />
                </EmptyInfo>);
    return (
        <StyledAppInfo ref={ref}>
            <StyledButton onClick={() => setOpen(false)}>
                    <FontAwesomeIcon icon={faXmark} />
                </StyledButton>
                <StyledUl>
                    <li>
                        <strong>Email: </strong>
                        user@test.com
                    </li>
                    <li>
                        <strong>Password: </strong>
                        test1234
                    </li>
                </StyledUl>
        </StyledAppInfo>
    )
}

export default Credentials
