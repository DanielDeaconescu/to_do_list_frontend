import { useEffect } from "react";
import CalendarMonth from "../components/CalendarMonth/CalendarMonth"
import { useState } from "react";
import styled from "styled-components";
import Spinner from "../components/Spinner/Spinner";

const StyledMyProgress = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 2rem 0;
`;

const StyledContainer = styled.div`
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Title = styled.div``;

const Months = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem;
`;

function MyProgress() {
    const API_URL = import.meta.env.VITE_APP_URL;
    const [startingMonth, setStartingMonth] = useState("");
    const [currentMonth, setCurrentMonth] = useState("");
    const [completedTasks, setCompletedTasks] = useState([]);
    const [loading, setLoading] = useState(false);

    const [selectedDay, setSelectedDay] = useState(null);

    const handleSelectedDay = (taskDate) => {
        if (taskDate === selectedDay) {setSelectedDay(null);}
        else {setSelectedDay(taskDate);}
    };

    useEffect(() => {
        async function getTimePeriod() {
            try {
                setLoading(true);
                const res = await fetch(`${API_URL}/period`, {credentials: 'include'});
                const data = await res.json();
                const oldestDate = new Date(data.oldestDate);
                setStartingMonth(oldestDate.getMonth());
                const currentDate = new Date(Date.now());
                setCurrentMonth(currentDate.getMonth());
                setLoading(false);
            } catch (err) {
                console.log(err);
            }
        }

        async function getCompletedTasks() {
            try {
                const res = await fetch(`${API_URL}/completed`, {credentials: 'include'});
                const data = await res.json();
                setCompletedTasks(data.tasks);
            } catch (err) {
                console.log(err);
            }
        }

        getCompletedTasks();
        getTimePeriod();
    }, []);
    
    let dailyTasks = {
    };

    
    for (let task of completedTasks) {
        const completedDate = task.completedAt.slice(0, 10);
        dailyTasks[completedDate] = dailyTasks[completedDate] ? [...dailyTasks[completedDate], task] : [task];
    }

    const range = [];

    for (let i = startingMonth; i <= currentMonth; i++) {
        range.push(i);
    }


    return (
        <StyledMyProgress className="container">
            <Title>
                <h4>My Progress</h4>
                <p>See the completed tasks from each day.</p>
            </Title>

            <Months>
                {loading && <StyledContainer><Spinner /></StyledContainer>}
                {
                !loading && range.map((month) => <CalendarMonth month={month} key={month} dailyTasks={dailyTasks} selectedDay={selectedDay} handleSelectedDay={handleSelectedDay} setSelectedDay={setSelectedDay} completedTasks={completedTasks} />)
                }
            </Months>            
        </StyledMyProgress>
    )
}

export default MyProgress
