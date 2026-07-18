// Staff routes reuse the shared page implementations living in the vendor
// module tree — role-specific behavior inside them (hidden cards, read-only
// lists) is driven by useRole(), and role-appropriate links come from
// getCommonRoutesForRole().
export { default } from "@/app/vendor/dashboard/page";
