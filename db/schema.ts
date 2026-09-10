import { sqliteTable, text, integer, index } from 'drizzle-orm/sqlite-core';
export const notes = sqliteTable('notes', {
  slug: text('slug').primaryKey(), payload: text('payload').notNull(),
  status: text('status').notNull().default('draft'), plannedDate: text('planned_date').notNull(),
  updatedAt: text('updated_at').notNull(),
}, (table) => [index('idx_notes_status_date').on(table.status, table.plannedDate)]);
export const submissions = sqliteTable('submissions', {
  id: text('id').primaryKey(), kind: text('kind').notNull(), name: text('name').notNull(),
  email: text('email').notNull(), interest: text('interest').notNull(), message: text('message').notNull(),
  consent: integer('consent').notNull(), publicationConsent: integer('publication_consent').notNull().default(0),
  status: text('status').notNull().default('new'), createdAt: text('created_at').notNull(),
}, (table) => [index('idx_submissions_status_created').on(table.status, table.createdAt)]);
export const subscribers = sqliteTable('subscribers', {
  email: text('email').primaryKey(), consentAt: text('consent_at').notNull(),
});
