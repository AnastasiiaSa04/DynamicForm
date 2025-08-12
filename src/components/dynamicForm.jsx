import React from "react";
import { useForm } from "react-hook-form";
import styles from "./DynamicForm.module.css";

export default function DynamicForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const firstFieldValue = watch("firstField", "");

  const onSubmit = (data) => {
    alert(JSON.stringify(data, null, 2));
  };

  const showSecondField = firstFieldValue.length >= 5;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.formGroup}>
        <label htmlFor="firstField" className={styles.label}>
          First field:
        </label>
        <input
          id="firstField"
          type="text"
          {...register("firstField", {
            required: "This field is required",
            minLength: {
              value: 3,
              message: "Minimum 5 characters",
            },
          })}
          className={styles.input}
        />
        {errors.firstField && (
          <p className={styles.error}>{errors.firstField.message}</p>
        )}
      </div>

      {showSecondField && (
        <div className={styles.formGroup}>
          <label htmlFor="secondField" className={styles.label}>
            Second field:
          </label>
          <input
            id="secondField"
            type="text"
            {...register("secondField", {
              required: "This field is required",
            })}
            className={styles.input}
          />
          {errors.secondField && (
            <p className={styles.error}>{errors.secondField.message}</p>
          )}
        </div>
      )}

      <button type="submit" className={styles.button}>
        Submit
      </button>
    </form>
  );
}

