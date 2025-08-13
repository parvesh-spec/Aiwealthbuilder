import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create registration
  app.post("/api/registrations", async (req, res) => {
    try {
      const validatedData = insertRegistrationSchema.parse(req.body);
      const registration = await storage.createRegistration(validatedData);
      res.json(registration);
    } catch (error: any) {
      res.status(400).json({ message: "Invalid registration data: " + error.message });
    }
  });

  // Get registration stats
  app.get("/api/stats", async (req, res) => {
    try {
      const totalRegistrations = await storage.getRegistrationCount();
      const recentRegistrations = await storage.getRecentRegistrations(5);
      
      res.json({
        totalRegistrations,
        recentRegistrations: recentRegistrations.map(reg => ({
          fullName: reg.fullName,
          registeredAt: reg.registeredAt,
        })),
        seatsLeft: Math.max(500 - totalRegistrations, 0), // Total capacity of 500
      });
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching stats: " + error.message });
    }
  });

  // Simple registration completion route (payment gateway will be added later)
  app.post("/api/complete-registration", async (req, res) => {
    try {
      const { registrationId } = req.body;
      
      if (!registrationId) {
        return res.status(400).json({ message: "Registration ID is required" });
      }

      // For now, mark as completed (payment gateway will be integrated later)
      const updatedRegistration = await storage.updateRegistrationPaymentStatus(
        registrationId,
        "completed",
        "pending_payment_gateway"
      );

      res.json({ 
        success: true, 
        message: "Registration completed successfully",
        registration: updatedRegistration 
      });
    } catch (error: any) {
      res.status(500).json({ message: "Error completing registration: " + error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
