# A Recipe's Regions are derived from its Ingredients, not tagged

Visitors pick a Region (India, Europe, Russia) to see only Recipes that are easy to make there. Rather than tagging each Recipe with Regions by hand, each Ingredient in the shared list records where it is easy to get, and a Recipe may give per-Region Substitutes; a Recipe suits a Region when every Ingredient, or its Substitute, is available there. Hand tags drift every time a Recipe is edited; deriving them means marking jaggery "India only" immediately reveals which Recipes need a Substitute elsewhere.

## Consequences

- One Recipe covers all Regions through Substitutes; a separate Recipe is written only when the dish itself changes.
- Every Ingredient must carry availability data, so adding a new Ingredient is slightly more work.
