# Instructor Notes

Usually a live code/talk about how promises and observables work
(through the process below) can sufficiently explain promises vs
observables.

- Promises can be shown by wrapping a `setTimeout` call. You can convert
  it to a `setInterval` to show how promises can only handle 1 event.

- Use the `setInterval` that promise couldn't handle to show off
  Observables.

- Explain how Observables don't eagerly perform their functionality
  until `.subscribe` is called.

- Walk through some basic `.pipe` transformations. Explaining this with
  an analogy can typically help.

- Talk through how observables don't act like singletons unless shared.
  Every call of `.subscribe` creates a new instance of work. Sharing
  allows for one observable to have a collection of
  listeners/subscribers.

## Promises

- One-and-done asynchronous functionality
- Using `.then()` to get response data out
- Performs asynchronous work eagerly
- Good for HTTP requests
- Can't handle streams of data/events

## Observables

- Can handle streams of data/events
- Doesn't perform work until `.subscribe` is called
- One instance of work per `.subscribe` call
- Use `.pipe` to transform the stream of events going through the observable
- Use `.share` or `.shareReplay` operators to allow multiple subscriptions to 1 instance of work
