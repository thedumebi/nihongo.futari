-- When the streak goal was chosen: only a goal reached on or after that day
-- earns its XP, so choosing 3 days on a 14-day streak pays nothing.
ALTER TABLE "learner"."user_settings" ADD COLUMN "streak_goal_set_at" timestamp;