import CircularProgress from "@mui/material/CircularProgress";

export default function CircularIndeterminate() {
  return (
    <div className="flex flex-col gap-1 justify-center items-center">
      <CircularProgress aria-label="Loading…" />
      <p>Logging in...</p>
    </div>
  );
}
