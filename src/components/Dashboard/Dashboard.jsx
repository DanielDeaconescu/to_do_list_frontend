import styled from "styled-components"
import AddNewTask from "./AddNewTask/AddNewTask"
import GetUrgentTasks from "./GetUrgentTasks/GetUrgentTasks";
import Searchbar from "./Searchbar/Searchbar";

const StyledDashboard = styled.div`
    display: flex;
    margin-bottom: 1rem;
    position: sticky;
    width: 100%;
    top: 0;
    left: 0;
    right: 0;
    background-color: rgb(44, 116, 179);
    padding: 1rem;
    z-index: 9;
`;

function Dashboard({ fetchTasks, handleGetUrgentTasks, handleSearch, setSearch, category, search }) {
    return (
        <StyledDashboard>
            <AddNewTask fetchTasks={fetchTasks} category={category} />
            {/* TO DO: create a search bar */}
            <Searchbar handleSearch={handleSearch} setSearch={setSearch} search={search} />
            <GetUrgentTasks handleGetUrgentTasks={handleGetUrgentTasks} />
        </StyledDashboard>
    )
}

export default Dashboard
