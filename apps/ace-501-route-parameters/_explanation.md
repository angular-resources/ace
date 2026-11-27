### Route-driven observable data loading

Having put the navigational state (pointing to a specific entity) and
the routing system, it is now possible to concisely wire this up to
Observable-based data loading.

#### Component reuse

If only the route parameters change, the existing components (already up
and running) will simply receive new route parameters via the observable
mechanism. This is fast and automatically preserves other
less-explicitly managed aspects of state (such as state in a form the
user is filling in) rather than discarding everything by reloading a
page or re-creating all the components on the page.
