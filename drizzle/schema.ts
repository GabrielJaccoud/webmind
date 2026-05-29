import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const analyses = mysqlTable("analyses", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  url: text("url").notNull(),
  siteName: varchar("siteName", { length: 255 }),
  screenshotUrl: text("screenshotUrl"),
  status: mysqlEnum("status", ["pending", "processing", "completed", "failed"]).default("pending").notNull(),

  // Design Bible sections (stored as JSON strings)
  designStyle: text("designStyle"),       // e.g. "Luxury Premium", "Minimalist Futuristic"
  emotionalTone: text("emotionalTone"),   // JSON: { label, description, keywords[] }
  colors: text("colors"),                 // JSON: ColorPalette[]
  typography: text("typography"),         // JSON: TypographySystem
  motionSystem: text("motionSystem"),     // JSON: MotionSystem
  uxPatterns: text("uxPatterns"),         // JSON: UXPatterns

  // Tech detection
  frameworks: text("frameworks"),         // JSON: string[]
  libraries: text("libraries"),           // JSON: string[]
  infrastructure: text("infrastructure"), // JSON: string[]

  // AI Mode outputs
  aiPrompts: text("aiPrompts"),           // JSON: AIPrompt[]
  codeSnippets: text("codeSnippets"),     // JSON: CodeSnippet[]

  // Dev Human Mode outputs
  devTutorial: text("devTutorial"),       // JSON: DevTutorialStep[]

  // Raw analysis summary
  summary: text("summary"),

  // Bible Composer outputs
  narrative: text("narrative"),         // editorial narrative text
  pitch: text("pitch"),                  // JSON: string[] (3 pitch lines)

  // Agent execution timeline (JSON: AgentReport[])
  agentReports: text("agentReports"),

  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = typeof analyses.$inferInsert;

export const shareTokens = mysqlTable("share_tokens", {
  id: int("id").autoincrement().primaryKey(),
  analysisId: int("analysisId").notNull(),
  token: varchar("token", { length: 64 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ShareToken = typeof shareTokens.$inferSelect;
export type InsertShareToken = typeof shareTokens.$inferInsert;
