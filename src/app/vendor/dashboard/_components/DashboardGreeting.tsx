export function DashboardGreeting() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <h1 className="headline-lg-mobile text-on-surface">
        Welcome back, Rohan
      </h1>
      <p className="body-md text-on-surface-variant">{today}</p>
    </div>
  );
}
