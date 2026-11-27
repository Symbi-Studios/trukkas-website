// Trucking companies sign up and work on the web dashboard, not the mobile app.
// Set NEXT_PUBLIC_COMPANY_DASHBOARD_URL to point the site at a different deployment.
export const companyDashboardUrl = (
  process.env.NEXT_PUBLIC_COMPANY_DASHBOARD_URL ?? 'https://trukkas-company-design.vercel.app'
).replace(/\/$/, '')

export const companySignupUrl = `${companyDashboardUrl}/signup`
export const companyLoginUrl = `${companyDashboardUrl}/login`
