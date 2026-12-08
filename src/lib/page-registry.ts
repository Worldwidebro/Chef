/** Canonical Chef OS routes. Lifecycle: scaffolded means navigation and placeholders only. */
export type Portal = "Public" | "Home & personal" | "Recipes" | "Meal planning" | "Meal prep" | "Ingredients & pantry" | "Cookbooks & cooking" | "Nutrition & learning" | "Professional chef" | "Kitchen operations" | "Supplier" | "Administration" | "Account";
export type PageDefinition = { path: string; title: string; portal: Portal; status: "scaffolded" };
export const pages: PageDefinition[] = [
  {
    "path": "/",
    "title": "Chef OS",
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
    "path": "/pricing",
    "title": "Pricing",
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
    "path": "/contact",
    "title": "Contact",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/chefs",
    "title": "Chefs",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/chefs/[slug]",
    "title": "Slug",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace",
    "title": "Marketplace",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/meals",
    "title": "Meals",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/marketplace/cookbooks",
    "title": "Cookbooks",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/learn",
    "title": "Learn",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/learn/courses",
    "title": "Courses",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/login",
    "title": "Login",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/signup",
    "title": "Signup",
    "portal": "Public",
    "status": "scaffolded"
  },
  {
    "path": "/app",
    "title": "App",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/today",
    "title": "Today",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/calendar",
    "title": "Calendar",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/preferences",
    "title": "Preferences",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/activity",
    "title": "Activity",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/family",
    "title": "Family",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/family/members",
    "title": "Members",
    "portal": "Home & personal",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes",
    "title": "Recipes",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/new",
    "title": "New",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/import",
    "title": "Import",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/[id]",
    "title": "Id",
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
    "path": "/app/recipes/collections",
    "title": "Collections",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/testing",
    "title": "Testing",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/recipes/compare",
    "title": "Compare",
    "portal": "Recipes",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans",
    "title": "Meal Plans",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/daily",
    "title": "Daily",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/weekly",
    "title": "Weekly",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/monthly",
    "title": "Monthly",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/family",
    "title": "Family",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/budget",
    "title": "Budget",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/fitness",
    "title": "Fitness",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/events",
    "title": "Events",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-plans/generate",
    "title": "Generate",
    "portal": "Meal planning",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep",
    "title": "Meal Prep",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/schedule",
    "title": "Schedule",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/batches",
    "title": "Batches",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/tasks",
    "title": "Tasks",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/portions",
    "title": "Portions",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/containers",
    "title": "Containers",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/storage",
    "title": "Storage",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/meal-prep/reheating",
    "title": "Reheating",
    "portal": "Meal prep",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients",
    "title": "Ingredients",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/[id]",
    "title": "Id",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/substitutions",
    "title": "Substitutions",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/ingredients/seasonality",
    "title": "Seasonality",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry",
    "title": "Pantry",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/refrigerator",
    "title": "Refrigerator",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/freezer",
    "title": "Freezer",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/expiration",
    "title": "Expiration",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/pantry/waste",
    "title": "Waste",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping",
    "title": "Shopping",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/lists",
    "title": "Lists",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/stores",
    "title": "Stores",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/shopping/orders",
    "title": "Orders",
    "portal": "Ingredients & pantry",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks",
    "title": "Cookbooks",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/new",
    "title": "New",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]",
    "title": "Id",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/[id]/edit",
    "title": "Edit",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cookbooks/publish",
    "title": "Publish",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking",
    "title": "Cooking",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/guided",
    "title": "Guided",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/timers",
    "title": "Timers",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/techniques",
    "title": "Techniques",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/cooking/voice",
    "title": "Voice",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/assistant",
    "title": "Assistant",
    "portal": "Cookbooks & cooking",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition",
    "title": "Nutrition",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/goals",
    "title": "Goals",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/macros",
    "title": "Macros",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/nutrition/dietary",
    "title": "Dietary",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy",
    "title": "Academy",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/courses",
    "title": "Courses",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/skills",
    "title": "Skills",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/app/academy/assessments",
    "title": "Assessments",
    "portal": "Nutrition & learning",
    "status": "scaffolded"
  },
  {
    "path": "/chef",
    "title": "Chef",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/profile",
    "title": "Profile",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients",
    "title": "Clients",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/clients/[id]",
    "title": "Id",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/bookings",
    "title": "Bookings",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/services",
    "title": "Services",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus",
    "title": "Menus",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/menus/[id]",
    "title": "Id",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/catering",
    "title": "Catering",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/quotes",
    "title": "Quotes",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/contracts",
    "title": "Contracts",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/invoices",
    "title": "Invoices",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/availability",
    "title": "Availability",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/portfolio",
    "title": "Portfolio",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/chef/analytics",
    "title": "Analytics",
    "portal": "Professional chef",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen",
    "title": "Kitchen",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/production",
    "title": "Production",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/batches",
    "title": "Batches",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/recipes",
    "title": "Recipes",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/inventory",
    "title": "Inventory",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/purchasing",
    "title": "Purchasing",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/suppliers",
    "title": "Suppliers",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/stations",
    "title": "Stations",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/equipment",
    "title": "Equipment",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/staff",
    "title": "Staff",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/food-safety",
    "title": "Food Safety",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/temperature-logs",
    "title": "Temperature Logs",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/sanitation",
    "title": "Sanitation",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/waste",
    "title": "Waste",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/costing",
    "title": "Costing",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/kitchen/analytics",
    "title": "Analytics",
    "portal": "Kitchen operations",
    "status": "scaffolded"
  },
  {
    "path": "/supplier",
    "title": "Supplier",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/catalog",
    "title": "Catalog",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/products",
    "title": "Products",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/orders",
    "title": "Orders",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/fulfillment",
    "title": "Fulfillment",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/pricing",
    "title": "Pricing",
    "portal": "Supplier",
    "status": "scaffolded"
  },
  {
    "path": "/supplier/analytics",
    "title": "Analytics",
    "portal": "Supplier",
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
    "title": "Users",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/roles",
    "title": "Roles",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/permissions",
    "title": "Permissions",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/registries",
    "title": "Registries",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/taxonomy",
    "title": "Taxonomy",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/integrations",
    "title": "Integrations",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/audit-logs",
    "title": "Audit Logs",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/analytics",
    "title": "Analytics",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/moderation",
    "title": "Moderation",
    "portal": "Administration",
    "status": "scaffolded"
  },
  {
    "path": "/admin/settings",
    "title": "Settings",
    "portal": "Administration",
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
    "title": "Profile",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/security",
    "title": "Security",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/notifications",
    "title": "Notifications",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/billing",
    "title": "Billing",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/data-export",
    "title": "Data Export",
    "portal": "Account",
    "status": "scaffolded"
  },
  {
    "path": "/settings/privacy",
    "title": "Privacy",
    "portal": "Account",
    "status": "scaffolded"
  }
];
export const portals: Portal[] = ["Public","Home & personal","Recipes","Meal planning","Meal prep","Ingredients & pantry","Cookbooks & cooking","Nutrition & learning","Professional chef","Kitchen operations","Supplier","Administration","Account"];
export function matchesRoute(template: string, path: string): boolean { const normalize = (value: string) => value.replace(/\/$/, "") || "/"; const pattern = normalize(template).split("/"); const parts = normalize(path).split("/"); return pattern.length === parts.length && pattern.every((part,i)=>part.startsWith("[") && part.endsWith("]") ? Boolean(parts[i]) : part === parts[i]); }
export function resolvePage(path: string): PageDefinition | undefined { return pages.find(p => matchesRoute(p.path, path)); }
