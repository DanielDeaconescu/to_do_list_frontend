import { getMonthDays } from "../../helpers/getMonthDays"
import styled from 'styled-components';
import { useClickOutside } from "../../hooks/useClickOutside";
import Tooltip from "./Tooltip";
import CalendarDay from "./CalendarDay";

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

function CalendarMonth({ month, completedTasksPerDay, selectedDay, handleSelectedDay, setSelectedDay }) {
    const yearMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const days = getMonthDays(month, 2026);

    const closeTooltip = () => {
         setSelectedDay(null); 
    };
    
    const ref = useClickOutside(closeTooltip);
    

    return (
        <OuterCalendarMonth>
            <div>{yearMonths[month]} 2026</div>
            <StyledCalendarMonth>
                    {
                    days.map(day => {
                        const date = [day.year, day.month.toString().padStart(2, "0"), day.dayNumber.toString().padStart(2, "0")].join("-");
                        return (<StyledDay key={day.dayNumber}>
                                <CalendarDay day={day} handleSelectedDay={handleSelectedDay} date={date} selectedDay={selectedDay} closeTooltip={closeTooltip} hasCompletedTasks={completedTasksPerDay[date] ? true : false} />
                                {
                                selectedDay === date && <Tooltip closeTooltip={closeTooltip} setSelectedDay={setSelectedDay} completedTasks={completedTasksPerDay[selectedDay]} date={date} />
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
