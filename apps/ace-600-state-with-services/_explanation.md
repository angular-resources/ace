# Sharing state with a Service

State in services is the third of three parts in our state management
series. This is the core of building with angular, stacking together
components into routes, and is much as possible using the built-in facilities
to manage their state. Then adding your own code for additional
state beyond which can be managed in the box.

## Data fields in a Service

The most obvious way to store state and the service is to:

- Put the data in the field of the service
- Inject the service to your components
- Bind the data directly from the service variable onto the template

Unfortunately this technique is not advisable; it requires whole application change detection, and the scales poorly with size. It also doesn't provide any good place to put code that responds to data change.

## Observable data in a Service

However, by putting data in an Observable in a service, the above
problems are alleviated;

- The async pipe can be used to make data binding approximately is easy
- The observable mechanism provides a good place to put code which
  responds to data change
- The changes affirmatively communicated to the underlying Angular
  mechanisms, so that efficient "on push" operation (to be described a
  few steps down) works quickly even in very large applications.
