import styled from "styled-components"
import FormRow from "../FormRow"
import { useEffect, useState } from "react";
import { useCsrf } from "../../contexts/CsrfContext";
import { useAuth } from "../../contexts/AuthContext";

const StyledForm = styled.form`
    display: flex;
    flex-direction: column;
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
    const profilePicUrl = API_URL + "/" + user.profilePic;
    const csrfToken = useCsrf();
    const [preview, setPreview] = useState();
    const [profilePic, setProfilePic] = useState(null);

    const {getUser} = useAuth();
    

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    console.log("profilePic in UserForm: ", profilePic);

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
            const res = await fetch(`${API_URL}/user`, {
                method: 'POST',
                headers: {'X-CSRF-Token': csrfToken},
                credentials: 'include',
                body: formData
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || "Something went wrong!");
            }

            const data = await res.json();
            setUser(data.user);
            await getUser();
            onCloseModal();


        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        if (!user) return;
        setProfilePic(user.profilePic);
        setName(user.name);
        setEmail(user.email);
    }, [user])


    return (
        <StyledForm onSubmit={(e) => handleSubmit(e)}>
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
            <UpdateButton>Update</UpdateButton>
        </StyledForm>
    )
}

export default UserForm
