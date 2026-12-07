-- Only the goals the streak page offers can be stored, so a bad client value
-- is refused by the database rather than trusted by the page.
ALTER TABLE "learner"."user_settings" ADD CONSTRAINT "user_settings_streak_goal_offered" CHECK ("learner"."user_settings"."streak_goal" is null or "learner"."user_settings"."streak_goal" in (3, 7, 14));