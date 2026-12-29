import { useState } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useCsrf } from "../../../../contexts/CsrfContext";

const StyledButton = styled.button`
  border: none;
  background-color: rgb(82, 141, 60);
  color: #fff;
  padding: 0.25rem;
  border-radius: 0.25rem;
`;

function MarkCompletedButton({ taskId, fetchTasks, search, category }) {
  
  const API_URL = import.meta.env.VITE_APP_URL;
  const [, setCompleted] = useState(false);

  const csrfToken = useCsrf();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/completed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ taskId, _csrf: csrfToken }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Something went wrong!");
      }

      await res.json();
      setCompleted((t) => !t);
      await fetchTasks(search, category);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <form onSubmit={(e) => {
      handleSubmit(e);
      }}>
      <StyledButton onClick={(e) => e.stopPropagation()}>
        <FontAwesomeIcon icon={faCircleCheck} />
      </StyledButton>
    </form>
  );
}

export default MarkCompletedButton;
