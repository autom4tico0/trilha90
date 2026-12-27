import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const progress = sqliteTable("progress", {
  owner: text("owner").primaryKey(),
  data: text("data").notNull(),
  version: integer("version").notNull()
});
