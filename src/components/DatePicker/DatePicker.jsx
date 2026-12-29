import styled from "styled-components";
import Spinner from "../Spinner/Spinner";
import FormRow from "../FormRow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const DatePickerContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    `;

const StyledForm = styled.form`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
    padding: 1rem;
    background-color: rgb(10, 38, 71);
    border-radius: 0.75rem;
    color: #fff;
    border: 2px solid rgb(255, 255, 255);
`;

const SubmitBtn = styled.button`
    display: flex;
    justify-content: center;
    border: none;
    background-color: rgb(44, 116, 179);
    color: #fff;
    padding: 0.75rem;
    border-radius: 0.25rem;

    &:disabled {
        background-color: rgb(217, 224, 230);
    }
`;

const StyledFontAwesomeIcon = styled(FontAwesomeIcon)`
    font-weight: bolder;
`;

function DatePicker({ month, year, handleSubmit, setYear, setMonth, years, loading }) {
    const monthsList = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    if (loading) return <DatePickerContainer><Spinner /></DatePickerContainer>

    return (
        <DatePickerContainer>
            <StyledForm onSubmit={(e) => handleSubmit(e)}>
                    <FormRow label="Year" direction="inline">
                        <select className="form-select" name="year" id="year" value={year} onChange={(e) => setYear(e.target.value)}>
                            <option value="" default></option>
                            {
                                years?.map(year => <option value={year}>{year}</option>)
                            }
                        </select>
                    </FormRow>
                    
                    <FormRow label="Month" direction="inline">
                        <select className="form-select" name="month" id="month" value={month} onChange={(e) => setMonth(e.target.value)}>
                            <option value="" default></option>
                            {monthsList.map((month, index) => <option value={index}>{month}</option>)}
                        </select>
                    </FormRow>

                <SubmitBtn type="submit" disabled={!year || !month ? true : false}>
                    <StyledFontAwesomeIcon icon={faMagnifyingGlass}  />
                </SubmitBtn>
            </StyledForm>
        </DatePickerContainer>
    )
}

export default DatePicker
