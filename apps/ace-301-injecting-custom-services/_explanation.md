## Creating services

Dependency Injection

- Annotations and Metadata
- Nested injectors
- Scope / lifetime
- Asynchronous / Lazy injection
- Nested DI as a replacement for nested scopes

https://angular.dev/guide/di

Point out something about how this would work in ES5 or ES6.

.NET DI Examples:

- http://www.ninject.org/
- https://blogs.msdn.microsoft.com/webdev/2014/06/17/dependency-injection-in-asp-net-vnext/

### Making a service available for dependency injection

Mark it `@Injectable()`, though this is not always necessary.

### Inject HTTP into a service instead of a component

This is a usually a better practice than directly using HTTP from
components. Among other reasons, this reduces the need for (tedious)
testing of components, shifting the testing to (easier) services.

(For those who remember AngularJS injection, TypeScript metadata
removes the need for positional injection.)
