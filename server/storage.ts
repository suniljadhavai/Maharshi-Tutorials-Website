import { db } from "./db";
import {
  contactMessages,
  testimonials,
  students,
  type InsertContactMessage,
  type ContactMessage,
  type Testimonial,
  type Student,
  type InsertStudent,
  type InsertTestimonial
} from "@shared/schema";

export interface IStorage {
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getTestimonials(): Promise<Testimonial[]>;
  getStudents(): Promise<Student[]>;
  // Seeding helpers
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  createStudent(student: InsertStudent): Promise<Student>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db
      .insert(contactMessages)
      .values(message)
      .returning();
    return newMessage;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials);
  }

  async getStudents(): Promise<Student[]> {
    return await db.select().from(students);
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db
      .insert(testimonials)
      .values(testimonial)
      .returning();
    return newTestimonial;
  }

  async createStudent(student: InsertStudent): Promise<Student> {
    const [newStudent] = await db
      .insert(students)
      .values(student)
      .returning();
    return newStudent;
  }
}

export const storage = new DatabaseStorage();
