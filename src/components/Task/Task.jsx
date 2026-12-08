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
`;

const Title = styled.h6`
  margin-bottom: 0;
  text-transform: uppercase;
`;

const ExpendableContent = styled.div`
  display: grid;
  grid-template-rows: 0fr;
    transition: grid-template-rows 0.35s cubic-bezier(0.4, 0, 0.2, 1);

  ${StyledTask}:hover & {
    grid-template-rows: 1fr;
  }
`;

const Inner = styled.div`
  overflow: hidden;

  ${StyledTask}:hover & {
    padding: 0.5rem 0.5rem 0.5rem 0;
  }
`;

const RevealedDetails = styled.div`
  display: flex;
  opacity: 0;
  transition: opacity 0.3s ease 0.1s, transform 0.3s ease 0.1s;

  ${StyledTask}:hover & {
    opacity: 1;
    transform: translateY(0);
  }
`;

function Task({ task, fetchTasks, search, category, onGetUrgentTasks }) {

  return (
    <StyledTask $completed={task.completed} $priority={task.priority}>
      <Title>{task?.name}</Title>
      <ExpendableContent>
          <Inner>
            <RevealedDetails>
              <TaskInfo task={task} />
              {/* Action buttons */}
              <ActionButtons task={task} fetchTasks={fetchTasks} search={search} category={category} onGetUrgentTasks={onGetUrgentTasks} />
            </RevealedDetails>
          </Inner>
      </ExpendableContent>
    </StyledTask>
  );
}

export default Task;
