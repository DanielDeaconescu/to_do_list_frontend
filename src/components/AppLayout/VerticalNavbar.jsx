import styled from "styled-components"

const StyledVerticalNavbar = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: rgb(34, 79, 131);
    color: #fff;
    width: 100%;
    justify-content: flex-start;
    padding: 0.75rem;
    font-size: 0.9rem;
    overflow-y: hidden;
`;

const StyledList = styled.ul`
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    color: #fff;
    width: 100%;
`;

const CategoryButton = styled.button`
    border: none;
    background-color: ${(props) => props.$category ? 'rgb(7, 57, 102)' : 'rgb(44, 116, 179)'};
    padding: 0.5rem;
    border-radius: 0.5rem;
    display: flex;
    justify-content: center;
    width: 100%;
    color: #fff;
`;

function VerticalNavbar({ handleCategoryChange, handleGetUrgentTasks, category }) {
    return (
        <StyledVerticalNavbar>
            <h4>Categories</h4>
            <StyledList>
                <li>
                    <CategoryButton $category={category === "all"} onClick={() => handleCategoryChange("", "all")}>All tasks</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "work"} onClick={() => handleCategoryChange("", "work")}>Work</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "personal"} onClick={() => handleCategoryChange("", "personal")}>Personal</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "shopping"} onClick={() => handleCategoryChange("", "shopping")}>Shopping</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "health"} onClick={() => handleCategoryChange("", "health")}>Health</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "finance"} onClick={() => handleCategoryChange("", "finance")}>Finance</CategoryButton>
                </li>
                <li>
                    <CategoryButton $category={category === "urgent"} onClick={() => handleGetUrgentTasks()}>Urgent</CategoryButton>
                </li>
            </StyledList>
        </StyledVerticalNavbar>
    )
}

export default VerticalNavbar
