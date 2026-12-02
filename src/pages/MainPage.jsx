import { useCallback, useEffect, useState } from "react";
import styled from "styled-components";
import AddNewTask from "../components/Dashboard/AddNewTask/AddNewTask";
import Task from "../components/Task/Task";
import { useSearchParams } from "react-router";
import Pagination from "../components/Pagination/Pagination";
import VerticalNavbar from "../components/AppLayout/VerticalNavbar";
import Spinner from '../components/Spinner/Spinner';

const StyledMainPage = styled.div`
  display: grid;
  grid-template-columns: 1fr 8fr;
  height: 100%;
`;

const TasksContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1rem 3.5rem;
`;

const StyledList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;

const API_URL = import.meta.env.VITE_APP_URL;

function MainPage() {
  const [taskId, setTaskId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [tasks, setTasks] = useState(null);
  const [loading, setLoading] = useState(false);
  const [pageInfo, setPageInfo] = useState();
  const page = parseInt(searchParams.get("page"), 10) || 1;

  // implementing categories alongside pages
  const [category, setCategory] = useState("work");
  const [pageNum, setPageNum] = useState(1);

  function handleCategoryChange(newCategory) {
    if (newCategory === category) return;
    
    setCategory(newCategory);
    setPageNum(1);
  }


  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}?category=${category}&page=${pageNum}`, {
        credentials: "include",
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Something went wrong!");
      }
      const data = await res.json();
      setLoading(false);
      setTasks(data.tasks);
      setPageInfo(data);

      if (data.currentPage !== page) {
        setSearchParams({ page: data.currentPage }, { replace: true });
      }
    } catch (error) {
      console.log(error);
    }
  }, [pageNum, category, setSearchParams, page]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks, category]);

  return (
    <StyledMainPage>
      <VerticalNavbar handleCategoryChange={handleCategoryChange} category={category} />

      <TasksContainer>
          <AddNewTask fetchTasks={fetchTasks} />
          <StyledList>
            {loading && <SpinnerContainer><Spinner /></SpinnerContainer>}
            {!loading && tasks?.map((task, i) => (
              <Task
                key={task._id}
                task={task}
                fetchTasks={fetchTasks}
                setTaskId={setTaskId}
                taskId={taskId}
              />
            ))}
          </StyledList>
          <Pagination
            onPageChange={(e) => setSearchParams({ page: e })}
            lastPage={pageInfo?.lastPage}
            currentPage={pageInfo?.currentPage}
            setPageNum={setPageNum}
          />
      </TasksContainer>
    </StyledMainPage>
  );
}

export default MainPage;
