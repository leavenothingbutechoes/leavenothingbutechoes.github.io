# LEAVE NOTHING BUT ECHOES — account integration
Full static GitHub Pages release. Extract the ZIP and copy the contents to the root of the existing repository (not a containing folder). Keep .nojekyll. Replace matching files and preserve subfolders.

## Supabase setup before public launch
This package uses the user's Supabase project reference and public publishable key in account/config.js. Never add a service-role or secret key. Supabase Row Level Security and server functions—not the browser—authorize account data and staff.

In Supabase Dashboard > Authentication > URL Configuration:
- Site URL: https://leavenothingbutechoes.github.io/
- Redirect URLs (add exact URLs):
  - https://leavenothingbutechoes.github.io/account/index.html
  - https://leavenothingbutechoes.github.io/account/reset.html

Keep Email provider enabled and Confirm email enabled. Existing confirmation/reset templates should use the Supabase ConfirmationURL. The browser uses PKCE, so open email links in the same browser and browser profile that initiated the request. No need to turn on Google or Discord authentication. Maintain your configured SMTP settings separately. 
The account requires the previously installed profiles, user_preferences, saved_items, staff_roles, initialize_my_account(), get_my_staff_role(), and has_secure_staff_access() foundations. All client writes remain restricted to own rows.

## What changed
- Main menu has Account links on band, news, shop, tour, gallery and community pages.
- Account pages: email/password signup and login, confirmation, password recovery, display name, preferences, saved music/albums/merchandise, email change, authenticator setup/verification/removal, sign-out.
- Staff console only opens after server-confirmed active staff role and verified MFA. This is an access-controlled foundation, not a content editor or fulfillment system.
- Music hearts and merchandise wishlist sync when logged in. Guest favorites remain local and separate, with no automatic import.
- Founder year updated to 2006; social preview image references the new GitHub domain. The approved cathedral photo, six founders, Echo Sigil, merch, gallery, news and planned discography remain unchanged. Suno profile and Discord link remain unchanged pending new links.
- Ticketing and merchandise order previews remain non-transactional. No checkout, payment collection, admission or actual order is created. Community preferences on Echo Nation remain local; account update preferences are stored in Supabase but mailing is not connected.

## Live testing checklist
1. Visit /account/index.html in a private window. Create your own test account using an email you control and a unique password.
2. Open confirmation in that same browser. Sign in; check that display name and preferences save after reload.
3. Save a track and a product in the public catalog. Confirm both under Saved items; sign out and check that guest favorites are separate.
4. Request password reset, open its link in the same originating browser, set a new password, and sign in again.
5. Enable a TOTP authenticator. Verify then sign out/in and check the authenticator challenge. Keep your recovery method available.
6. Ordinary account must be denied access to /account/staff.html. Staff with active server-assigned role but without verified MFA must also be denied. The authorized staff account with verified MFA must be allowed.
7. Ensure a second test account cannot read or change the first account's data through the database. Review RLS before any public launch.
8. Verify mobile and desktop layouts, titles and favicon, using Ctrl+F5 if cached.

Dependency: official browser Supabase SDK via jsDelivr, pinned at 2.120.1. Live email, redirect, RLS and real sign-in verification must be completed on your deployed site; no credentials or emails have been tested against the live project from this workspace.
