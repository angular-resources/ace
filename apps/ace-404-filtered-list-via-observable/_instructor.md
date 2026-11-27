New concepts:

#### Observable Subject

This is an observable but with the additional ability to
programmatically push data "in the front" so that it flows downstream
in an observable chain.

A future version of Angular is likely to make it possible to consume
user input changes directly as an observable stream; but for now we
must catch the click events and push them into a subject.

#### Combine latest

This combines two observable streams, with a function that receives
the most recent value of both whenever even one changes. Then the
output of that function becomes observable itself.

#### A1 users, what about scope events?

The subject introduced here is the number one way to get scope events
back. A subject basically works the same as they event channel like
the one built into AngularJS 1.

- make a Subject
- put it in a Service
- inject where you need it
- .next() on it to publish
- .subscribe() to receive
