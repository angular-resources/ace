#### Effects

From Lance:
@ngrx/effects allow the user to add logic to an @ngrx/store application that involves side effects. Reducers should not have side effects because reducers need to be pure functions (acting only upon the arguments to the function: the current state and the action).

It's not possible (or at least, not easy) to write an incorrect impure function as a reducer that uses a service or http, but this example isn't like that. Because the side effect uses window, which is available globally, the compiler wouldn't prevent the user from putting this logic directly into the reducer.

I looked at using devtools to show that breaking the rule this way would cause trouble (by replaying the actions), but it appears that replaying simply reapplies the result of the state transition, so it doesn't help drive the point home.
