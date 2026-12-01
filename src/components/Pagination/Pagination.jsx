import { Fragment } from "react";
import styled from "styled-components";

const StyledPagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.25rem;
  margin-top: auto;
  padding-bottom: 0.75rem;
`;

const StyledButton = styled.button`
  display: flex;
  border: none;
  background-color: ${(props) =>
    props.$active ? "rgb(29, 79, 122)" : "rgb(50, 112, 167)"};
  border-radius: 0.25rem;
  color: white;
`;

function getPages(current, last) {
  const pages = new Set([1, current - 1, current, current + 1, last]);
  return [...pages].filter((p) => p >= 1 && p <= last).sort((a, b) => a - b);
}

function Pagination({ onPageChange, lastPage, currentPage, setPageNum }) {
  if (!lastPage || lastPage <= 1) return null;

  const pages = getPages(currentPage, lastPage);

  return (
    <StyledPagination>
      {pages.map((p, i) => (
        <Fragment key={p}>
          {i > 0 && p - pages[i - 1] > 1 && <span>...</span>}
          <StyledButton
            $active={p === currentPage}
            onClick={() => {
              onPageChange(p);
              setPageNum(p);
            }}
          >
            {p}
          </StyledButton>
        </Fragment>
      ))}
    </StyledPagination>
  );
}

export default Pagination;
