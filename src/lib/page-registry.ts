export type Portal = "Public" | "Authentication" | "Personal" | "Recipes" | "Meal planning" | "Meal prep" | "Ingredients" | "Pantry" | "Shopping" | "Cookbooks" | "Cooking" | "Nutrition" | "Academy" | "Cuisines" | "AI assistant" | "Chef portal" | "Chef CRM" | "Booking and catering" | "Menus" | "Meal prep business" | "Kitchen" | "Finance" | "Procurement" | "Food safety" | "Workforce" | "Marketplace" | "Supplier" | "Community" | "Account" | "Administration" | "Developer and agents" | "Support and legal" | "Legacy routes";
export type PageDefinition = {path:string;title:string;portal:Portal;status:"scaffolded"};
export const pages: PageDefinition[] = [
  {
    "path": "/",
    "title": "Chef OS",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/about",
    "title": "About",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/features",
    "title": "Features",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/how-it-works",
    "title": "How It Works",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/pricing",
    "title": "Pricing",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/home-cooks",
    "title": "For Home Cooks",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/chefs",
    "title": "For Chefs",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/restaurants",
    "title": "For Restaurants",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/meal-prep",
    "title": "For Meal Prep",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/families",
    "title": "For Families",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/for/caterers",
    "title": "For Caterers",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/testimonials",
    "title": "Testimonials",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/faq",
    "title": "Faq",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/contact",
    "title": "Contact",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/blog",
    "title": "Blog",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/login",
    "title": "Login",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/signup",
    "title": "Signup",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/forgot-password",
    "title": "Forgot Password",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/reset-password",
    "title": "Reset Password",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/verify",
    "title": "Verify",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/mfa",
    "title": "Mfa",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/onboarding/role",
    "title": "Onboarding Role",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/onboarding/diet",
    "title": "Onboarding Diet",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/onboarding/skills",
    "title": "Onboarding Skills",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/onboarding/kitchen",
    "title": "Onboarding Kitchen",
    "portal": "Authentication",
    "status": "scaffolded"
  },
  {
    "path": "/app",
    "title": "App",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/today",
    "title": "App Today",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/calendar",
    "title": "App Calendar",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/activity",
    "title": "App Activity",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/favorites",
    "title": "App Favorites",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/recommendations",
    "title": "App Recommendations",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/goals",
    "title": "App Goals",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/family",
    "title": "App Family",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/family/members",
    "title": "Family Members",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/notifications",
    "title": "App Notifications",
    "portal": "Personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes",
    "title": "App Recipes",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/discover",
    "title": "Recipes Discover",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]",
    "title": "Recipes",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/new",
    "title": "Recipes New",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]/edit",
    "title": "Edit",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import/url",
    "title": "Import Url",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import/photo",
    "title": "Import Photo",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import/pdf",
    "title": "Import Pdf",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import/video",
    "title": "Import Video",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/generate",
    "title": "Recipes Generate",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/collections",
    "title": "Recipes Collections",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/categories",
    "title": "Recipes Categories",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/scaling",
    "title": "Recipes Scaling",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/compare",
    "title": "Recipes Compare",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]/versions",
    "title": "Versions",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/testing",
    "title": "Recipes Testing",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]/notes",
    "title": "Notes",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]/reviews",
    "title": "Reviews",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/trending",
    "title": "Recipes Trending",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/history",
    "title": "Recipes History",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans",
    "title": "App Meal Plans",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/daily",
    "title": "Meal Plans Daily",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/weekly",
    "title": "Meal Plans Weekly",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/monthly",
    "title": "Meal Plans Monthly",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/family",
    "title": "Meal Plans Family",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/budget",
    "title": "Meal Plans Budget",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/fitness",
    "title": "Meal Plans Fitness",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/weight-management",
    "title": "Meal Plans Weight Management",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/children",
    "title": "Meal Plans Children",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/events",
    "title": "Meal Plans Events",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/seasonal",
    "title": "Meal Plans Seasonal",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/leftovers",
    "title": "Meal Plans Leftovers",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/generate",
    "title": "Meal Plans Generate",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/templates",
    "title": "Meal Plans Templates",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/history",
    "title": "Meal Plans History",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep",
    "title": "App Meal Prep",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/schedule",
    "title": "Meal Prep Schedule",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/batches",
    "title": "Meal Prep Batches",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/batches/new",
    "title": "Batches New",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/tasks",
    "title": "Meal Prep Tasks",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/mise-en-place",
    "title": "Meal Prep Mise En Place",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/portions",
    "title": "Meal Prep Portions",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/containers",
    "title": "Meal Prep Containers",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/meals",
    "title": "Meal Prep Meals",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/freezer",
    "title": "Meal Prep Freezer",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/storage",
    "title": "Meal Prep Storage",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/reheating",
    "title": "Meal Prep Reheating",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/expiration",
    "title": "Meal Prep Expiration",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/templates",
    "title": "Meal Prep Templates",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/history",
    "title": "Meal Prep History",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients",
    "title": "App Ingredients",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/[id]",
    "title": "Ingredients",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/vegetables",
    "title": "Ingredients Vegetables",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/fruits",
    "title": "Ingredients Fruits",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/meat",
    "title": "Ingredients Meat",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/seafood",
    "title": "Ingredients Seafood",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/dairy",
    "title": "Ingredients Dairy",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/grains",
    "title": "Ingredients Grains",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/spices",
    "title": "Ingredients Spices",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/oils",
    "title": "Ingredients Oils",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/substitutions",
    "title": "Ingredients Substitutions",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/pairings",
    "title": "Ingredients Pairings",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/seasonality",
    "title": "Ingredients Seasonality",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/scan",
    "title": "Ingredients Scan",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/compare",
    "title": "Ingredients Compare",
    "portal": "Ingredients",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry",
    "title": "App Pantry",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/refrigerator",
    "title": "Pantry Refrigerator",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/freezer",
    "title": "Pantry Freezer",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/dry-storage",
    "title": "Pantry Dry Storage",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/spices",
    "title": "Pantry Spices",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/add",
    "title": "Pantry Add",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/scan",
    "title": "Pantry Scan",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/expiration",
    "title": "Pantry Expiration",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/low-stock",
    "title": "Pantry Low Stock",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/waste",
    "title": "Pantry Waste",
    "portal": "Pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping",
    "title": "App Shopping",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/lists",
    "title": "Shopping Lists",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/lists/new",
    "title": "Lists New",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/stores",
    "title": "Shopping Stores",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/compare",
    "title": "Shopping Compare",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/deals",
    "title": "Shopping Deals",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/cart",
    "title": "Shopping Cart",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/orders",
    "title": "Shopping Orders",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/receipts",
    "title": "Shopping Receipts",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/spending",
    "title": "Shopping Spending",
    "portal": "Shopping",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks",
    "title": "App Cookbooks",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/personal",
    "title": "Cookbooks Personal",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/family",
    "title": "Cookbooks Family",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/professional",
    "title": "Cookbooks Professional",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/purchased",
    "title": "Cookbooks Purchased",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/new",
    "title": "Cookbooks New",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]",
    "title": "Cookbooks",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]/edit",
    "title": "Edit",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]/chapters",
    "title": "Chapters",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]/design",
    "title": "Design",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]/collaborators",
    "title": "Collaborators",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/publish",
    "title": "Cookbooks Publish",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/export/pdf",
    "title": "Export Pdf",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/export/epub",
    "title": "Export Epub",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/analytics",
    "title": "Cookbooks Analytics",
    "portal": "Cookbooks",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking",
    "title": "App Cooking",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/guided",
    "title": "Cooking Guided",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/session/[id]",
    "title": "Session",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/voice",
    "title": "Cooking Voice",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/timers",
    "title": "Cooking Timers",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/temperatures",
    "title": "Cooking Temperatures",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/techniques",
    "title": "Cooking Techniques",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/conversions",
    "title": "Cooking Conversions",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/calculator",
    "title": "Cooking Calculator",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/equipment",
    "title": "Cooking Equipment",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/troubleshooting",
    "title": "Cooking Troubleshooting",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/plating",
    "title": "Cooking Plating",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/multitask",
    "title": "Cooking Multitask",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/journal",
    "title": "Cooking Journal",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/history",
    "title": "Cooking History",
    "portal": "Cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition",
    "title": "App Nutrition",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/calories",
    "title": "Nutrition Calories",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/macros",
    "title": "Nutrition Macros",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/micros",
    "title": "Nutrition Micros",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/protein",
    "title": "Nutrition Protein",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/hydration",
    "title": "Nutrition Hydration",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/dietary",
    "title": "Nutrition Dietary",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/allergies",
    "title": "Nutrition Allergies",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/restrictions",
    "title": "Nutrition Restrictions",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/goals",
    "title": "Nutrition Goals",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/journal",
    "title": "Nutrition Journal",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/reports",
    "title": "Nutrition Reports",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/programs",
    "title": "Nutrition Programs",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/compare",
    "title": "Nutrition Compare",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/sources",
    "title": "Nutrition Sources",
    "portal": "Nutrition",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy",
    "title": "App Academy",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/courses",
    "title": "Academy Courses",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/courses/[id]",
    "title": "Courses",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/lessons/[id]",
    "title": "Lessons",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/beginner",
    "title": "Academy Beginner",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/intermediate",
    "title": "Academy Intermediate",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/advanced",
    "title": "Academy Advanced",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/knife-skills",
    "title": "Academy Knife Skills",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/baking",
    "title": "Academy Baking",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/sauces",
    "title": "Academy Sauces",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/food-science",
    "title": "Academy Food Science",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/food-safety",
    "title": "Academy Food Safety",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/assessments",
    "title": "Academy Assessments",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/certificates",
    "title": "Academy Certificates",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/progress",
    "title": "Academy Progress",
    "portal": "Academy",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines",
    "title": "Cuisines",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/african",
    "title": "Cuisines African",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/american",
    "title": "Cuisines American",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/southern",
    "title": "Cuisines Southern",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/caribbean",
    "title": "Cuisines Caribbean",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/italian",
    "title": "Cuisines Italian",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/french",
    "title": "Cuisines French",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/mexican",
    "title": "Cuisines Mexican",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/chinese",
    "title": "Cuisines Chinese",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/japanese",
    "title": "Cuisines Japanese",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/korean",
    "title": "Cuisines Korean",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/indian",
    "title": "Cuisines Indian",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/mediterranean",
    "title": "Cuisines Mediterranean",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/middle-eastern",
    "title": "Cuisines Middle Eastern",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/cuisines/southeast-asian",
    "title": "Cuisines Southeast Asian",
    "portal": "Cuisines",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant",
    "title": "App Assistant",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/chat",
    "title": "Assistant Chat",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/voice",
    "title": "Assistant Voice",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/fridge",
    "title": "Assistant Fridge",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/ingredients",
    "title": "Assistant Ingredients",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/recipes",
    "title": "Assistant Recipes",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/planning",
    "title": "Assistant Planning",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/flavors",
    "title": "Assistant Flavors",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/knowledge",
    "title": "Assistant Knowledge",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant/history",
    "title": "Assistant History",
    "portal": "AI assistant",
    "status": "scaffolded"
  },
  {
    "path": "/chef",
    "title": "Chef",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/profile",
    "title": "Chef Profile",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/portfolio",
    "title": "Chef Portfolio",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/specialties",
    "title": "Chef Specialties",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/services",
    "title": "Chef Services",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/packages",
    "title": "Chef Packages",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/availability",
    "title": "Chef Availability",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/calendar",
    "title": "Chef Calendar",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/certifications",
    "title": "Chef Certifications",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/compliance",
    "title": "Chef Compliance",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/testimonials",
    "title": "Chef Testimonials",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/team",
    "title": "Chef Team",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/analytics",
    "title": "Chef Analytics",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/earnings",
    "title": "Chef Earnings",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/payouts",
    "title": "Chef Payouts",
    "portal": "Chef portal",
    "status": "scaffolded"
  },
  {
    "path": "/chef/crm",
    "title": "Chef Crm",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/leads",
    "title": "Chef Leads",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/pipeline",
    "title": "Chef Pipeline",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients",
    "title": "Chef Clients",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients/[id]",
    "title": "Clients",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients/[id]/dietary",
    "title": "Dietary",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients/[id]/meals",
    "title": "Meals",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/messages",
    "title": "Chef Messages",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/follow-ups",
    "title": "Chef Follow Ups",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/retention",
    "title": "Chef Retention",
    "portal": "Chef CRM",
    "status": "scaffolded"
  },
  {
    "path": "/chef/bookings",
    "title": "Chef Bookings",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/bookings/new",
    "title": "Bookings New",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/bookings/[id]",
    "title": "Bookings",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/private-dining",
    "title": "Chef Private Dining",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering",
    "title": "Chef Catering",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/events",
    "title": "Catering Events",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/menu",
    "title": "Catering Menu",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/guests",
    "title": "Catering Guests",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/production",
    "title": "Catering Production",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/staffing",
    "title": "Catering Staffing",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/rentals",
    "title": "Catering Rentals",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/logistics",
    "title": "Catering Logistics",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/quotes",
    "title": "Chef Quotes",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/contracts",
    "title": "Chef Contracts",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering/reports",
    "title": "Catering Reports",
    "portal": "Booking and catering",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus",
    "title": "Chef Menus",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/new",
    "title": "Menus New",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/[id]",
    "title": "Menus",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/templates",
    "title": "Menus Templates",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/seasonal",
    "title": "Menus Seasonal",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/tasting",
    "title": "Menus Tasting",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/pricing",
    "title": "Menus Pricing",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/profitability",
    "title": "Menus Profitability",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/publish",
    "title": "Menus Publish",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/analytics",
    "title": "Menus Analytics",
    "portal": "Menus",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep",
    "title": "Business Meal Prep",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/catalog",
    "title": "Meal Prep Catalog",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/menu",
    "title": "Meal Prep Menu",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/subscriptions",
    "title": "Meal Prep Subscriptions",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/orders",
    "title": "Meal Prep Orders",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/orders/[id]",
    "title": "Orders",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/forecast",
    "title": "Meal Prep Forecast",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/batches",
    "title": "Meal Prep Batches",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/packaging",
    "title": "Meal Prep Packaging",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/labels",
    "title": "Meal Prep Labels",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/pickup",
    "title": "Meal Prep Pickup",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/delivery",
    "title": "Meal Prep Delivery",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/retention",
    "title": "Meal Prep Retention",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/revenue",
    "title": "Meal Prep Revenue",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/business/meal-prep/profitability",
    "title": "Meal Prep Profitability",
    "portal": "Meal prep business",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen",
    "title": "Kitchen",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/locations",
    "title": "Kitchen Locations",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/production",
    "title": "Kitchen Production",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/stations",
    "title": "Kitchen Stations",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/display",
    "title": "Kitchen Display",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/batches",
    "title": "Kitchen Batches",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/recipes",
    "title": "Kitchen Recipes",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/equipment",
    "title": "Kitchen Equipment",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/maintenance",
    "title": "Kitchen Maintenance",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/opening",
    "title": "Kitchen Opening",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/closing",
    "title": "Kitchen Closing",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/handover",
    "title": "Kitchen Handover",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/schedule",
    "title": "Kitchen Schedule",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/capacity",
    "title": "Kitchen Capacity",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/analytics",
    "title": "Kitchen Analytics",
    "portal": "Kitchen",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance",
    "title": "Business Finance",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/recipes",
    "title": "Finance Recipes",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/ingredients",
    "title": "Finance Ingredients",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/portions",
    "title": "Finance Portions",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/yield",
    "title": "Finance Yield",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/labor",
    "title": "Finance Labor",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/expenses",
    "title": "Finance Expenses",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/invoices",
    "title": "Finance Invoices",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/profit-loss",
    "title": "Finance Profit Loss",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/business/finance/break-even",
    "title": "Finance Break Even",
    "portal": "Finance",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/procurement",
    "title": "Kitchen Procurement",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers",
    "title": "Kitchen Suppliers",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers/[id]",
    "title": "Suppliers",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers/compare",
    "title": "Suppliers Compare",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/purchasing/requests",
    "title": "Purchasing Requests",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/purchasing/orders",
    "title": "Purchasing Orders",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/receiving",
    "title": "Kitchen Receiving",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/inventory",
    "title": "Kitchen Inventory",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/inventory/transfers",
    "title": "Inventory Transfers",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/inventory/lots",
    "title": "Inventory Lots",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/traceability",
    "title": "Kitchen Traceability",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/reorder",
    "title": "Kitchen Reorder",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers/contracts",
    "title": "Suppliers Contracts",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers/farms",
    "title": "Suppliers Farms",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/procurement/analytics",
    "title": "Procurement Analytics",
    "portal": "Procurement",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety",
    "title": "Kitchen Food Safety",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/haccp",
    "title": "Food Safety Haccp",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/temperature-logs",
    "title": "Kitchen Temperature Logs",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/sanitation",
    "title": "Kitchen Sanitation",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/allergens",
    "title": "Food Safety Allergens",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/inspections",
    "title": "Food Safety Inspections",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/incidents",
    "title": "Food Safety Incidents",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/recalls",
    "title": "Food Safety Recalls",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/actions",
    "title": "Food Safety Actions",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety/documents",
    "title": "Food Safety Documents",
    "portal": "Food safety",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff",
    "title": "Kitchen Staff",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/employees",
    "title": "Staff Employees",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/employees/[id]",
    "title": "Employees",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/shifts",
    "title": "Staff Shifts",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/timekeeping",
    "title": "Staff Timekeeping",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/jobs",
    "title": "Staff Jobs",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/training",
    "title": "Staff Training",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/certifications",
    "title": "Staff Certifications",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/payroll",
    "title": "Staff Payroll",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff/analytics",
    "title": "Staff Analytics",
    "portal": "Workforce",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace",
    "title": "Marketplace",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/chefs",
    "title": "Marketplace Chefs",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/chefs/[id]",
    "title": "Chefs",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/meals",
    "title": "Marketplace Meals",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/subscriptions",
    "title": "Marketplace Subscriptions",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/cookbooks",
    "title": "Marketplace Cookbooks",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/cookbooks/[id]",
    "title": "Cookbooks",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/courses",
    "title": "Marketplace Courses",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/ingredients",
    "title": "Marketplace Ingredients",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/equipment",
    "title": "Marketplace Equipment",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/producers",
    "title": "Marketplace Producers",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/cart",
    "title": "Marketplace Cart",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/checkout",
    "title": "Marketplace Checkout",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/orders/[id]",
    "title": "Orders",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/reviews",
    "title": "Marketplace Reviews",
    "portal": "Marketplace",
    "status": "scaffolded"
  },
  {
    "path": "/supplier",
    "title": "Supplier",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/onboarding",
    "title": "Supplier Onboarding",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/catalog",
    "title": "Supplier Catalog",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/products/[id]",
    "title": "Products",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/pricing",
    "title": "Supplier Pricing",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/inventory",
    "title": "Supplier Inventory",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/orders",
    "title": "Supplier Orders",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/fulfillment",
    "title": "Supplier Fulfillment",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/payments",
    "title": "Supplier Payments",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/analytics",
    "title": "Supplier Analytics",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/community",
    "title": "Community",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/creators",
    "title": "Community Creators",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/creators/[id]",
    "title": "Creators",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/videos",
    "title": "Community Videos",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/live",
    "title": "Community Live",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/challenges",
    "title": "Community Challenges",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/forums",
    "title": "Community Forums",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/community/recipes",
    "title": "Community Recipes",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/creator/studio",
    "title": "Creator Studio",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/creator/earnings",
    "title": "Creator Earnings",
    "portal": "Community",
    "status": "scaffolded"
  },
  {
    "path": "/settings",
    "title": "Settings",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/profile",
    "title": "Settings Profile",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/security",
    "title": "Settings Security",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/preferences",
    "title": "Settings Preferences",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/notifications",
    "title": "Settings Notifications",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/subscription",
    "title": "Settings Subscription",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/billing",
    "title": "Settings Billing",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/devices",
    "title": "Settings Devices",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/privacy",
    "title": "Settings Privacy",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/data",
    "title": "Settings Data",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/admin",
    "title": "Admin",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/users",
    "title": "Admin Users",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/roles",
    "title": "Admin Roles",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/tenants",
    "title": "Admin Tenants",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/registries",
    "title": "Admin Registries",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/taxonomy",
    "title": "Admin Taxonomy",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/moderation",
    "title": "Admin Moderation",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/marketplace",
    "title": "Admin Marketplace",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/audit-logs",
    "title": "Admin Audit Logs",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/analytics",
    "title": "Admin Analytics",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/developers",
    "title": "Developers",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/developers/api",
    "title": "Developers Api",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/developers/keys",
    "title": "Developers Keys",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/developers/webhooks",
    "title": "Developers Webhooks",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/developers/integrations",
    "title": "Developers Integrations",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/admin/agents",
    "title": "Admin Agents",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/admin/agents/executions",
    "title": "Agents Executions",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/admin/workflows",
    "title": "Admin Workflows",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/admin/knowledge-graph",
    "title": "Admin Knowledge Graph",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/admin/system-health",
    "title": "Admin System Health",
    "portal": "Developer and agents",
    "status": "scaffolded"
  },
  {
    "path": "/support",
    "title": "Support",
    "portal": "Support and legal",
    "status": "scaffolded"
  },
  {
    "path": "/support/tickets",
    "title": "Support Tickets",
    "portal": "Support and legal",
    "status": "scaffolded"
  },
  {
    "path": "/legal/terms",
    "title": "Legal Terms",
    "portal": "Support and legal",
    "status": "scaffolded"
  },
  {
    "path": "/legal/privacy",
    "title": "Legal Privacy",
    "portal": "Support and legal",
    "status": "scaffolded"
  },
  {
    "path": "/legal/policies",
    "title": "Legal Policies",
    "portal": "Support and legal",
    "status": "scaffolded"
  },
  {
    "path": "/chefs",
    "title": "Chefs",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/chefs/[slug]",
    "title": "Slug",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/learn",
    "title": "Learn",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/learn/courses",
    "title": "Courses",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/app/preferences",
    "title": "Preferences",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import",
    "title": "Import",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/skills",
    "title": "Skills",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/chef/invoices",
    "title": "Invoices",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/purchasing",
    "title": "Purchasing",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/waste",
    "title": "Waste",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/costing",
    "title": "Costing",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/products",
    "title": "Products",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/admin/permissions",
    "title": "Permissions",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/admin/integrations",
    "title": "Integrations",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/admin/settings",
    "title": "Settings",
    "portal": "Legacy routes",
    "status": "scaffolded"
  },
  {
    "path": "/settings/data-export",
    "title": "Data Export",
    "portal": "Legacy routes",
    "status": "scaffolded"
  }
];
export const portals: Portal[] = ["Public","Authentication","Personal","Recipes","Meal planning","Meal prep","Ingredients","Pantry","Shopping","Cookbooks","Cooking","Nutrition","Academy","Cuisines","AI assistant","Chef portal","Chef CRM","Booking and catering","Menus","Meal prep business","Kitchen","Finance","Procurement","Food safety","Workforce","Marketplace","Supplier","Community","Account","Administration","Developer and agents","Support and legal","Legacy routes"];
export function matchesRoute(template:string,path:string):boolean {const a=template.split("/"),b=path.replace(/\/$/,"").split("/");return a.length===b.length&&a.every((v,i)=>v.startsWith("[")&&v.endsWith("]")?Boolean(b[i]):v===b[i]);}
export function resolvePage(path:string){return pages.find(p=>p.path===path)||pages.filter(p=>matchesRoute(p.path,path)).sort((a,b)=>(a.path.match(/\[/g)||[]).length-(b.path.match(/\[/g)||[]).length)[0];}
