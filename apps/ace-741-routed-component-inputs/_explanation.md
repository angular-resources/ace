### Routed Component Inputs

In version 16, Angular added component input binding, which allows
components to get params from the route through inputs instead of
needing to use the ActivatedRoute. The resulting code can often be
much simpler, since the values are available in the Input instead
of in an Observable.

For this to work, we must add `withComponentInputBinding()` to the
`provideRouter()` call in main.ts. Otherwise, this step is a copy
of the route parameters step, with changes in
EmployeeDetailComponent.
