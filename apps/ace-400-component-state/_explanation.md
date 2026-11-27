# Component-local State

Component local state is the first of three parts in our state management
series. This is the core of building with Angular, stacking together
components into routes, and as much as possible using the built-in facilities
to manage their state. Then adding your own code for additional
state beyond which can be managed in the box.

Stepping aside from observables briefly, let's look back to what we
saw when we first put data fields into components: simply keeping the
state of a component, in its fields, then passing that state up or
down using bindings and events.

This approach is actually quite workable in many situations, and is a good default starting point until a more complex needs arrives.

## Suitable uses for component-local state

To help understand that boundary, study the "do" and "don't" examples
here. See that in the positive example, the state is contained quite
locally and passed up and down only a little bit.

## Where component-local state becomes problematic

In the negative example though, the state is passed up and down more
extensively, treating the undesirable "bucket brigade". When you see
this, the code is looking for a more comprehensive state solution,
which we will see later on.
