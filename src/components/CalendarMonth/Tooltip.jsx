import styled from "styled-components";
import { useClickOutside } from "../../hooks/useClickOutside";
import TooltipArrow from "./TooltipArrow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import {bucharestTimeFormat} from '../../helpers/bucharestTimeFormat';

const StyledTooltip = styled.div`
    background-color: #BFC9D1;
    position: absolute;
    top: 125%;
    right: -150%;
    z-index: 10;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0.5rem;
    border-radius: 0.5rem;
    width: 200px;
`;

const TooltipList = styled.ul`
    list-style: none;
    padding: 0;
`;

const TooltipTitle = styled.p`
    font-size: 0.8rem;
    margin: 0;
`;

const Day = styled.span`
    text-decoration: underline;
`;

const Time = styled.span`
    font-weight: 500;
`;

const TooltipListItem = styled.li`
    font-size: 0.75rem;
    gap: 0.1rem;
`;

const Category = styled.span`
    color: black;
    padding: 0.1rem;
    font-weight: 500;
`;

const EmptyItem = styled.div`
    display: flex;
    justify-content: center;
    font-size: 0.75rem;
`;

function Tooltip({completedTasks, setSelectedDay, closeTooltip, date}) {

    const ref = useClickOutside(closeTooltip);

    return (
       <StyledTooltip ref={ref}>
            <TooltipArrow />
            {completedTasks ? <TooltipList>
                <TooltipTitle>
                    Completed tasks on <Day>{date}</Day> ({completedTasks.length})
                </TooltipTitle>                
            {completedTasks.map((task, i) => <TooltipListItem key={i}>
                    <FontAwesomeIcon icon={faCheckCircle} />
                    {task.name} 
                    <Time>({bucharestTimeFormat(new Date(completedTasks[i].completedAt)).slice(12,17)})</Time>
                    <Category>
                        {task.category}
                    </Category>
                </TooltipListItem>)}                    
                </TooltipList> : <EmptyItem>No tasks for selected day!</EmptyItem>}
        </StyledTooltip>
    )
}

export default Tooltip
