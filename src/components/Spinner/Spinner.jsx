import styled, {keyframes} from "styled-components";

const spin = keyframes`
    to {
        transform: rotate(360deg);
    }
`;

const Spinner = styled.div`
    width: ${({ $size }) => $size || 32}px;
    height: ${({ $size }) => $size || 32}px;
    border: 4px solid #e5e5e5;
    border-top-color: #3b82f6;
    border-radius: 50%;
    animation: ${spin} 0.8s linear infinite;
`;

export default Spinner
