# BCM Salem Kohhran Website – V9

Complete replacement project based on V8. It includes the public website, PRZ prototype, Supabase-connected Admin dashboard, and the conventional Admin login route.

## Routes

- `/` – public homepage
- `/prz` – PRZ prototype
- `/admin/login` – Admin/Treasurer login
- `/admin` – dashboard (checks session and role)
- `/admin/prz-reports` – report UI prototype
- `/admin/prz-schedule` – schedule UI prototype

## Replace your current project

1. Stop the current dev server with `Ctrl + C`.
2. Keep a backup of your current project folder.
3. Extract this ZIP into a new folder, e.g. `bcm-salem-kohhran-v9`.
4. Open the extracted folder in VS Code.
5. Copy your existing `.env.local` into the new project root. Do not share its values.
6. Run:

   ```bash
   npm install
   npm run dev
   ```

7. Open `http://localhost:3000/admin/login`.

## Supabase configuration

The project expects these variables in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_publishable_or_anon_key
```

Use only the Supabase publishable/anon key in browser code. Never put `service_role` or `sb_secret` in a `NEXT_PUBLIC_` variable.

### Required SQL function

Before login can verify Admin/Treasurer roles, run `supabase/admin-login-role-function.sql` once in Supabase SQL Editor. It creates `get_current_admin_role()`, which returns only the signed-in user's own role.

### Important status

- Login uses Supabase email/password authentication.
- Dashboard checks the signed-in session and Admin/Treasurer role before loading the combined report view.
- No Admin or Treasurer account is created by this project.
- Create users and matching `public.admin_roles` records only when ready to enable accounts.
- Keep RLS enabled. Never solve permission errors by granting public access or disabling RLS.
- Test report calculations with sample records before using real contribution data.
- PDF export/printing is not implemented yet.

## PRZ report export and printing

The `/admin/prz-reports` page now loads the four combined report views from Supabase after checking the signed-in Admin/Treasurer role. It supports report type selection and Year, Month, Bialtu, and Family filters. Use **Print / Save as PDF** and choose **Save as PDF** in the browser's print dialog. This uses the browser's native PDF printer; it does not create a direct-download PDF file automatically.

The report page expects these views to exist and be readable by authenticated Admin/Treasurer users:
- `prz_combined_monthly_summary`
- `prz_combined_yearly_summary`
- `prz_combined_bial_summary`
- `prz_family_payment_history`

The report is limited to the first 5,000 rows returned by Supabase per selected view. For larger datasets, add server-side pagination before production use.
