# Domutils compatibility adapter

The site's older Cheerio and RenderKid selectors import DOM predicates that
Domutils 4 moved out of its entry point. This adapter re-exports those predicates
from DomHandler and delegates the remaining API to the pinned registry release
of Domutils. The site's Node version supports loading the same entry point
from CommonJS and ES modules.

Remove the override once the blog, search, and build error renderer can resolve
the patched Domutils release directly. Regenerate the checked-in archive with
`npm pack ./vendor/domutils-legacy-compat --pack-destination vendor` when changing
this source, then refresh the root lockfile.
