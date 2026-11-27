## The inject function

### A surprisingly popular feature

The Angular core team had the inject function internally for a long
time, and it was exposed without much fanfare in Angular 14. However,
the community discovered it and got very excited about it, completely
surprising the Angular team.

### Simpler Dependency Injection

The inject function allows a developer to grab a value without using
the constructor. The function cannot be used just anywhere - it can
be used in a constructor or a field declaration, but not after the
constructor phase is done (so, not in an ngOnInit or other method).

Having this capability means that logic which previously needed to
be in the constructor (because of dependency injection) can now be
delegated to other files that are called from the constructor,
without needing the Angular component or service to fetch or pass
the dependencies.

This allows components to focus on building the user's interfaces
instead of needing to know how to get services and other injected
dependencies.
