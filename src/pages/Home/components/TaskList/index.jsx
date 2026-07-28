import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "../../../../libs/react-redux";
import { ACTION_TYPES } from "../../../../store/reducers/taskReducer";
import { taskService } from "../../../../services/taskService";
import TaskItem from "../../../../components/TaskItem";
import styles from "./TaskList.module.scss";

function TaskList() {
  const tasks = useSelector((state) => state.tasks);
  const loading = useSelector((state) => state.loading);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    dispatch({ type: ACTION_TYPES.SET_LOADING, payload: true });

    taskService
      .getAll()
      .then((data) => {
        dispatch({ type: ACTION_TYPES.SET_TASKS, payload: data });
      })
      .catch((err) => {
        dispatch({ type: ACTION_TYPES.SET_ERROR, payload: err.message });
      })
      .finally(() => {
        dispatch({ type: ACTION_TYPES.SET_LOADING, payload: false });
      });
  }, [dispatch]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await taskService.delete(id);
      dispatch({ type: ACTION_TYPES.DELETE_TASK, payload: id });
    } catch (error) {
      alert("Delete failed: " + error.message);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className={styles.container}>
      <h2>Task Management</h2>
      <button
        className={styles.createBtn}
        onClick={() => navigate("/new-task")}
      >
        + Create New Task
      </button>
      {loading ? (
        <p className={styles.loading}>Loading data...</p>
      ) : tasks.length === 0 ? (
        <p className={styles.empty}>No task</p>
      ) : (
        <div className={styles.list}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={(id) => navigate(`/${id}/edit`)}
              onDelete={handleDelete}
              isDeleting={deletingId === task.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;
