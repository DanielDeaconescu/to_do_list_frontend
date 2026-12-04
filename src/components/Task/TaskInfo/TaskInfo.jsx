import { faCalendar, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";

const StyledTaskInfo = styled.div`
  font-size: 0.8rem;
`;



const Description = styled.p`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const Due = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const StyledP = styled.p`
  font-weight: bold;
  margin: 0;
`;

const TagsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

const Priority = styled.span`
  background-color: rgb(224, 237, 252);
  color: #000;
  padding: 0.25rem;
  border-radius: 0.5rem;
  text-transform: uppercase;
`;

const Tag = styled.div`
  display: flex;
  gap: 0.25rem;
  background-color: rgb(233, 243, 255);
  color: #000;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  cursor: default;
`;

function TaskInfo({ task }) {
  return (
    <StyledTaskInfo>
      
      <Due>
        <StyledP>Due:</StyledP>
        <div>
          <FontAwesomeIcon icon={faCalendar} />
          {task.dueDate.dueDay.slice(0,10)}
        </div>
        <div>
          <FontAwesomeIcon icon={faClock} />
          {task.dueDate.dueHour}
        </div>
      </Due>
      <TagsContainer>
        {task?.tags.map((tag, i) => (
          <Tag key={i}>
            <div>#</div>
            <div>{tag}</div>
          </Tag>
        ))}
      </TagsContainer>
      <Description>{task?.description}</Description>

      <Priority>{task?.priority}</Priority>
    </StyledTaskInfo>
  );
}

export default TaskInfo;
