### Immutable data with NgRx Store

The previous step showed a trivial app implemented using @ngrx/store to
manage a pair of numbers. Most applications contain more involved state
than a small number of primitives, and storing arrays and/or objects of
state brings greater complexity.

This step shows an app that uses several arrays to manage the overall
state. This app is similar to several other examples that show different
state management techniques.

### Selectors

In the previous step, we retrieved data from the store using the
`select` operator, passing in a function to pluck the data we wanted.
While this works, it doesn't scale well.

NgRx selectors provide advantages over the simple approach by giving us
important features:

- Reusability: We can define each extraction once and use it many times.
- Composability: We can combine selectors to get information with as
  much complexity as necessary.
- Memoization: NgRx will automatically cache the value, so complex
  selections will not be recalculated if the state hasn't changed.
- Testability: NgRx provides hooks for testing our selectors directly
  and for mocking them.
- Type Safety: Memoized selectors know the structure of our state
  hierarchy.

### Managing complexity and boilerplate

In addition to what we have discussed and seen already, there are
numerous libraries both from the NgRx team and outside, which add
additional features or reduce boilerplate.
