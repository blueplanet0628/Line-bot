export interface User {
    [x: string]: any;
    _id: string;
    userName: string;
    companyName: string;
    email: string;
    password: string;
    accessToken: string;
    status: string;
    stores: string[];
    role: string;
    phone: string;
    profilePicture: string;
    recoveryPasscode: string;
    store: string;
    storeCount: number;
    planId: string;
    createdAt: string;
    lastActiveAt: string; 
    updatedDate: string;
}
export interface ILoginForm {
    email: string;
    password: string;
}
  
export interface IForgotPasswordForm {
    email: string;
}
  