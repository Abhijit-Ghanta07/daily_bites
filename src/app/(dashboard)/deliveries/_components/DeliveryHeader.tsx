export function DeliveryHeader() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div>
      <h1 className="headline-lg-mobile text-on-surface">Deliveries</h1>
      <p className="body-md text-on-surface-variant">
        Manage your delivery schedule for today
      </p>
      <p className="body-sm mt-1 text-on-surface-variant">{today}</p>
    </div>
  );
}
