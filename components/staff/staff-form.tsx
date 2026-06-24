import type { Branch, Profile, Role, Staff } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";

type StaffFormProps = {
  action: (formData: FormData) => void | Promise<void>;
  branches: Branch[];
  profiles: Profile[];
  roles: Role[];
  staff?: Staff;
  submitLabel: string;
};

export function StaffForm({ action, branches, profiles, roles, staff, submitLabel }: StaffFormProps) {
  const linkedProfile = profiles.find((profile) => profile.id === staff?.profile_id);

  return (
    <form action={action} className="grid gap-5">
      {staff ? <input type="hidden" name="staff_id" value={staff.id} /> : null}

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full name">
          <Input name="full_name" defaultValue={staff?.full_name ?? ""} required placeholder="Staff member name" />
        </Field>
        <Field label="Phone">
          <Input name="phone" defaultValue={staff?.phone ?? ""} placeholder="+234..." />
        </Field>
        <Field label="Position">
          <Input name="position" defaultValue={staff?.position ?? ""} placeholder="Chef, cashier, supervisor" />
        </Field>
        <Field label="Branch">
          <Select name="branch_id" defaultValue={staff?.branch_id ?? ""}>
            <option value="">No branch assigned</option>
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Employment status">
          <Select name="employment_status" defaultValue={staff?.employment_status ?? "active"}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="dismissed">Dismissed</option>
          </Select>
        </Field>
        <Field label="Start date">
          <Input name="start_date" type="date" defaultValue={staff?.start_date ?? ""} />
        </Field>
        <Field label="Salary" hint="Optional Sprint 1 reference value. Payroll comes later.">
          <Input name="salary" type="number" min="0" step="0.01" defaultValue={staff?.salary?.toString() ?? ""} placeholder="0.00" />
        </Field>
        <Field label="Login profile link" hint="Optional. Staff records do not require auth access.">
          <Select name="profile_id" defaultValue={staff?.profile_id ?? ""}>
            <option value="">Operational record only</option>
            {profiles.map((profile) => (
              <option key={profile.id} value={profile.id}>
                {profile.full_name ?? profile.id}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Role if profile is linked" hint="Only applied when a login profile is selected.">
          <Select name="role_id" defaultValue={linkedProfile?.role_id ?? ""}>
            <option value="">Keep current role</option>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.display_name}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field label="Notes">
        <Textarea name="notes" defaultValue={staff?.notes ?? ""} placeholder="Operational notes, station preferences, or setup reminders" />
      </Field>

      <div className="flex justify-end">
        <Button type="submit">{submitLabel}</Button>
      </div>
    </form>
  );
}
