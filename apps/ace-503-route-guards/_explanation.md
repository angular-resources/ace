## Route Guards

Route guards determine if a user is allowed to navigate from the current
route to a new route. This example demonstrates two of the most
commonly-used guards, CanActivate and CanDeactivate.

### CanActivate

This is the guard typically used to determine if a user is authorized to
access a specific feature of an application. In the example, there's an
AuthService that's a stand-in for a real authentication service, with a
method that returns `true` if the current user is allowed to access the
requested route. (There's no actual authentication happening here; this
is just a stub for the sake the of the demo, and the method always
returns `true` until it's changed in the source code.)

Note: This is a good chance to remind students that code running in a
browser can't offer any real security for an application -- that has to
happen on the backend. "Security" in a web client application is really
more about user experience.

### CanDeactivate

CanDeactivate seems a little strange at first glance -- why would you
want to prevent a user from leaving a route? It makes sense when you
consider that a user might have done something in the current route that
they don't want to lose, like fill out a long, complicated form. Before
the user is allowed to navigate away, it's a good idea to give them a
chance to save their changes, and that's what the CanDeactivate route
guard allows.

## Other route guards

The other guards not demonstrated here, CanActivateChild and CanLoad,
are discussed in the documentation.

Resolve can also be considered a kind of route guard.
