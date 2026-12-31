/**
 * frontend-config.js
 * The ONLY place where the backend URL is written. Shared by index.html and dashboard.html.
 *
 * Replace the value below with your Apps Script Web App URL
 * (Apps Script > Deploy > Manage deployments > Web app URL, ends with /exec).
 *
 * This URL is public by nature. Never put OWNER_ACCESS_KEY, SIGNING_SECRET or
 * SPREADSHEET_ID in any frontend file.
 */
window.LOC_CONFIG = Object.freeze({
  API_URL: 'https://script.google.com/macros/s/AKfycbwPkCti-NLC8wB2k8dfmXPeiQyB5JhlQvDAG2pYk05FFGl6HUyog4hvRbeYpX98wtbd/exec'
});
