export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Restaurant = {
  id: string;
  name: string;
  legal_name: string | null;
  phone: string | null;
  email: string | null;
  address: string | null;
  currency: string | null;
  timezone: string | null;
  logo_url: string | null;
  created_at: string;
  updated_at: string | null;
};

export type Branch = {
  id: string;
  restaurant_id: string;
  name: string;
  location: string | null;
  address: string | null;
  phone: string | null;
  status: string;
  is_active: boolean | null;
  created_at: string;
  updated_at: string | null;
};

export type Role = {
  id: string;
  name: string;
  display_name: string;
  description: string | null;
  created_at: string;
};

export type Profile = {
  id: string;
  restaurant_id: string | null;
  branch_id: string | null;
  role_id: string | null;
  full_name: string | null;
  phone: string | null;
  status: string | null;
  created_at: string;
  updated_at: string | null;
};

export type Staff = {
  id: string;
  restaurant_id: string;
  branch_id: string | null;
  profile_id: string | null;
  full_name: string;
  phone: string | null;
  position: string | null;
  employment_status: string;
  start_date: string | null;
  salary: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string | null;
};

export type AuditLog = {
  id: string;
  restaurant_id: string;
  user_id: string | null;
  action: string;
  entity_type: string | null;
  entity_id: string | null;
  description: string | null;
  metadata: Json | null;
  created_at: string;
};

type TableDefinition<Row, Insert = Partial<Row>, Update = Partial<Row>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      restaurants: TableDefinition<Restaurant>;
      branches: TableDefinition<Branch>;
      roles: TableDefinition<Role>;
      profiles: TableDefinition<Profile>;
      staff: TableDefinition<Staff>;
      audit_logs: TableDefinition<AuditLog>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
