import { useState } from "react";
import styled from "styled-components";
import Modal from "../../Modal";

import EditForm from "../../Form/EditForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

const StyledAddNewTask = styled.div`
  display: flex;
  flex: 1;
  justify-content: center;
  align-items: center;
`;

const StyledButton = styled.button`
  background-color: rgb(20, 66, 114);
  border: none;
  padding: 0.5rem;
  border-radius: 0.25rem;
  color: #fff;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgb(15, 50, 87);
  }
`;

function AddNewTask({ fetchTasks, category }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onCloseModal = () => setIsModalOpen(false);

  return (
    <StyledAddNewTask>
      <StyledButton onClick={() => setIsModalOpen(true)}>
        <FontAwesomeIcon icon={faPlus} />
        Add new task
      </StyledButton>
      <Modal isModalOpen={isModalOpen} onCloseModal={onCloseModal}>
        <EditForm onCloseModal={onCloseModal} fetchTasks={fetchTasks} category={category} />
      </Modal>
    </StyledAddNewTask>
  );
}

export default AddNewTask;
