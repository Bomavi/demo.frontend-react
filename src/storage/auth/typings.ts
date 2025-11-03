export type UserSchema = {
  _id: string;
  username: string;
  language: string;
  createdAt: string;
  updatedAt: string;
};

export type UserLoginSchema = {
  username?: string;
  password?: string;
  isGuest?: boolean;
};

export type UserRegistrationSchema = {
  username: string;
  password: string;
};
