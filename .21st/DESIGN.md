# E-Library design context

## Product and stack

Digital library portal for students, researchers, librarians, and administrators at partner universities in Crete. The frontend uses HTML, CSS, JavaScript, and jQuery.

## Visual system

- Palette: deep navy navigation, warm white surfaces, blue primary actions, restrained amber highlights.
- Typography: DM Sans for interface copy and Manrope for headings.
- Density: comfortable, with clear groups and compact utility controls.
- Shape and depth: rounded 12–18px cards, subtle borders and shadows, short transitions.
- Themes: complete light and dark palettes, using the existing CSS tokens where possible.
- Icons: Font Awesome icons; do not use emoji as interface icons.

## Product requirements

- Every interface control and system message must be available in Greek and English. Keep book titles, author names, university names, and other proper names in their original form where appropriate.
- Keep browsing, book details, profile, borrowing history, librarian tools, and admin tools responsive at phone, tablet, and desktop sizes.
- Keep navigation, account menus, dialogs, filters, and form actions usable by keyboard with visible focus.
- Handle loading, empty, error, and success states without leaving a blank or stuck screen.
- On My Borrowings, group loans with summary counts, status filters, clear due-date states, and a compact empty state.
- The account menu should offer Profile, My Borrowings, and Logout.

## Component references

- shadcn-style popover menu behavior: https://21st.dev/@shadcnspace/components/dropdown-menu-01
- compact account dropdown: https://21st.dev/@originui/components/dropdown-menu
- borrowing history information grouping: https://21st.dev/@cnippet-dev/components/v-table-12

Use these as interaction and hierarchy references; retain this application's palette and plain HTML/CSS implementation.
