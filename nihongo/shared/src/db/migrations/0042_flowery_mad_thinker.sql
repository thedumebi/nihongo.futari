-- A streak goal (3, 7 or 14 days) the learner commits to on the streak page,
-- or null when they have not set one. Nullable: nobody has one until they choose.
ALTER TABLE "learner"."user_settings" ADD COLUMN "streak_goal" smallint;