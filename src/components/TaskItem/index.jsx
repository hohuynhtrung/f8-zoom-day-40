import styles from "./TaskItem.module.scss";

function TaskItem({ task, onEdit, onDelete, isDeleting }) {
  const handleDelete = () => {
    if (window.confirm("Bạn có chắc muốn xóa task này?")) {
      onDelete(task.id);
    }
  };

  const handleEdit = () => onEdit(task.id);
  return (
    <div className={styles.item}>
      <span className={styles.title}>{task.title}</span>
      <div className={styles.buttonGroup}>
        <button
          className={styles.editBtn}
          onClick={handleEdit}
          disabled={isDeleting}
        >
          Edit
        </button>
        <button
          className={styles.deleteBtn}
          onClick={handleDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
