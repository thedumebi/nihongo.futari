-- Weekly leagues, joined by studying: the first XP of a week puts a learner
-- into a group at their tier, ranked by that week's XP (summed from xp_events,
-- never stored as a running total). leagues_enabled lets a learner stay out,
-- since a league shows their name and XP to other learners.
CREATE TABLE "social"."league_memberships" (
	"user_id" text NOT NULL,
	"week_start" date NOT NULL,
	"tier" integer NOT NULL,
	"group_id" text NOT NULL,
	"joined_at" timestamp with time zone DEFAULT now() NOT NULL,
	"final_rank" integer,
	"final_xp" integer,
	CONSTRAINT "league_memberships_user_id_week_start_pk" PRIMARY KEY("user_id","week_start")
);
--> statement-breakpoint
ALTER TABLE "learner"."user_settings" ADD COLUMN "leagues_enabled" boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE "social"."league_memberships" ADD CONSTRAINT "league_memberships_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "auth"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "league_memberships_group_idx" ON "social"."league_memberships" USING btree ("group_id");--> statement-breakpoint
CREATE INDEX "league_memberships_week_tier_idx" ON "social"."league_memberships" USING btree ("week_start","tier");