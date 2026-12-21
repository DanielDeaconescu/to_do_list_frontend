import styled from "styled-components"
import FormRow from "../FormRow"
import { useEffect, useState } from "react";
import { useCsrf } from "../../contexts/CsrfContext";
import { useAuth } from "../../contexts/AuthContext";
import Spinner from "../Spinner/Spinner";

const StyledForm = styled.form`
    display: flex;
    flex-direction: column;
`;

const Error = styled.div`
    color: #fff;
    text-align: center;
    background-color: rgb(255, 83, 83);
    padding: 0.5rem;
    border-radius: 0.5rem;
`;

const UpdateButton = styled.button`
    display: flex;
    justify-content: center;
    border: none;
    background-color: rgb(20, 74, 92);
    color: #fff;
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.3s ease;
    text-decoration: none;

    &:hover {
        background-color: rgb(15, 56, 70);
    }
`;

const Updating = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
`;

const ProfilePicImg = styled.div`
    width: 125px;
    height: 125px;
    max-height: 100%;
    border-radius: 50%;
    background-image: url(${(props) => props.$bgImg});
    background-position: center;
    background-size: contain;
`;

function UserForm({user, onCloseModal, setUser}) {
    const API_URL = import.meta.env.VITE_APP_URL;
    const profilePicUrl = user?.user?.profilePic;
    const csrfToken = useCsrf();
    const [preview, setPreview] = useState();
    const [profilePic, setProfilePic] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    console.log("user in UserForm: ", user);

    const {getUser} = useAuth();
    

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function handleFileChange(e) {
        const file = e.target.files[0];
        if (file) {
            setProfilePic(file);

            setPreview(URL.createObjectURL(file));
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const formData = new FormData();

        formData.append('image', profilePic);
        formData.append('name', name);
        formData.append('email', email);

        try {
            setLoading(true);
            const res = await fetch(`${API_URL}/user`, {
                method: 'POST',
                headers: {'X-CSRF-Token': csrfToken},
                credentials: 'include',
                body: formData
            });

            if (!res.ok) {
                const errorData = await res.json();
                setError(errorData.message);
                throw new Error(errorData.message || "Something went wrong!");
            }

            const data = await res.json();
            setUser(data.user);
            await getUser();
            onCloseModal();
            setLoading(false);
        } catch (err) {
            console.log("the error: ", err);
            setLoading(false);
        }
    }

    useEffect(() => {
        if (!user) return;
        setProfilePic(user?.user?.profilePic);
        setName(user?.user?.name);
        setEmail(user?.user?.email);
    }, [user])


    return (
        <StyledForm onSubmit={(e) => handleSubmit(e)}>
            <div>
                {error && <Error>{error}</Error>}
            </div>
            <h3>Your info</h3>

            <FormRow label="Profile Pic">
                <div className="mb-3">
                    <ProfilePicImg $bgImg={preview ? preview : profilePicUrl}></ProfilePicImg>
                </div> 
                <input type="file" name="profilePic" className="form-control" image="image/*" onChange={handleFileChange}/>
            </FormRow>
            <FormRow label="Name">
                <input type="text" name="name" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
            </FormRow>
            <FormRow label="Email">
                <input type="text" name="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormRow>
            <UpdateButton>
                {
                    loading ? <Updating><Spinner $size={24} /><div>Updating...</div></Updating> : <div>Update</div>
                }
                </UpdateButton>
        </StyledForm>
    )
}

export default UserForm
