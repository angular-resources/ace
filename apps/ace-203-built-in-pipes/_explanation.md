## Pipes

### Using the built-in pipes

Pipes built in to Angular:
<https://angular.dev/guide/pipes#built-in-pipes>

Using default/built in pipes

Chaining pipes

If AngularJS developers ask what happened to `filter` and
`orderBy`, refer them to this explanation that used to be in the
Angular docs (it is no longer on the current site):

<https://v2.angular.io/docs/ts/latest/guide/pipes.html>:

> Angular doesn't provide pipes for filtering or sorting lists.
> Developers familiar with AngularJS know these as `filter` and
> `orderBy`. There are no equivalents in Angular.
>
> This isn't an oversight. Angular doesn't offer such pipes because they
> perform poorly and prevent aggressive minification.

### When are pipes the right solution?

We generally recommend sparing use of Pipes - most of the time it
makes more sense to manipulate data in to a form suitable for display
before it reaches your Angular template. This enables more rapid
development and easy unit testing.
