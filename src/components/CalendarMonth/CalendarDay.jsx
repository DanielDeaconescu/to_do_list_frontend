import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { getWeekDay } from "../../helpers/getWeekDay";

const StyledCalendarDay = styled.div`
    background-color: ${(props) => props.$selected ? 'rgb(44, 116, 179)' : 'rgba(222, 234, 248, 0.75)'};
    color: #fff;
    border-radius: 0.25rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 0.8rem;
    transition: all 0.3s ease;
    cursor: pointer;
    position: relative;
`;

const FAIconContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    background-color: #fff;
    padding: 0.2rem;
    height: 15px;
    width: 15px;
    position: absolute;
    top: 0;
    right: 0;
`;

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    color: green;
    font-size: 0.5rem;
`;

function CalendarDay({ day, hasCompletedTasks, date, filterTasksPerDay, handleSetFilter, filter }) {
    return (
        <StyledCalendarDay key={day.dayNumber} onClick={() => {handleSetFilter(date)}} $selected={date === filter}>
            {day.dayNumber}
            <div>{hasCompletedTasks && <FAIconContainer><StyledFontAwesomeIcon icon={faCheck} /></FAIconContainer>}</div>
            <div>
                {getWeekDay(day.weekday)}
            </div>                        
        </StyledCalendarDay>
    )
}

export default CalendarDay
