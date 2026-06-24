import type { Restaurant } from "@/types/database";
import { updateRestaurantProfileAction } from "@/services/restaurant-service";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Textarea } from "@/components/ui/input";

export function RestaurantProfileForm({ restaurant }: { restaurant: Restaurant }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-slate-100 bg-white">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Restaurant profile</CardTitle>
            <CardDescription>
              Owner/Admin can maintain the business identity used across FoodHub OS.
            </CardDescription>
          </div>
          <div className="rounded-full border border-gold-200 bg-gold-50 px-3 py-1 text-xs font-extrabold text-gold-800">
            Owner editable
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <form action={updateRestaurantProfileAction} className="grid gap-6">
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Restaurant name">
              <Input name="name" defaultValue={restaurant.name} required placeholder="FoodHub OS Restaurant" />
            </Field>
            <Field label="Legal name">
              <Input name="legal_name" defaultValue={restaurant.legal_name ?? ""} placeholder="Registered business name" />
            </Field>
            <Field label="Phone">
              <Input name="phone" defaultValue={restaurant.phone ?? ""} placeholder="+234..." />
            </Field>
            <Field label="Email">
              <Input name="email" type="email" defaultValue={restaurant.email ?? ""} placeholder="ops@restaurant.com" />
            </Field>
            <Field label="Currency">
              <Input name="currency" defaultValue={restaurant.currency ?? "NGN"} placeholder="NGN" />
            </Field>
            <Field label="Timezone">
              <Input name="timezone" defaultValue={restaurant.timezone ?? "Africa/Lagos"} placeholder="Africa/Lagos" />
            </Field>
            <Field label="Logo URL placeholder" hint="Optional for Sprint 1. Uploads can come in a later sprint.">
              <Input name="logo_url" defaultValue={restaurant.logo_url ?? ""} placeholder="https://..." />
            </Field>
          </div>

          <Field label="Address">
            <Textarea name="address" defaultValue={restaurant.address ?? ""} placeholder="Branch or head office address" />
          </Field>

          <div className="flex justify-end">
            <Button type="submit">Save restaurant profile</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
