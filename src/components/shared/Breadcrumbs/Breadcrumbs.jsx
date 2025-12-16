"use client";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { selectProject } from "@/redux/features/projects";
import { useWindowSize } from "@/hooks";
import { RenderWhen } from "../../shared";
import styles from "./Breadcrumbs.module.css";
import Link from "next/link";

const capitalizeFirstLetter = (segment) => {
  return segment
    .replace(/-/g, " ")
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const Breadcrumbs = () => {
  const pathname = usePathname();
  const selectedProject = useSelector(selectProject);
  const segments = pathname.split("/").filter((segment) => segment !== "");
  const { winWidth } = useWindowSize();

  const breadcrumbSegments = segments.reduce((acc, segment, index) => {
    acc.push(segment);
    // Add a separator between each segment except the last one
    if (index < segments.length - 1) {
      acc.push(" / ");
    }
    return acc;
  }, []);

  // Map over breadcrumbSegments to replace segment with project ID with project title
  const updatedBreadcrumbSegments = breadcrumbSegments.map((segment) => {
    if (segment === selectedProject?.id) {
      return selectedProject.title;
    }
    return segment;
  });

  return (
    <RenderWhen condition={winWidth > 600}>
      <ul className={styles.breadcrumbs_list}>
        {updatedBreadcrumbSegments.map((segment, index) => (
          <li key={index} className={styles.breadcrumbs_item}>
            <RenderWhen condition={segment !== " / "} fallback={segment}>
              <Link
                href={`/${segments
                  .slice(0, Math.floor((index + 1) / 2) + 1)
                  .join("/")}`}
              >
                {capitalizeFirstLetter(segment)}
              </Link>
            </RenderWhen>
          </li>
        ))}
      </ul>
    </RenderWhen>
  );
};
