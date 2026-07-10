type MealTypeDetailsHeaderProps = {
  mealType: string;
};

export function MealTypeDetailsHeader({ mealType }: MealTypeDetailsHeaderProps) {
  return (
    <div>
      <h1 className="headline-lg-mobile text-on-surface">{mealType}</h1>
      <p className="body-md text-on-surface-variant">
        Active subscribers and monthly revenue for {mealType.toLowerCase()}
      </p>
    </div>
  );
}
