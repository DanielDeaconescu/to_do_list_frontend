import { getMonthDays } from "../../helpers/getMonthDays"
import styled from 'styled-components';
import { getWeekDay } from "../../helpers/getWeekDay";
import TooltipArrow from "./TooltipArrow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { useClickOutside } from "../../hooks/useClickOutside";
import {bucharestTimeFormat} from '../../helpers/bucharestTimeFormat';


const OuterCalendarMonth = styled.div`
    /* border: 2px solid lime; */
`;

const StyledCalendarMonth = styled.div`
    display: grid;
    grid-template-rows: auto-fill;
    grid-template-columns: repeat(7, 50px);
    gap: 0.2rem;
`;

const StyledDay = styled.div`
    position: relative;
`;

const CalendarDay = styled.div`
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

const Tooltip = styled.div`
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

const TooltipListItem = styled.li`
    font-size: 0.75rem;
    gap: 0.1rem;
`;

const Time = styled.span`
    font-weight: 500;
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

function CalendarMonth({ month, dailyTasks, selectedDay, handleSelectedDay, setSelectedDay }) {

    const yearMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const days = getMonthDays(month, 2026);

    const closeTooltip = () => {
        setSelectedDay(null);
    };

    const ref = useClickOutside(closeTooltip);

    // console.log(dailyTasks);

    return (
        <OuterCalendarMonth>
            <div>{yearMonths[month]} 2026</div>
            <StyledCalendarMonth>
                    {
                    days.map(day => {
                        const date = [day.year, day.month.toString().padStart(2, "0"), day.dayNumber.toString().padStart(2, "0")].join("-");
                        return (<StyledDay key={day.dayNumber}> 
                            <CalendarDay key={day.dayNumber} onClick={() => handleSelectedDay(date)} $selected={date === selectedDay} ref={date === selectedDay ? ref : null}>
                                 
                                {dailyTasks[date] && <CheckIcon>
                                    <FontAwesomeIcon icon={faCheckCircle} />
                                </CheckIcon>}
                                    {day.dayNumber}
                                    <div>
                                        {getWeekDay(day.weekday)}
                                    </div>
                            </CalendarDay>
                            
                                {
                                selectedDay === date && <Tooltip ref={ref}>
                                    <TooltipArrow />
                                    {dailyTasks[selectedDay] ? <TooltipList>
                                        <TooltipTitle>
                                            Completed tasks on <Day>{date}</Day> ({dailyTasks[selectedDay].length})
                                        </TooltipTitle>

                                        {dailyTasks[selectedDay].map((task, i) => <TooltipListItem key={i}>
                                            <FontAwesomeIcon icon={faCheckCircle} />
                                            {task.name} <Time>({bucharestTimeFormat(new Date(dailyTasks[date][i].completedAt)).slice(12,17)})</Time>
                                            <Category>
                                                {task.category}
                                            </Category>
                                        </TooltipListItem>)}
                                    </TooltipList> : <EmptyItem>
                                            No tasks for selected day!
                                        </EmptyItem>}
                                </Tooltip>
                                }
                            
                            
                        </StyledDay>)
                    }

                    )
                    }
            </StyledCalendarMonth>
        </OuterCalendarMonth>
    )
}

export default CalendarMonth
