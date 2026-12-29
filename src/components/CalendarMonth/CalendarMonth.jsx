import { getMonthDays } from "../../helpers/getMonthDays"
import styled from 'styled-components';
import CalendarDay from "./CalendarDay";

const OuterCalendarMonth = styled.div`
    /* border: 2px solid lime; */
`;

const CalendarTitle = styled.div`
    color: #fff;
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

function CalendarMonth({ tasks, month, year, filterTasksPerDay, handleSetFilter, filter }) {
    const yearMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const days = getMonthDays(month, year);

    if (tasks.length === 0) return;

    const completedDates = tasks.map((task) => task.completedAt.slice(0, 10));
    const tasksPerDay = {};
                        
    for (let i=0; i<completedDates.length; i++) {
        tasksPerDay[completedDates[i]] = tasks.filter((task) => task.completedAt.slice(0, 10) === completedDates[i]);
        }   

    return (
        <OuterCalendarMonth>
            <CalendarTitle>{yearMonths[month]} 2026</CalendarTitle>
            <StyledCalendarMonth>
                    {
                    days.map(day => {
                        const date = [day.year, day.month.toString().padStart(2, "0"), day.dayNumber.toString().padStart(2, "0")].join("-");

                        return (<StyledDay key={day.dayNumber}>
                                <CalendarDay day={day} hasCompletedTasks={tasksPerDay[date] ? true : false} date={date} filterTasksPerDay={filterTasksPerDay} handleSetFilter={handleSetFilter} filter={filter} />
                        </StyledDay>)
                        }
                    )
                    }
            </StyledCalendarMonth>
        </OuterCalendarMonth>
    )
}

export default CalendarMonth
