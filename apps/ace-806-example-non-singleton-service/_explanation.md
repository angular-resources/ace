## Centralized state management with hierarchical DI

### State in observable in a service

An Angular component can ask to have any parent upward in the hierarchy,
injected via the normal DI mechanism. This can often be considerably
easier than a long bucket brigade of bindings. But it also makes the
relevant components more closely coupled with each other.

This example shows the value of hierarchical dependency injection. We
inject a service which manages state, at the right "level" of the
application. Then all the components inside that level automatically get
the same shared state, while other components get a different state.

This example also shows what we think will be an important truth of
Angular: If your application has more than a trivial amount of state,
the right way to manage it is to either use ngrx/store or similar, or
reinvent ngrx/store or similar.

To illustrate the effect of hierarchical DI, simply move the "providers"
entry which provides the state service to different places in the
component hierarchy:

- Move it to the top to illustrate that the state is then shared
  application wide.

- Move it down to the individual subcomponents to illustrate that the
  state is then no longer even shared among the different parts of a car
  order widget.
