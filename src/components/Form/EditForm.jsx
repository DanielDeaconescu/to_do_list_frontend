import { useEffect, useState } from "react";
import styled from "styled-components";
import { getCsrfToken } from "../../helpers/getCsrfToken";

import TagsInput from "./TagsInput";
import FormRow from "../FormRow";

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
`;

const EditButton = styled.button`
  display: flex;
  justify-content: center;
  border: none;
  background-color: rgb(36, 83, 98);
  color: #fff;
  padding: 0.5rem;
  border-radius: 0.25rem;
`;

function EditForm({ onCloseModal, fetchTasks, editTask, search, category: category1, onGetUrgentTasks }) {
  const API_URL = import.meta.env.VITE_APP_URL;

  const [taskId, setTaskId] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState({ dueDay: "", dueHour: "" });
  const [priority, setPriority] = useState("");
  const [tags, setTags] = useState([]);
  const searchWord = search || "";
  
  useEffect(() => {
    if (!editTask) return;
    setTaskId(editTask?._id);
    setName(editTask?.name);
    setDescription(editTask?.description);
    setCategory(editTask?.category);
    setDueDate({
      dueDay: editTask?.dueDate.dueDay,
      dueHour: editTask?.dueDate.dueHour,
    });
    setPriority(editTask?.priority);
    setTags(editTask?.tags);
  }, [editTask]);

  async function handleSubmit(e) {
    e.preventDefault();

    const task = {
      taskId,
      name,
      description,
      category,
      dueDate,
      priority,
      tags,
    };
    
    const endpoint = editTask ? `${API_URL}/edit-task` : `${API_URL}/add-task`;
    
    try {
      const csrfToken = await getCsrfToken();

      const result = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
        credentials: "include",
        body: JSON.stringify(task),
      });
      if (!result.ok) {
        const errorData = await result.json();
        throw new Error(errorData.message || "Something went wrong!");
      }

      onCloseModal();
      category1 === 'urgent' ? await onGetUrgentTasks() : await fetchTasks(searchWord, category1);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <StyledForm onSubmit={(e) => handleSubmit(e)}>
      <FormRow label="Task name">
        <input
          type="text"
          name="name"
          className="form-control"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FormRow>

      <FormRow label="Description">
        <textarea
          type="text"
          name="description"
          className="form-control"
          value={description}
          onChange={(e) => setDescription(e.target.value)}>
        </textarea>
      </FormRow>

      <FormRow label="Category">
        <select
          name="category"
          id="category"
          className="form-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="" disabled defaultValue={""}>Choose Category</option>
          <option value="work">
            Work
          </option>
          <option value="personal">Personal</option>
          <option value="shopping">Shopping</option>
          <option value="health">Health</option>
          <option value="finance">Finance</option>
        </select>
      </FormRow>
        
      <FormRow label="Due day">
          <input
            type="date"
            name="dueDay"
            className="form-control"
            value={dueDate?.dueDay?.slice(0, 10)}
            onChange={(e) =>
              setDueDate((prev) => ({ ...prev, dueDay: e.target.value }))
            }
          />
      </FormRow>
      <FormRow label="Due hour">
        <input
            type="time"
            name="dueHour"
            className="form-control"
            value={dueDate?.dueHour}
            onChange={(e) =>
              setDueDate((prev) => ({ ...prev, dueHour: e.target.value }))
            }
          />
      </FormRow>  
      {/* Tags */}
      <TagsInput
        tags={tags}
        setTags={setTags}
        editTask={editTask ? editTask : null}
      />

      <FormRow label="Priority">
        <select
          name="priority"
          id="priority"
          className="form-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="" disabled defaultValue={""}>Choose Priority</option>
          <option value="low">
            Low
          </option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </FormRow>
      <input type="hidden" name="taskId" value={taskId} />

      <EditButton>{editTask ? "Edit task" : "Add task"}</EditButton>
    </StyledForm>
  );
}

export default EditForm;
