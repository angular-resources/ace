# Services, reactivity, and HTTP

## Dependency injection

### Introducing injection with HTTP

The tough part of this is explaining why dependency injection is a
good idea. People who have used platforms that offer it generally
arrive eager and ready to proceed. Those who have never heard of it
are generally skeptical. They wonder, why should I do this, why should
I care about this? That is the hardest thing to explain in class
quickly.

### Why dependency injection?

- So that someone else writes the code to instantiate all the
  different pieces of an application and wire it up.
- So that dependencies are more easily understood and edited across
  large teams with fewer conflicts.
- So you can swap out different dependencies during testing.

### What can be injected?

The Angular dependency injection system has many services available
out-of-the-box. You can consult the documentation to read about
numerous built-in services. In this example, we use the built-in
HttpClient service to load the list of employees from the JSON Server
API.

Incidentally, parent components are automatically available for
injection. (This should be described elsewhere; it is not a very good
introductory topic.)
