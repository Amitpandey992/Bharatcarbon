export interface GenericResponse<T> {
  status: string;
  message: string;
  data: T;
}

export interface LoginResponse {
  access_token: string;
  institute: string;
}

export interface InstituteResponse {
  institutionName: string;
  institutionType: string;
  officialEmailId: string;
  mobileNumber: string;
  branchName: string;
  branchCode: string;
  address: string;
  password: string;
  role_id: number;
  isDeleted: boolean;
  isActive: boolean;
  deletedOn: null;
  year: string;
  _id: string;
}
// class interface
export interface CreateClassStructureRequest {
  class: number;
  section: string;
  classTeacherFirstName: string;
  classTeacherLastName: string;
  classTeacherEmail: string;
  classTeacherMobileNumber: string;
  year: string;
  // studentManagement: boolean;
  // studentOverview: boolean;
  schoolId: string;
}

export interface ClassBySectionType {
  _id: string;
  class: number;
  sections: string[];
}

export interface departmentType {
  _id: string;
  departmentName: string;
}

export interface ClassTeacherData {
  _id: string;
  class: number;
  section: string;
  classTeacherFirstName: string;
  classTeacherLastName: string;
  classTeacherEmail: string;
  classTeacherMobileNumber: string;
  year: string;
  studentManagement: boolean;
  studentOverview: boolean;
  schoolId: string;
}

export interface ClassStructureResponse extends Array<ClassTeacherData> {}

export interface UpdateSchoolInfoType {
  id: string;
  branchName: string;
  branchCode: string;
  address: string;
  password: string;
}

export interface updateClassTeacher {
  schoolId: string;
  class: number;
  section: string;
  year: string;
  classTeacherFirstName: string;
  classTeacherLastName: string;
  classTeacherEmail: string;
  classTeacherMobileNumber: string;
}

// department interface
export interface updateDepartmentInfoType {
  id: string;
  branchName: string;
  branchCode: string;
  address: string;
  password: string;
}

export interface studentType {
  firstName: string;
  lastName: string;
  _id: string;
  email: string;
  mobileNumber: string;
  isNew?: boolean;
  year?: string;
  class?: number;
  section?: string;
  departmentName?: string;
  schoolCollegeId: string;
}

export interface studentPayloadType {
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  year?: string;
  class?: number;
  section?: string;
  departmentName?: string;
  schoolCollegeId: string;
}

export interface updateCreateStudentType {
  status: string;
  message: string;
  data: studentType;
}

export interface studentResponseType {
  status: string;
  message: string;
  data: studentType[];
}
