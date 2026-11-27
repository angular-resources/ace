## The async pipe

### Observables as a source of tedium and boilerplate

Used naively, it is easy to end up with a lot of boilerplate code
subscribing and unsubscribing to observables.

### Automatic subscription and unsubscription

The async pipe automatically subscribes and unsubscribes. We find in
substantial, complex projects that nearly all manual subscriptions can
be replaced with this mechanism.
