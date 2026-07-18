import { ChangePasswordCard } from "./_components/ChangePasswordCard";
import { LogoutButton } from "./_components/LogoutButton";
import { PersonalInfoCard } from "./_components/PersonalInfoCard";
import { PreferencesCard } from "./_components/PreferencesCard";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-5 p-4">
      <div>
        <h1 className="headline-lg-mobile text-on-surface">
          Profile & Settings
        </h1>
        <p className="body-md text-on-surface-variant">
          Manage your account details and app preferences
        </p>
      </div>

      <PersonalInfoCard />
      <ChangePasswordCard />
      <PreferencesCard />
      <LogoutButton />
    </div>
  );
}
