import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "../../libs/react-redux";
import { ACTION_TYPES } from "../../store/reducers/taskReducer";
import { taskService } from "../../services/taskService";
import TaskForm from "../../components/TaskForm";
import styles from "./NewTask.module.scss";

function NewTask() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setApiError("");

    try {
      const newTask = await taskService.create(formData);

      dispatch({ type: ACTION_TYPES.ADD_TASK, payload: newTask });
      navigate("/");
    } catch (error) {
      setApiError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Create New Task</h2>
      {apiError && <p className={styles.error}>{apiError}</p>}

      <TaskForm
        onSubmit={handleSubmit}
        submitText="Create"
        isLoading={submitting}
        onCancel={() => navigate("/")}
      />
    </div>
  );
}

export default NewTask;
