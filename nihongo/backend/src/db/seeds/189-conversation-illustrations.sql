-- A drawing of its own for every conversation that had none.
--
-- 29 conversations (konbini, supermarket, restaurant, station and services)
-- had no image_url, so each fell back to its unit's scene and a run of them
-- showed the same counter. Each now has a drawing of its own moment, uploaded
-- to the bucket under images/dialogues/<code>.svg, named by dialogues.code as
-- the rest are (see .claude/rules/media.md).
--
-- The code list is literal because which drawings exist lives in the bucket,
-- not in SQL. Only rows with no image yet are touched, so a drawing set by
-- hand is never overwritten, and a second run reports UPDATE 0.
UPDATE dialogues
SET image_url = '/images/dialogues/' || code || '.svg',
    updated_at = now()
WHERE image_url IS NULL
  AND code IN (
    'allergy-and-changes',
    'cafe-counter',
    'during-meal-lastorder',
    'famiresu-entry-wait',
    'famiresu-order-button',
    'fast-food-set',
    'izakaya-first-drinks',
    'konbini-bento-cash',
    'konbini-credit-card',
    'konbini-hot-cold-bags',
    'konbini-paypay',
    'konbini-rush-hour',
    'konbini-suica',
    'konbini-zandaka-busoku',
    'paying-till-split',
    'ramen-ticket-counter',
    'services-bank-passbook',
    'services-pharmacy-prescription',
    'services-post-parcel',
    'services-takkyubin',
    'station-ic-charge',
    'station-line-suspended',
    'station-lost-property',
    'station-platform-type',
    'station-ticket-reserved',
    'supermarket-app-seisanki',
    'supermarket-self-checkout',
    'supermarket-standard',
    'teishoku-set-meal'
  );
