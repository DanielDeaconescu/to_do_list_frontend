import styled from "styled-components"
import User from "../components/User/User"
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner/Spinner";

const StyledMyInfo = styled.div`
    display: flex;
    align-items: flex-start;
    justify-content: center;
    height: 100%;
`;

const Centered = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 200px;
`;

function MyInfo() {
    const API_URL = import.meta.env.VITE_APP_URL;
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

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

    if (loading) return <Centered>
        <Spinner />
    </Centered>

    return (
        <StyledMyInfo>
            <User user={user} setUser={setUser} />
        </StyledMyInfo>
    )
}

export default MyInfo
