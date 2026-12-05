export interface User {
  id: number;
  username: string;
  email: string;
  mobileNumber: string;
  roles: string[];                    
  mobileNumberVerified?: boolean;
  createdAt?: string | null;
  totalAuctionsCreated?: number;
  totalBidsPlaced?: number;
}