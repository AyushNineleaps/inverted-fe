export interface Employee {
  firstName: string;
  lastName: string;
  midName: string;
  dateOfBirth: Date;
  dateOfJoining: Date;
  phoneNumber: string;
  gender: string;
  companyId: string;
  companyEmail: string;
  personalEmail: string;
  primarySkill: number;
  expertiseLevel: number;
  experience: number;
  department: number;
  designation: number;
  links: links[];
}

export interface links {
  handleTitle: string;
  link: string;
}

export interface PrimarySkill {
  id: number;
  name: string;
}

export interface Department {
  id: number;
  name: string;
}

export interface Designation {
  id: number;
  name: string;
}
