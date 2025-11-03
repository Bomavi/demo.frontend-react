export type TasksSearchType = {
  q?: string;
  size?: number;
  page?: number;
};

export type TaskSchema = {
  _id: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  updateInProgress?: boolean;
  deleteInProgress?: boolean;
};

export type TaskCreateSchema = {
  description: string;
  completed: boolean;
};

export type TaskUpdateSchema = {
  id: string;
  description: string;
  completed: boolean;
};
