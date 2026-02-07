import { createBrowserRouter, Navigate } from "react-router-dom";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { AuthLayout } from "@/layouts/auth-layout";

// Lazy load pages for code splitting
import { LandingPage } from "@/pages/landing";
import { LoginPage } from "@/pages/auth/login";
import { SignupPage } from "@/pages/auth/signup";
import { PasswordResetPage } from "@/pages/auth/password-reset";
import { EmailVerificationPage } from "@/pages/auth/email-verification";
import { DashboardOverview } from "@/pages/dashboard/overview";
import { DashboardProjects } from "@/pages/dashboard/projects";
import { BoardPage } from "@/pages/board";
import { SettingsPage } from "@/pages/settings";
import { TemplatesPage } from "@/pages/templates";
import { ImportExportPage } from "@/pages/import-export";
import { AboutPage } from "@/pages/about";
import { AdminDashboard } from "@/pages/admin";
import { UserProfilePage } from "@/pages/profile";
import { CheckoutPage } from "@/pages/checkout";
import { BillingHistoryPage } from "@/pages/billing-history";
import { PrivacyPolicyPage } from "@/pages/legal/privacy";
import { TermsPage } from "@/pages/legal/terms";
import { NotFoundPage } from "@/pages/not-found";
import { ServerErrorPage } from "@/pages/server-error";

export const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
      { path: "password-reset", element: <PasswordResetPage /> },
      { path: "verify-email", element: <EmailVerificationPage /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardOverview /> },
      { path: "projects", element: <DashboardProjects /> },
      { path: "projects/new", element: <DashboardProjects /> },
      { path: "analytics", element: <DashboardOverview /> },
      { path: "settings", element: <SettingsPage /> },
      { path: "users", element: <AdminDashboard /> },
      { path: "billing", element: <BillingHistoryPage /> },
    ],
  },
  { path: "/board/:boardId", element: <BoardPage /> },
  { path: "/templates", element: <TemplatesPage /> },
  { path: "/import-export", element: <ImportExportPage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/admin", element: <AdminDashboard /> },
  { path: "/profile", element: <UserProfilePage /> },
  { path: "/checkout", element: <CheckoutPage /> },
  { path: "/transactions", element: <BillingHistoryPage /> },
  { path: "/privacy", element: <PrivacyPolicyPage /> },
  { path: "/terms", element: <TermsPage /> },
  { path: "/404", element: <NotFoundPage /> },
  { path: "/500", element: <ServerErrorPage /> },
  { path: "*", element: <Navigate to="/404" replace /> },
]);
