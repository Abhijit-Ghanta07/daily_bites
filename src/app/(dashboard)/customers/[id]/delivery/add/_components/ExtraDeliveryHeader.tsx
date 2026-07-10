type ExtraDeliveryHeaderProps = {
  customerName: string;
};

export function ExtraDeliveryHeader({ customerName }: ExtraDeliveryHeaderProps) {
  return (
    <div>
      <h1 className="headline-lg-mobile text-on-surface">
        Add Extra Delivery
      </h1>
      <p className="body-md text-on-surface-variant">For {customerName}</p>
    </div>
  );
}
