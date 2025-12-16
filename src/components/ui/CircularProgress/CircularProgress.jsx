import { RenderWhen } from "@/components/shared";
import PropTypes from "prop-types";

export const CircularProgress = ({
  size = 200,
  progress = 0,
  trackWidth = 15,
  trackColor = "var(--clr-primary-opacity)",
  indicatorWidth = 15,
  indicatorColor = "var(--clr-primary-light)",
  indicatorCap = "round",
  labelColor = "var(--clr-text-primary)",
  labelSize = "1.5rem",
  hideLabel = false,
  variant = "full",
  system = "percentage",
}) => {
  const center = size / 2;
  const radius = center - Math.max(trackWidth, indicatorWidth) / 2;
  const startAngle = variant === "half" ? -Math.PI : -Math.PI / 2;
  const progressFraction =
    system === "metric" ? progress / 1000 : progress / 100;
  let circumference =
    variant === "half" ? Math.PI * radius : 2 * Math.PI * radius;

  // Adjust circumference for half-circle variant when progress is 0
  if (variant === "half" && progress === 0) circumference *= 1000;

  const dashOffset = circumference * (1 - progressFraction);

  // Calculate productivity label based on the progress
  let productivityLabel = "";
  if (progress >= 0 && progress < 200) {
    productivityLabel = "Getting Started";
  } else if (progress >= 200 && progress < 400) {
    productivityLabel = "Making Progress";
  } else if (progress >= 400 && progress < 600) {
    productivityLabel = "On Track";
  } else if (progress >= 600 && progress < 800) {
    productivityLabel = "Doing Well";
  } else if (progress >= 800 && progress < 1000) {
    productivityLabel = "Great Job!";
  } else {
    productivityLabel = "Outstanding!";
  }

  return (
    <div
      style={{
        width: size,
        height: variant === "half" ? size / 2 : size,
        margin: "2rem auto",
      }}
    >
      <svg width={size} height={variant === "half" ? size / 2 : size}>
        <circle
          cx={center}
          cy={center}
          fill="transparent"
          r={radius}
          stroke={trackColor}
          strokeWidth={trackWidth}
        />
        <circle
          cx={center}
          cy={center}
          fill="transparent"
          r={radius}
          stroke={indicatorColor}
          strokeWidth={indicatorWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap={indicatorCap}
          transform={
            variant === "half"
              ? `rotate(180, ${center}, ${center})`
              : `rotate(${startAngle * (180 / Math.PI)}, ${center}, ${center})`
          }
        />
        <RenderWhen condition={!hideLabel}>
          <text
            x={center}
            y={variant === "half" ? center / 1.35 : center}
            dominantBaseline={variant === "half" ? "auto" : "middle"}
            textAnchor="middle"
            fill={labelColor}
            fontSize={labelSize}
            fontWeight={900}
          >
            {system === "metric" ? `${progress}` : `${progress}%`}
          </text>
          <RenderWhen condition={system === "metric"}>
            <text
              x={center}
              y={variant === "half" ? center / 1.1 : center / 0.82}
              dominantBaseline="auto"
              textAnchor="middle"
              fill={"var(--clr-text-secondary)"}
              fontSize="var(--fs-small)"
            >
              {productivityLabel}
            </text>
          </RenderWhen>
        </RenderWhen>
      </svg>
    </div>
  );
};

CircularProgress.propTypes = {
  size: PropTypes.number,
  progress: PropTypes.number,
  trackWidth: PropTypes.number,
  trackColor: PropTypes.string,
  indicatorWidth: PropTypes.number,
  indicatorColor: PropTypes.string,
  indicatorCap: PropTypes.oneOf(["round", "butt", "square"]),
  labelColor: PropTypes.string,
  labelSize: PropTypes.string,
  hideLabel: PropTypes.bool,
  variant: PropTypes.oneOf(["full", "half"]),
  system: PropTypes.oneOf(["metric", "percentage"]),
};
