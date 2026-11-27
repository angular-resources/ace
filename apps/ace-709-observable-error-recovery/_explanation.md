### Observable error recovery

TODO Update this text

Show how the observable in poll2() continues to run even as every
other GET request fails. Contrast with poll1(), where the
observable dies immediately after the first bad HTTP GET request.
Even though the error in poll1() is detected and handled, the
observable still stops.

Explain that poll2() keeps executing because it handles the error
via a .catch() in the separate observable "error channel" (to use
Ben Lesh's term) inside getEmployees().

TODO Demonstrate .retry() and .retryWhen() operators

TODO Still need a lot more
