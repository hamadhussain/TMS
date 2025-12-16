"use client";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  selectProject,
  setSelectedProject,
  updateSelectedProject,
} from "@/redux/features/projects";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useWindowSize } from "@/hooks";
import {
  Breadcrumbs,
  DatePicker,
  FilesDropzone,
  GoalGenerator,
  RenderWhen,
  TagGenerator,
} from "@/components/shared";
import {
  FormField,
  InputSelect,
  Button,
  MenuItem,
  Card,
} from "@/components/ui";
import { formatDate } from "@/utils/helpers/formatDate";
import { projectSchema } from "@/utils/validations";
import styles from "./edit-project.module.css";

const priorityOptions = [
  { value: "Low", label: "Low" },
  { value: "Medium", label: "Medium" },
  { value: "High", label: "High" },
];

const statusOptions = [
  { value: "pending", label: "Pending" },
  { value: "inProgress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

export default function EditProject({ params }) {
  const dispatch = useDispatch();
  const project = useSelector(selectProject);

  const { winWidth } = useWindowSize();
  const [files, setFiles] = useState([]);
  const [tags, setTags] = useState(project?.tags || []);
  const [goals, setGoals] = useState(project?.projectGoals || []);

  // Fetch project by id
  useEffect(() => {
    if (project) {
      setTags(project.tags);
      setGoals(project.projectGoals);
    }
    // Clear selected project object on unmount
    return () => {
      dispatch(setSelectedProject(null));
    };
  }, []);

  const form = useForm({
    resolver: yupResolver(projectSchema),
    defaultValues: project,
  });

  const { register, formState, handleSubmit, setValue } = form;
  const { errors } = formState;

  const onPriorityChange = (value) => {
    setValue("priority", value);
  };

  const onStatusChange = (option) => {
    setValue("status", option.label);
  };

  const onFormSubmit = () => {
    const value = form.getValues();

    const updatedStatusValue = statusOptions.find(
      (option) => option.label === value.status
    );

    const tasksWithNewProjectName = project.tasks.map((task) => {
      return { ...task, projectName: value.title };
    });

    const updatedProject = {
      id: project.id,
      title: value.title,
      description: value.description,
      status: updatedStatusValue ? updatedStatusValue.value : value.status,
      creationDate: project.creationDate,
      startDate: formatDate(new Date(), "PP"),
      dueDate: value.dueDate,
      priority: value.priority,
      tasks: tasksWithNewProjectName,
      projectGoals: goals,
      tags: tags,
    };
    dispatch(updateSelectedProject(updatedProject));
  };

  return (
    <section className={styles.main}>
      <div className={styles.header}>
        <div className={styles.title_container}>
          <Breadcrumbs selectedItem={project?.title} />
          <h2>{project?.title}</h2>
        </div>
        <RenderWhen condition={winWidth > 955}>
          <div className={styles.btn_container}>
            <Button
              type="submit"
              label="Update"
              align="right"
              onClick={handleSubmit(onFormSubmit)}
            />
            <Button
              label="Delete"
              color="error"
              fullWidth
              variant="outlined"
            />
          </div>
        </RenderWhen>
      </div>
      <div className={styles.container}>
        <div className={styles.col_left}>
          <form className={styles.form} onSubmit={handleSubmit(onFormSubmit)}>
            <Card>
              <FormField
                label="Title"
                id="title"
                type="text"
                name="title"
                placeholder="Enter title"
                register={register}
                errors={errors}
              />
              <FormField
                textarea
                label="Description"
                id="description"
                type="text"
                name="description"
                placeholder="Enter description"
                register={register}
                errors={errors}
                rows={4}
              />
              <div className={styles.field_group}>
                <InputSelect
                  label="Priority"
                  id="priority"
                  name="priority"
                  placeholder="Select priority"
                  register={register}
                  value={form.watch("priority")}
                >
                  {priorityOptions.map((option) => (
                    <MenuItem
                      key={option.label}
                      value={option}
                      onClick={() => onPriorityChange(option.value)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </InputSelect>
                <InputSelect
                  label="Status"
                  id="status"
                  name="status"
                  placeholder="Select status"
                  register={register}
                  value={form.watch("status")}
                >
                  {statusOptions.map((option) => (
                    <MenuItem
                      key={option.label}
                      value={option.value}
                      onClick={() => onStatusChange(option)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </InputSelect>
                <DatePicker
                  label="Due Date"
                  id="dueDate"
                  name="dueDate"
                  placeholder="Select date"
                  register={register}
                  setValue={setValue}
                />
              </div>
            </Card>
          </form>
          <Card>
            <h4>Attached files</h4>
            <p>Add attachments here</p>
            <FilesDropzone files={files} setFiles={setFiles} />
          </Card>
        </div>
        <div className={styles.col_right}>
          <Card>
            <h4>Project goals</h4>
            <div className={styles.goals_generator_container}>
              <GoalGenerator goals={goals} setGoals={setGoals} />
            </div>
          </Card>
          <Card>
            <h4>Tags</h4>
            <TagGenerator tags={tags} setTags={setTags} />
          </Card>
          <RenderWhen condition={winWidth < 955}>
            <div className={styles.btn_container}>
              <Button
                type="submit"
                label="Update"
                fullWidth
                onClick={handleSubmit(onFormSubmit)}
              />
              <Button
                label="Delete"
                color="error"
                fullWidth
                variant="outlined"
              />
            </div>
          </RenderWhen>
        </div>
      </div>
    </section>
  );
}
