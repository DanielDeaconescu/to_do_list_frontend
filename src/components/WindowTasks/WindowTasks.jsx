import styled from "styled-components"
import Task from "../Task/Task"
import Spinner from "../Spinner/Spinner";
import Pagination from "../Pagination/Pagination";
import { useState } from "react";

const StyledWindowTasks = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
`;

const SpinnerContainer = styled.div`
    display: flex;
    justify-content: center;
`;

function WindowTasks({ tasks, fetchTasks, loading, error, search, category, onGetUrgentTasks }) {

    const [clickedTask, setClickedTask] = useState(null);

    const handleClickedTask = (id) => {
        setClickedTask((prevId) => prevId === id ? null : id);
    };

    if (tasks?.length === 0) return <div>No results!</div>

    if (loading) return <SpinnerContainer><Spinner /></SpinnerContainer>

    return (
        <>
        <StyledWindowTasks>
            {
                tasks?.map((task, i) => <Task key={i} task={task} fetchTasks={fetchTasks} search={search} category={category} onGetUrgentTasks={onGetUrgentTasks} onClickedTask={handleClickedTask} extended={clickedTask === task._id} />)
            }
        </StyledWindowTasks>
        </>
    )
}

export default WindowTasks
