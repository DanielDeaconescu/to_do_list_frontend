import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styled from "styled-components"
import { getCsrfToken } from "../../../helpers/getCsrfToken";

const StyledSearchbar = styled.div`
    display: flex;
    flex: 5;
`;

const StyledForm = styled.form`
    display: flex;
    width: 100%;
    align-items: center;
    gap: 0.5rem;
`;

const StyledInput = styled.input`
    width: 100%;
`;

const SubmitButton = styled.button`
    border: none;
    background: transparent;
`;

function Searchbar({ handleSearch, setSearch, search }) {
    return (
        <StyledSearchbar>
            <StyledForm onSubmit={(e) => handleSearch(e)}>
                <StyledInput type="text" className="form-control" value={search} onChange={(e) => setSearch(e.target.value)} name="search" />
                <SubmitButton type="submit">
                    <FontAwesomeIcon icon={faSearch} />
                </SubmitButton>
            </StyledForm>
        </StyledSearchbar>
    )
}

export default Searchbar
