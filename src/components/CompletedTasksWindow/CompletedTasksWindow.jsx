import styled from "styled-components";
import CompletedTask from "./CompletedTask"
import Task from "../Task/Task";
import { useRef, useState } from "react";

const StyledCompletedTasksWindow = styled.div`
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #fff;
    padding: 1rem;
    border-radius: 0.5rem;
    overflow-y: auto;
`;

const CompletedTasksContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    width: 100%;
    align-items: center;
    height: 100%;
    /* border: 2px solid lime; */
`;   

const StyledStrong = styled.strong`
    color: rgb(255, 255, 255);
`;

function CompletedTasksWindow({tasks, month, year, filter}) {
    const monthsL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const selectedDate = filter.split("-");
    const computedMonth = monthsL[selectedDate[1] - 1];
    const computedDay = selectedDate[2];
    const computedYear = selectedDate[0];

    const computedDate = `${computedMonth} ${computedDay} ${computedYear}`;

    const [clickedTask, setClickedTask] = useState(null);

    const handleClickedTask = (id) => {
        setClickedTask((prevId) => prevId === id ? null : id);
    };

    const filteredTasks = tasks.filter((task) => {
        if (!filter) return task;
        return task.completedAt.slice(0, 10) === filter;
    });

    return (
        <StyledCompletedTasksWindow>
            {tasks.length !== 0 && <h5>Completed tasks {!filter && `(${tasks.length})`} {filter && <StyledStrong>{computedDate}</StyledStrong>}</h5>}
            {tasks.length === 0 && <p>No completed tasks for {monthsL[month]} {year}.</p>}
            <CompletedTasksContainer>
                {filteredTasks.map((task, index) => <Task key={index} task={task} onClickedTask={handleClickedTask} extended={clickedTask === task._id} actionButtons={false} />)}
                {filteredTasks.length === 0 && <h5>No tasks!</h5>}
            </CompletedTasksContainer>
        </StyledCompletedTasksWindow>
    )
}

export default CompletedTasksWindow
