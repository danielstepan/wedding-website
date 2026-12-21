---
name: frontend-design
description: Design, implement, or visually refine websites and web interfaces. Use for art direction, layout, typography, responsive behavior, interaction design, and visual QA. Skip backend-only work, deployment, and routine copy edits.
---

# Frontend design

## Establish the direction

Read the brief, existing UI and project guidance. Identify the audience, the first thing they should notice and the action or information they came for. For a focused change, preserve the surrounding design language and limit the scope.

For a new design, derive a visual idea from the actual content or supplied references. Translate it into specific choices about composition, type, color and imagery. If the brief is open, choose a coherent direction and state the assumption briefly. Keep exploratory alternatives out of the shipped interface.

## Compose with real content

- Establish reading order before adding decoration. Check that the first viewport communicates the purpose and leads naturally into the next section.
- Give typography distinct roles. Test the longest real heading, accented characters and fallback fonts. Adjust text measure and fluid sizing before inserting manual line breaks.
- Use alignment, spacing and contrast to group related material. Reserve cards for genuinely separate items. Remove badges, gradients and repeated panels that add no meaning.
- Build a recognizable detail from the subject, such as a recurring line motif or a deliberate photographic crop. Check the focal point at narrow and wide aspect ratios.
- Reuse the project's components and variables. Keep shared type, spacing and color decisions consistent. Size images for their rendered use and reserve their space during loading.

## Make interactions robust

Choose breakpoints where the content starts to fail. Keep the primary action reachable by touch and keyboard. Use semantic controls, visible focus, readable contrast and clear feedback. Cover relevant empty, pending, error and success states. Respect reduced motion and keep essential content available when animations are disabled.

## Verify the result

For substantial visual work, render the actual page and inspect phone and desktop screenshots. Try a narrow width, an intermediate width near a layout change and enlarged text. Check the first impression and the full scroll for competing focal points, awkward wraps, overflow, clipped controls and lost image subjects.

Exercise changed interactions with keyboard and pointer. Check relevant browser errors and failed assets. Correct the most consequential issue first and inspect the revised result. Report what was tested and any remaining uncertainty. When rendering is unavailable, distinguish code review from visual verification.
