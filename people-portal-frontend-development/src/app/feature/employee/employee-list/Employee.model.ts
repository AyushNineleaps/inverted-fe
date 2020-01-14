export interface EmployeeDetails{
    id: string;
    firstName: string;
    middleName: string;
    lastName: string;
    personalEmail: string;
    dateOfBirth: Date;
    gender: string;
    experience: number;
    companyId: string;
    phoneNumber: string;
    languages: string;
    companyEmail: string;
    workShift: string;
    permanentContactInfo: string;
    presentContactInfo: string;
    emergencyContact: string;
    departmentName: string;
    designationTitle: string;
    primarySkill: {
        id: number;
        name: string;
    };
    secondarySkill: string[];
}