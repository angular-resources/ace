# Router State

Router state is the second of three parts in our state management
series. This is the core of building with angular, stacking together
components into routes, and is much as possible using the built-in facilities
to manage their state. Then adding your own code for additional
state beyond which can be managed in the box.

## Route as navigational state

In this example, the use of nested routes for different views of the
data illustrate the idea that the route is the Angular provided tool
for capturing this aspect of navigational state. Using the router for
this is much superior to an ad hoc bit of state for this view
selection:

- Better UI/UX
- More idiomatic
- More concise

### Nested routes

Nested routes are simply additional layers of the same routing
technology. In the example here they are nested only 2 deep, but in a
real application of scale can easily be deeper.

### Routing to components

For those coming from the older AngularJS, the idea of a route
destination as its own top level entity isn't around anymore; instead
you always route to a component (either directly, or as we saw
earlier, via a lazy loading).

### Configuring the router

For a basic explanation of `pathMatch: 'full'`, see
<https://angular.dev/guide/routing/common-router-tasks#setting-up-redirects>.

For a lot more, see
<http://vsavkin.tumblr.com/post/146722301646/angular-router-empty-paths-componentless-routes>.

### HTML5 vs hash routes

New projects should use native HTML 5 routes; but hash-based routes
are still supported for applications which much exist in a server or
integration environment in which the necessary server-side support for
HTML5 routes is unavailable.
