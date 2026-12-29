import { faCalendar, faClock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styled from "styled-components";
import EditButton from "../ActionButtons/EditButton/EditButton";

const StyledTaskInfo = styled.div`
  font-size: 0.8rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const ShowMoreLessBtn = styled.button`
  border: none;
  background-color: transparent;
  text-decoration: underline;
  color: #fff;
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
  /**
   * if task.description has more than 20 words, we want to display just the first 20 words + "..." and we want to display the button (which will be "see more" or "see less")
   * otherwise, we just want to display task.description
   * 
   * 
   */
  const isLong = task.description.length > 100;
  const [isExpanded, setIsExpanded] = useState(false);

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
      <Description>
            {
              !isLong && task.description
            }

            {
              isLong && task.description.slice(0, 100) + "..."
            }
            {
              isLong && isExpanded && task.description
            }
            {
              isLong && <ShowMoreLessBtn onClick={(e) => {
                e.stopPropagation();
                setIsExpanded((p) => !p)
              }}>{isExpanded ? "See less" : "See more"}</ShowMoreLessBtn> 
            }
      </Description>
      <Priority>{task?.priority}</Priority>
    </StyledTaskInfo>
  );
}

export default TaskInfo;
