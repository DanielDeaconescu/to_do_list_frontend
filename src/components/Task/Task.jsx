import styled from "styled-components";
import TaskInfo from "./TaskInfo/TaskInfo";
import ActionButtons from "./ActionButtons/ActionButtons";

const StyledTask = styled.li`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem;
  border-radius: 0.5rem;
  color: #fff;
  background-color: ${(props) =>
    props.$completed
      ? "rgba(4, 239, 78, 0.6)"
      : props.$priority === "low"
        ? "rgba(10, 20, 50, 0.9)"
        : props.$priority === "medium"
          ? "rgba(10, 20, 60, 0.9)"
          : "rgba(10, 15, 70, 0.9)"};
  transition: all 1s ease;
  cursor: pointer;
  width: 100%;
`;

const Title = styled.h6`
  margin-bottom: 0;
  text-transform: uppercase;
`;

const ExpendableContent = styled.div`
  display: grid;
  transition: grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  grid-template-rows: ${(props) => props.$extended ? "1fr" : "0fr"};
`;

const Inner = styled.div`
  overflow: hidden;

  /* ${StyledTask}:hover & {
    padding: 0.5rem 0.5rem 0.5rem 0;
  } */
`;

const RevealedDetails = styled.div`
  display: flex;
  opacity: ${(props) => (props.$extended ? "1" : "0")};
  transform: ${(props) => (props.$extended ? "translateY(0)" : "unset")};
  transition: opacity 0.3s ease 0.1s, transform 0.3s ease 0.1s;
`;

function Task({ task, fetchTasks, search, category, onGetUrgentTasks, onClickedTask, extended }) {
  return (
    <StyledTask $completed={task.completed} $priority={task.priority} onClick={() => onClickedTask(task._id)}>
      <Title>{task?.name}</Title>
      <ExpendableContent $extended={extended}>
          <Inner>
            <RevealedDetails $extended={extended}>
              <TaskInfo task={task} />
              {/* Action buttons */}
              <ActionButtons className="actionButtons" task={task} fetchTasks={fetchTasks} search={search} category={category} onGetUrgentTasks={onGetUrgentTasks} />
            </RevealedDetails>
          </Inner>
      </ExpendableContent>
    </StyledTask>
  );
}

export default Task;
