import { useEffect, useRef, useState } from "react";
import styles from "./TaskForm.module.scss";

function TaskForm({
  initialData = { title: "" },
  onSubmit,
  onCancel,
  submitText = "Save",
  isLoading = false,
}) {
  const [title, setTitle] = useState(initialData.title || "");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    setTitle(initialData.title || "");
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Title không được để trống!");
      return;
    }

    setError("");
    onSubmit({ title: trimmedTitle });
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="title">Task Title:</label>
        <input
          type="text"
          id="title"
          ref={inputRef}
          value={title}
          disabled={isLoading}
          placeholder="Nhập tiêu đề task"
          onChange={(e) => {
            setTitle(e.target.value);
            if (error) setError("");
          }}
        />
        {error && <p className={styles.errorText}>{error}</p>}
      </div>

      <div className={styles.actions}>
        <button className={styles.submitBtn} type="submit" disabled={isLoading}>
          {isLoading ? "Processing..." : submitText}
        </button>
        <button
          type="button"
          disabled={isLoading}
          onClick={onCancel}
          className={styles.btnCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
