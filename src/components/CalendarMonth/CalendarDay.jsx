import styled from "styled-components";
import { useClickOutside } from "../../hooks/useClickOutside";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { getWeekDay } from "../../helpers/getWeekDay";

const StyledCalendarDay = styled.div`
    background-color: ${(props) => props.$selected ? 'rgba(10, 38, 71, 1)' : 'rgba(10, 38, 71, 0.75)'};
    color: #fff;
    border-radius: 0.25rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    font-size: 0.8rem;
    transition: all 0.3s ease;
    cursor: default;
    position: relative;
`;

const CheckIcon = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    color: #76C457;
`;

function CalendarDay({ day, handleSelectedDay, date, selectedDay, closeTooltip, hasCompletedTasks }) {
    const ref = useClickOutside(closeTooltip);
    return (
        <StyledCalendarDay key={day.dayNumber} onClick={() => handleSelectedDay(date)} $selected={date === selectedDay} ref={date === selectedDay ? ref : null}>
                                 
                                {hasCompletedTasks && <CheckIcon>
                                    <FontAwesomeIcon icon={faCheckCircle} />
                                </CheckIcon>}
                                    {day.dayNumber}
                                    <div>
                                        {getWeekDay(day.weekday)}
                                    </div>
                            </StyledCalendarDay>
    )
}

export default CalendarDay
