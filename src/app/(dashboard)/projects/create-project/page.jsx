"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useWindowSize } from "@/hooks";
import { formatDate } from "@/utils/helpers";
import { addProject } from "@/redux/features/projects";
import { projectSchema } from "@/utils/validations";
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
import styles from "./create-project.module.css";
import { useRouter } from "next/navigation";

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

const formattedToday = formatDate(new Date(), "PP");

export default function CreateProject() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { winWidth } = useWindowSize();
  const [files, setFiles] = useState([]);
  const [tags, setTags] = useState([]);
  const [goals, setGoals] = useState([]);

  const form = useForm({
    resolver: yupResolver(projectSchema),
    defaultValues: {
      title: "",
      description: "",
      dueDate: formattedToday,
      priority: "Low",
      status: "pending",
    },
  });

  const { register, handleSubmit, formState, setValue } = form;
  const { errors } = formState;

  const onPriorityChange = (value) => {
    setValue("priority", value);
  };

  const onStatusChange = (value) => {
    setValue("status", value);
  };

  const onFormSubmit = () => {
    const value = form.getValues();

    const newProject = {
      id: `PRJ${Date.now()}`,
      title: value.title,
      description: value.description,
      status: value.status,
      creationDate: formattedToday,
      startDate: "",
      dueDate: value.dueDate,
      priority: value.priority,
      tasks: [],
      projectGoals: goals,
      tags: tags,
    };

    dispatch(addProject(newProject));
    router.push("/projects");
  };

  return (
    <section className={styles.main}>
      <div className={styles.header}>
        <div className={styles.title_container}>
          <Breadcrumbs />
          <h2>Create Project</h2>
        </div>
        <RenderWhen condition={winWidth > 955}>
          <Button
            type="submit"
            label="Save"
            align="right"
            onClick={handleSubmit(onFormSubmit)}
          />
        </RenderWhen>
      </div>
      <div className={styles.container}>
        <div className={styles.col_left}>
          <form className={styles.form} onSubmit={handleSubmit(onFormSubmit)}>
            <Card>
              <FormField
                label="Project title"
                id="title"
                type="text"
                name="title"
                placeholder="Enter project title"
                register={register}
                errors={errors}
              />
              <FormField
                textarea
                label="Project description"
                id="description"
                type="text"
                name="description"
                placeholder="Enter project description"
                register={register}
                errors={errors}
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
                      value={option.value}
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
                      onClick={() => onStatusChange(option.value)}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </InputSelect>
                <DatePicker
                  label="Deadline"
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
            <Button
              type="submit"
              label="Save Project"
              fullWidth
              onClick={handleSubmit(onFormSubmit)}
            />
          </RenderWhen>
        </div>
      </div>
    </section>
  );
}
