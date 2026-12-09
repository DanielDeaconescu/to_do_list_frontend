import styled from "styled-components"
import AddNewTask from "./AddNewTask/AddNewTask"
import GetUrgentTasks from "./GetUrgentTasks/GetUrgentTasks";
import Searchbar from "./Searchbar/Searchbar";

const StyledDashboard = styled.div`
    display: flex;
    margin-bottom: 1rem;
`;

function Dashboard({ fetchTasks, handleGetUrgentTasks, handleSearch, setSearch, category }) {
    return (
        <StyledDashboard>
            <AddNewTask fetchTasks={fetchTasks} category={category} />
            {/* TO DO: create a search bar */}
            <Searchbar handleSearch={handleSearch} setSearch={setSearch} />
            <GetUrgentTasks handleGetUrgentTasks={handleGetUrgentTasks} />
        </StyledDashboard>
    )
}

export default Dashboard
