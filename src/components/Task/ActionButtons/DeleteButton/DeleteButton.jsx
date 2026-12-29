import { useState } from "react";
import Modal from "../../../Modal";
import DeleteForm from "./DeleteForm";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

const StyledButton = styled.button`
  border: none;
  background-color: rgb(175, 50, 50);
  color: #fff;
  padding: 0.25rem;
  border-radius: 0.25rem;
`;

function DeleteButton({ task, fetchTasks, search, category }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const onCloseModal = () => setIsModalOpen(false);
  return (
    <>
      <StyledButton
        onClick={(e) => {
          e.stopPropagation();
          setIsModalOpen(true);
        }}
      >
        <FontAwesomeIcon icon={faTrash} />
      </StyledButton>
      {isModalOpen && (
        <Modal isModalOpen={isModalOpen} onCloseModal={onCloseModal}>
          <DeleteForm
            onCloseModal={onCloseModal}
            taskId={task._id}
            fetchTasks={fetchTasks}
            search={search}
            category={category}
          />
        </Modal>
      )}
    </>
  );
}

export default DeleteButton;
