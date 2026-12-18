# Vetan Payroll

[Open Vetan Payroll](https://dhruvsharma-123.github.io/vetan-payroll/)

Vetan is a single-device payroll tool for monthly salaries, leave, payslips and draft PF and ESIC files in India. The opening company uses fictional demo data.

## Install on a computer

1. Open the link above in a regular Chrome or Edge window while online.
2. Click **Install app** and confirm in the browser. You can also use the install icon in the address bar.
3. Wait for **Offline ready** at the bottom of the sidebar. Open Vetan Payroll from your app list and check it once before disconnecting.
4. Choose **Set up company** to start fresh, or restore a backup.

## Transfer an existing company

In the original app select **Backup & restore → Download backup**. Transfer that JSON file privately. In the installed app select **Backup & restore → Choose backup → Restore as copy**. Repeat for each company. Check the totals before you retire the old copy.

Records stay in this browser profile and do not sync. Local data and JSON backups are unencrypted. Use a protected device, a trusted browser profile and protected storage. Keep regular backups. Clearing site data or uninstalling with data removal can erase records. Never upload payroll records, identifiers, exports or backups to this repository.

## Review before use

Verify statutory wages, coverage, rates, minimum wages, tax and exceptions for your location and payroll period. PT and TDS are entered manually. Bonus and gratuity are estimates. Validate the ECR draft and transfer ESIC data to the current official template before filing. The app does not submit returns or issue payments.

## Hosting

Serve the files together from an HTTPS directory. The manifest and service worker use relative paths. Only static application files are placed in the offline cache. For a new build, change the cache version in sw.js. Close all app windows after an update and reopen to use the new version. Icon license notices for Lucide and Feather are included in index.html.
