import {useAuth} from "../../contexts/AuthContext";
import Spinner from "../../components/Spinner/Spinner"
import { useState } from "react";
import FormRow from "../../components/FormRow";
import styled from "styled-components";
import { getCsrfToken } from "../../helpers/getCsrfToken";

const StyledResetPassword1 = styled.div`
    position: relative;
    z-index: 10;
`;

function ResetPasswordForm1() {
    const API_URL = import.meta.env.VITE_APP_URL;
    const {auth, loading} = useAuth();
    const [email, setEmail] = useState("");
    const [error, setError] = useState();
    

    if (loading) return <div><Spinner /></div>

    const sendResetLink = async () => {
        try {
            const csrfToken = await getCsrfToken();
            const result = await fetch(`${API_URL}/reset`, {
                method: "POST",
                body: JSON.stringify({email: email || null}),
                credentials: "include",
                headers: {
                    "X-CSRF-Token": csrfToken
                }
            });

            if (!result.ok) {
                const errorData = await result.json;
                setError(errorData.message);
            }

            const data = await result.json();
            console.log("data in sendResetLink: ", data);
        } catch (err) {
            console.log(err);
        }
    };


    return (
        <StyledResetPassword1>
            {
                auth.isAuthenticated && <button onClick={() => sendResetLink()}>Get reset link</button>
            }
            {
                !auth.isAuthenticated && <form>
                    <FormRow label="Email" color="white">
                        <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </FormRow>
                    <button type="submit">Get reset link</button>
                </form>
            }
        </StyledResetPassword1>
    )
}

export default ResetPasswordForm1
