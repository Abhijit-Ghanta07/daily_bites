/**
 * Role-based route map, mirroring the src/app folder structure: routes are
 * grouped by role first (vendor/admin/staff), then module. AUTH is shared —
 * every role logs in through the same screen.
 */
export const ROUTES = {
  ROOT: "/",

  AUTH: {
    LOGIN: "/login",
  },

  LEGAL: {
    TERMS: "/terms",
    PRIVACY: "/privacy",
    SUPPORT: "/support",
    SAFETY: "/safety",
  },

  VENDOR: {
    DASHBOARD: "/vendor/dashboard",
    CUSTOMERS: "/vendor/customers",
    CUSTOMER_ADD: "/vendor/customers/add",
    CUSTOMER_DETAILS: (id: string) => `/vendor/customers/${id}`,
    CUSTOMER_EDIT: (id: string) => `/vendor/customers/${id}/edit`,
    DELIVERIES: "/vendor/deliveries",
    DELIVERY_HISTORY: "/vendor/deliveries/history",
    DELIVERY_DETAILS: (id: string) => `/vendor/deliveries/${id}`,
    EXTRA_MEAL_ADD: "/vendor/deliveries/extra",
    INVOICES: "/vendor/invoices",
    INVOICE_ADD: "/vendor/invoices/add",
    INVOICE_DETAILS: (id: string) => `/vendor/invoices/${id}`,
    INVOICE_EDIT: (id: string) => `/vendor/invoices/${id}/edit`,
    ANALYTICS: "/vendor/analytics",
    PROFILE: "/vendor/profile",
    SETTINGS: "/vendor/settings",
    MEAL_PLANS: "/vendor/meal-plans",
    MEAL_PLAN_ADD: "/vendor/meal-plans/add",
    MEAL_PLAN_DETAILS: (id: string) => `/vendor/meal-plans/${id}`,
    MEAL_PLAN_EDIT: (id: string) => `/vendor/meal-plans/${id}/edit`,
  },

  ADMIN: {
    USERS: "/admin/users",
    USER_ADD: "/admin/users/add",
    USER_EDIT: (id: string) => `/admin/users/${id}/edit`,
  },

  STAFF: {
    DASHBOARD: "/staff/dashboard",
    CUSTOMERS: "/staff/customers",
    DELIVERIES: "/staff/deliveries",
    DELIVERY_HISTORY: "/staff/deliveries/history",
    PROFILE: "/staff/profile",
  },
} as const;
