import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import VerticalNavbar from "../components/AppLayout/VerticalNavbar";
import Dashboard from "../components/Dashboard/Dashboard";
import { getCsrfToken } from "../helpers/getCsrfToken";
import WindowTasks from "../components/WindowTasks/WindowTasks";

const StyledMainPage = styled.div`
  display: grid;
  grid-template-columns: 1fr 8fr;
  height: 100%;
`;

const TasksContainer = styled.div`
  display: flex;
  flex-direction: column;
  overflow: auto;
  position: relative;
`;

const WindowTasksContainer = styled.div`
  padding: 0 4rem;
`;

const API_URL = import.meta.env.VITE_APP_URL;

function MainPage() {
  const [tasks, setTasks] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(false);


  const fetchTasks = useCallback(async (searchWord, category) => {
    try {
      setCategory(category);
      setLoading(true);
      const res = await fetch(`${API_URL}/?searchWord=${searchWord}&category=${category}`, {
        credentials: "include",
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Something went wrong!");
      }
      const data = await res.json();

      setTasks(data.tasks);
      console.log("data.tasks in MainPage: ", data.tasks);
      setLoading(false);

    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    fetchTasks(search, "all");
  }, [fetchTasks]);

  const handleCategoryChange = async (searchWord, category) => {
    setSearch("");
    try {
      const results = await fetchTasks(searchWord, category);


      console.log(results);

    } catch (error) {
      console.log(error);
    }
  }

    async function getUrgentTasks() {
        try {
            setLoading(true);
            const result = await fetch(`${import.meta.env.VITE_APP_URL}/get-urgent`, {
                credentials: "include"
            });
            const data = await result.json();
            setTasks(data.tasks);
            setLoading(false);

        } catch (error) {
           console.log(error); 
        }
    }

    const handleGetUrgentTasks = () => {
      setCategory("urgent");
      getUrgentTasks();
    }

    async function handleSearch(e) {
        e.preventDefault();
        try {
            setLoading(true);
            setError("");
            const csrfToken = await getCsrfToken();
            const result = await fetch(`${import.meta.env.VITE_APP_URL}/?searchWord=${search}`, {
                credentials: 'include',
            });
            if (!result.ok) {
                const error = await result.json();
                setTasks(error.tasks);
                setError(error.error);
                setLoading(false);
                throw new Error("Failed to find tasks!");
            }
            const data = await result.json();
            setTasks(data.tasks);
            setLoading(false);


        } catch (error) {
            console.log(error);
        }
    }

  return (
    <StyledMainPage>
      <VerticalNavbar handleCategoryChange={handleCategoryChange} handleGetUrgentTasks={handleGetUrgentTasks} category={category} />
      <TasksContainer>
          <Dashboard handleGetUrgentTasks={handleGetUrgentTasks} handleSearch={handleSearch} setSearch={setSearch} fetchTasks={fetchTasks} category={category} search={search} />
          <WindowTasksContainer>
              <WindowTasks tasks={tasks} loading={loading} error={error} fetchTasks={fetchTasks} search={search} category={category} onGetUrgentTasks={getUrgentTasks} />
          </WindowTasksContainer>
      </TasksContainer>
    </StyledMainPage>
  );
}

export default MainPage;
