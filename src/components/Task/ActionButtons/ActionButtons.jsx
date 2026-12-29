import styled from "styled-components";
import DeleteButton from "./DeleteButton/DeleteButton";
import EditButton from "./EditButton/EditButton";
import MarkCompletedButton from "./MarkCompletedButton/MarkCompleted";

const StyledActionButtons = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-left: auto;
  margin-bottom: auto;
`;

function ActionButtons({ task, setIsModalOpen, fetchTasks, search, category, onGetUrgentTasks }) {
  return (
    <StyledActionButtons>
      <EditButton
        task={task}
        setIsModalOpen={setIsModalOpen}
        fetchTasks={fetchTasks}
        search={search}
        category={category}
        onGetUrgentTasks={onGetUrgentTasks}
      />
      <DeleteButton fetchTasks={fetchTasks} task={task} search={search} category={category} />
      <MarkCompletedButton taskId={task._id} fetchTasks={fetchTasks} search={search} category={category} />
    </StyledActionButtons>
  );
}

export default ActionButtons;
