import styled from "styled-components"

const StyledCompletedTask = styled.div`
    display: flex;
    flex-direction: column;
    border: 2px solid #fff;
    gap: 0.5rem;
    padding: 1rem;
    border-radius: 0.5rem;
`;

function CompletedTask({task}) {
    return (
        <StyledCompletedTask>
            <div>
                <strong>
                    Name:
                </strong>
                 {task.name}
            </div>
            <div>
                <strong>
                    Completed At:
                </strong>
                 {task.completedAt.slice(0, 10)}
            </div>
            <div>
                <strong>
                    Category:
                </strong> 
                {task.category}
            </div>
        </StyledCompletedTask>
    )
}

export default CompletedTask
