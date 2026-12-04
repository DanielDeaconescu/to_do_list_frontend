import { faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styled from "styled-components"

const GetUrgentTasksContainer = styled.div`
    display: flex;
    flex: 1;
    justify-content: center;
    align-items: center;
    position: relative;
    `;

const StyledGetUrgentTasks = styled.button`
    background-color: rgb(10, 45, 83);
    border: none;
    padding: 0.5rem;
    border-radius: 0.25rem;
    color: #fff;
    transition: all 0.3s ease;
    

    &:hover {
        background-color: rgb(6, 34, 65);
    }
`;

const Tooltip = styled.div`
    display: flex;
    gap: 0.25rem;
    position: absolute;
    top: 100%;
    font-size: 0.75rem;
    background-color: #fff;
    padding: 0.25rem;
    border-radius: 0.25rem;
`;

function GetUrgentTasks({ handleGetUrgentTasks }) {
    const [hovered, setHovered] = useState(false);



    return (
        <GetUrgentTasksContainer>
            <StyledGetUrgentTasks onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onClick={() => handleGetUrgentTasks()}>
                Get Urgent Tasks 
            </StyledGetUrgentTasks>
            
            {hovered && <Tooltip onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
                <div>
                    <FontAwesomeIcon icon={faInfoCircle} />
                </div>
                <div>
                    Uncompleted, high-priority tasks of this week.
                </div>
            </Tooltip>}
        </GetUrgentTasksContainer>
    )
}

export default GetUrgentTasks
