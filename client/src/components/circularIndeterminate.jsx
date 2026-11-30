import CircularProgress from "@mui/material/CircularProgress";

export default function CircularIndeterminate() {
  return (
    <div className="flex justify-center">
      <CircularProgress aria-label="Loading…" />
    </div>
  );
}
