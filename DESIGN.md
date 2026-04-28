# Design System Strategy: The Digital Purist

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Purist."** In the context of CRM data cleaning, the UI must act as a clarifying lens, not an additional layer of clutter. We are moving away from the "standard SaaS dashboard" and toward an editorial, high-end experience that mirrors the precision of a surgical environment.

To break the "template" look, this design system prioritizes **Tonal Depth** over structural rigidity. We utilize intentional asymmetry—such as generous left-aligned display type balanced by expansive whitespace on the right—to create a visual rhythm that feels bespoke. By leveraging a sophisticated grayscale palette with surgical blue accents, we convey an atmosphere of authoritative trust and high-performance utility.

---

### 2. Colors: Tonal Architecture
The palette is built on a foundation of "Cool Greys" and "Technical Blues." We treat color as a functional signal, not a decorative element.

*   **Primary (`#0053db`):** Reserved exclusively for "The Moment of Action." Use this for final confirmations or primary navigation states.
*   **Surface Hierarchy & Nesting:** We reject the flat grid. Instead, we treat the UI as stacked sheets of fine paper.
    *   **Base Layer:** `surface` (#f7f9fb)
    *   **Sectional Depth:** `surface_container_low` (#f0f4f7)
    *   **Interactive Modules:** `surface_container_lowest` (#ffffff)
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts. For example, a data table (on `surface_container_lowest`) sits directly on the page background (`surface`) without a containing border. 
*   **Signature Textures:** For high-value CTAs or hero sections, use a subtle linear gradient from `primary` (#0053db) to `primary_dim` (#0048c1) at a 145-degree angle. This adds a "soul" to the UI that flat hex codes cannot achieve.

---

### 3. Typography: Editorial Authority
We utilize a dual-font strategy to balance character with legibility.

*   **The Display Scale (Manrope):** Used for Headlines (`headline-lg` to `display-lg`). Manrope’s geometric clarity provides a modern, architectural feel. We use a tighter tracking (-0.02em) for display sizes to create a "locked-in" editorial look.
*   **The Interface Scale (Inter):** Used for Title, Body, and Labels. Inter is the workhorse of the system.
    *   **Body-md (0.875rem):** Our standard for data density.
    *   **Label-sm (0.6875rem):** Used for metadata and "micro-copy," always set in Medium or Semi-bold weight to maintain legibility.
*   **Hierarchy through Scale:** Instead of using bold colors to highlight titles, we use the contrast between `display-sm` (Manrope) and `body-md` (Inter) to guide the eye.

---

### 4. Elevation & Depth: The Layering Principle
We convey hierarchy through **Tonal Layering** rather than traditional drop shadows.

*   **Stacking:** A `surface_container_lowest` card placed on a `surface_container_low` background creates a natural "lift." This is the preferred method for creating depth.
*   **Ambient Shadows:** When a floating element (like a dropdown or modal) is required, use a "Cloud Shadow."
    *   **Specs:** `0px 20px 40px rgba(42, 52, 57, 0.06)`. Note the use of `on_surface` (#2a3439) as the shadow tint rather than pure black.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-contrast data visualizations), use the `outline_variant` token at 15% opacity. It should be felt, not seen.
*   **Glassmorphism:** For top-level navigation bars, use `surface` at 80% opacity with a `20px` backdrop-blur. This integrates the navigation into the content, making the tool feel like a single, cohesive unit.

---

### 5. Components: Surgical Precision
All components follow a "Reduced-Radius" philosophy to maintain a professional, technical edge.

*   **Buttons:**
    *   **Primary:** `primary` background, `on_primary` text. Use `xl` (0.75rem) roundedness for a modern, approachable feel.
    *   **Secondary:** `secondary_container` background with `on_secondary_container` text. No border.
*   **Cards & Lists:** Forbid the use of divider lines. Separate list items using `spacing-3` (1rem) and a background shift to `surface_container_low` on hover.
*   **Input Fields:** Use `surface_container_lowest` for the field background. The focus state is signaled by a 2px "Ghost Border" of `primary` at 40% opacity—never a solid, heavy stroke.
*   **Progress Indicators:** In a data-cleaning tool, progress is the core value. Use a thick (8px) track with `surface_container_highest` as the base and a `primary` to `primary_container` gradient for the fill.
*   **Data Badges (Chips):** Use `tertiary_container` for "Neutral/Cleaned" data and `error_container` for "Anomalies." Keep labels in `label-sm` uppercase with +0.05em letter spacing.

---

### 6. Do’s and Don’ts

#### Do:
*   **Use Asymmetric Spacing:** Use `spacing-12` (4rem) for top margins and `spacing-6` (2rem) for side margins to create an editorial layout.
*   **Embrace the Void:** If a page only has three inputs, let them sit in the center of a vast `surface` area. Do not feel the need to "fill" the screen.
*   **Use Tonal Shifts:** Distinguish the sidebar from the main canvas by moving from `surface` to `surface_container_low`.

#### Don’t:
*   **Don't use 1px Dividers:** Use vertical whitespace (referencing the `3` or `4` spacing tokens) to separate content sections.
*   **Don't use Pure Black:** Always use `on_surface` (#2a3439) for text to maintain a high-end, softer contrast.
*   **Don't use "Default" Shadows:** Avoid the muddy, heavy shadows typical of entry-level UI kits. If it looks like a shadow, it’s too dark.
*   **Don't Over-Color:** If the screen feels too blue, revert the tertiary elements to `secondary` (slate) to bring the professional "chill" back to the UI.