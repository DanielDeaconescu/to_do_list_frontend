import styled from "styled-components"

const ArrowUp = styled.div`
    width: 0;
    height: 0;
    border-left: 20px solid transparent;
    border-right: 20px solid transparent;
    border-bottom: 20px solid lightgray;
    position: absolute;
    top: -5%;
    left: 50%;
    transform: translate(-50%, -50%);
`;


function TooltipArrow() {
    return (
        <>
            <ArrowUp></ArrowUp>
        </>
    )
}

export default TooltipArrow
