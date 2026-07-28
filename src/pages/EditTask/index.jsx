import { useNavigate, useParams } from "react-router-dom";
import styles from "./EditTask.module.scss";
import { useDispatch } from "../../libs/react-redux";
import { useEffect, useState } from "react";
import { taskService } from "../../services/taskService";
import { ACTION_TYPES } from "../../store/reducers/taskReducer";
import TaskForm from "../../components/TaskForm";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [taskData, setTaskData] = useState(null);
  const [fetching, setFetching] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    setFetching(true);
    setApiError("");

    taskService
      .getById(id)
      .then((data) => {
        setTaskData(data);
      })
      .catch((error) => {
        setApiError("Không tải thông tin task: " + error.message);
      })
      .finally(() => {
        setFetching(false);
      });
  }, [id]);

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    setApiError("");

    try {
      const updateTask = await taskService.update(id, formData);

      dispatch({ type: ACTION_TYPES.UPDATE_TASK, payload: updateTask });
      navigate("/");
    } catch (error) {
      setApiError("Lỗi cập nhật: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (fetching) return <p className={styles.loading}>Loading task detail...</p>;
  return (
    <div className={styles.container}>
      <h2>Edit task</h2>
      {apiError && <p className={styles.error}>{apiError}</p>}

      {taskData && (
        <TaskForm
          initialData={taskData}
          onSubmit={handleSubmit}
          submitText="Update"
          isLoading={submitting}
          onCancel={() => navigate("/")}
        />
      )}
    </div>
  );
}

export default EditTask;
