import type { Document, ObjectId } from "mongoose";

export interface IAuthToken {
  userId: ObjectId;
  token: string;
  expiresAt: number;
}

export interface IAuthTokenModel extends IAuthToken, Document {
  createdAt: Date;
  updatedAt: Date;

  // Methods
  isExpired(): Promise<boolean>;
}
