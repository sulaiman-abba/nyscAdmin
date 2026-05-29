export type UserStatus = 'Active' | 'Suspended' | 'Pending';

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  cohort: string;
  status: UserStatus;
  registered: string;
}