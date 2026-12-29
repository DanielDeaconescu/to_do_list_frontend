import { useEffect } from "react";
import CalendarMonth from "../components/CalendarMonth/CalendarMonth"
import { useState } from "react";
import styled from "styled-components";
import DatePicker from "../components/DatePicker/DatePicker";
import CompletedTasksWindow from "../components/CompletedTasksWindow/CompletedTasksWindow";
import { getCsrfToken } from "../helpers/getCsrfToken";

const StyledMyProgress = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 0;
    height: 100%;
`;

const ContentContainer = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
    height: 100%;
`;

const CalendarAndTasksContainer = styled.div`
    display: flex;
    justify-content: space-around;
    align-items: flex-start;
    gap: 1rem;
    width: 100%;
    background-color: rgb(10, 38, 71);
    height: 100%;
    padding: 2rem;
    border-radius: 0.75rem;
    height: 600px;
`;

function MyProgress() {
    const API_URL = import.meta.env.VITE_APP_URL;
    const [completedTasks, setCompletedTasks] = useState(null);
    const [loading, setLoading] = useState(false);
    const [years, setYears] = useState();
    const [months, setMonths] = useState();
    const [year, setYear] = useState(null);
    const [month, setMonth] = useState(null);
    const [returnedDate, setReturnedDate] = useState({});
    const [filter, setFilter] = useState("");

    const copyCompletedTasks = completedTasks?.filter((task) => task);

    const handleSetFilter = (date) => {
        setFilter(date);
    }

    const filterTasksPerDay = (date) => {
        setCompletedTasks(completedTasks.filter((task) => task.completedAt.slice(0, 10) === date));
    };

    useEffect(() => {
        async function getPeriod() {
            setLoading(true);
            const result = await fetch(`${API_URL}/period`, { credentials: "include" });
            const data = await result.json();
            const newDate = new Date(data.oldestDate);
            const year = newDate.getFullYear();
            const presentTime = new Date();
            const presentYear = presentTime.getFullYear();
            const years = Array.from({length: Math.max(presentYear - year + 1, 0)}, (_, i) => year + i);
            setYears(years);
            setMonths(months);
            setLoading(false);
        }
        getPeriod();

    }, [API_URL, months]);
    

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const csrfToken = await getCsrfToken();
            const result = await fetch(`${API_URL}/completed-per-month`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
                credentials: "include",
                body: JSON.stringify({ year: year, month: month })
            });
            const data = await result.json();

            setCompletedTasks(data.completedTasks);
            setReturnedDate(data.date);
            setFilter("");
        } catch (err) {
            console.log(err);
        }
    };
    
    let completedTasksPerDay = {
    };

    if (completedTasks) {
        for (let task of completedTasks) {
            const completedDate = task.completedAt.slice(0, 10);
            completedTasksPerDay[completedDate] = completedTasksPerDay[completedDate] ? [...completedTasksPerDay[completedDate], task] : [task];
        }
    }


    return (
        <StyledMyProgress className="container">
            <h4>My Progress</h4>
            <p>See the completed tasks from each day.</p>
            <ContentContainer>
                <DatePicker month={month} setMonth={setMonth} year={year} setYear={setYear} handleSubmit={handleSubmit} years={years} loading={loading} />
                {
                completedTasks && 
                    <CalendarAndTasksContainer>
                        <CalendarMonth month={returnedDate.month} year={returnedDate.year} tasks={copyCompletedTasks} filterTasksPerDay={filterTasksPerDay} handleSetFilter={handleSetFilter} filter={filter}/>
                        <CompletedTasksWindow tasks={completedTasks} month={returnedDate.month} year={returnedDate.year} filter={filter} />
                    </CalendarAndTasksContainer>
                }
            </ContentContainer>
        </StyledMyProgress>
    )
}

export default MyProgress
