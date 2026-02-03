import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const input = api.contact.submit.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.get(api.testimonials.list.path, async (req, res) => {
    const testimonials = await storage.getTestimonials();
    res.json(testimonials);
  });

  app.get(api.students.list.path, async (req, res) => {
    const students = await storage.getStudents();
    res.json(students);
  });

  // Seed data if empty
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingStudents = await storage.getStudents();
  if (existingStudents.length === 0) {
    // Seed Students
    await storage.createStudent({
      name: "Aditya",
      exam: "MH-CET",
      score: "99.90 Percentile",
      isHighlight: true
    });
    await storage.createStudent({
      name: "Aabhran",
      exam: "NEET",
      score: "113 All India Rank",
      isHighlight: true
    });
    await storage.createStudent({
      name: "Souvik",
      exam: "JEE",
      score: "95.00 Percentile",
      isHighlight: true
    });
  }

  const existingTestimonials = await storage.getTestimonials();
  if (existingTestimonials.length === 0) {
    // Seed Testimonials
    await storage.createTestimonial({
      name: "Priya Sharma",
      role: "Student",
      content: "Teachers are very good and experienced and I really enjoyed studies.",
      rating: 5
    });
    await storage.createTestimonial({
      name: "Rajesh Patil",
      role: "Parent",
      content: "My child has had a wonderful experience; teachers are knowledgeable, supportive, and enthusiastic.",
      rating: 5
    });
    await storage.createTestimonial({
      name: "Amit Desai",
      role: "Student",
      content: "They are not just instructors but mentors who guide and inspire students every day.",
      rating: 5
    });
  }
}
