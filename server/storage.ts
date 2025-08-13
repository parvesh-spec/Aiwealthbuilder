import { type User, type InsertUser, type Registration, type InsertRegistration } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getRegistration(id: string): Promise<Registration | undefined>;
  updateRegistrationPaymentStatus(id: string, paymentStatus: string, paymentIntentId?: string): Promise<Registration>;
  getRegistrationCount(): Promise<number>;
  getRecentRegistrations(limit: number): Promise<Registration[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private registrations: Map<string, Registration>;

  constructor() {
    this.users = new Map();
    this.registrations = new Map();
    
    // Add some initial registrations for social proof
    this.seedInitialData();
  }

  private async seedInitialData() {
    const sampleRegistrations = [
      { fullName: "Vikram Sharma", email: "vikram@example.com", phone: "+91-9876543210", profession: "Software Developer" },
      { fullName: "Sneha Patel", email: "sneha@example.com", phone: "+91-9876543211", profession: "Student" },
      { fullName: "Rajesh Kumar", email: "rajesh@example.com", phone: "+91-9876543212", profession: "Business Owner" },
      { fullName: "Kavita Singh", email: "kavita@example.com", phone: "+91-9876543213", profession: "Working Professional" },
    ];

    for (const reg of sampleRegistrations) {
      await this.createRegistration(reg);
    }
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = {
      ...insertRegistration,
      id,
      paymentStatus: "pending",
      paymentIntentId: null,
      registeredAt: new Date(),
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    return this.registrations.get(id);
  }

  async updateRegistrationPaymentStatus(
    id: string,
    paymentStatus: string,
    paymentIntentId?: string
  ): Promise<Registration> {
    const registration = this.registrations.get(id);
    if (!registration) {
      throw new Error("Registration not found");
    }
    
    const updatedRegistration = {
      ...registration,
      paymentStatus,
      paymentIntentId: paymentIntentId || registration.paymentIntentId,
    };
    
    this.registrations.set(id, updatedRegistration);
    return updatedRegistration;
  }

  async getRegistrationCount(): Promise<number> {
    return this.registrations.size;
  }

  async getRecentRegistrations(limit: number): Promise<Registration[]> {
    return Array.from(this.registrations.values())
      .sort((a, b) => (b.registeredAt?.getTime() || 0) - (a.registeredAt?.getTime() || 0))
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
