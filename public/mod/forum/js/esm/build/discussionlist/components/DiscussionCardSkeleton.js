import{Card as r}from"@moodle/lms/mod_forum/local/mds/Card";import{jsx as s,jsxs as e}from"react/jsx-runtime";/**
 * Placeholder of a discussion card, shown while the discussion list loads.
 *
 * Used by the loading state of the list (MDL-90433). The layout follows the
 * "Discussion list skeleton" in the loading state design: the title, the author,
 * then the group and the replies. Every block is the same bar and only its size
 * changes, so the bars can be swapped for a shared placeholder (MDL-89193) later.
 *
 * It is hidden from assistive technology: the loading state announces the loading.
 *
 * @module     mod_forum/discussionlist/components/DiscussionCardSkeleton
 * @copyright  2026 Muhammad Arnaldo <muhammad.arnaldo@moodle.com>
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=({size:i})=>s("div",{className:`mod_forum-discussioncard-skeleton-bar mod_forum-discussioncard-skeleton-${i} bg-pulse-grey`});function d(){return s("div",{className:"mod_forum-discussioncard-skeleton","aria-hidden":"true",children:e(r,{children:[s("div",{className:"mod_forum-discussioncard-skeleton-row",children:s(o,{size:"title"})}),e("div",{className:"mod_forum-discussioncard-skeleton-row",children:[s(o,{size:"avatar"}),s(o,{size:"author"})]}),e("div",{className:"mod_forum-discussioncard-skeleton-row mod_forum-discussioncard-skeleton-footer",children:[s(o,{size:"group"}),s(o,{size:"replies"})]})]})})}export{d as default};
