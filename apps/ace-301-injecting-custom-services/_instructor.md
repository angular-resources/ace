#### Using HttpClient from a service

- Show the use of @Injectable() to allow DI in services.
  Explain that any of Angular's decorators (@Component, @Directive)
  make DI possible.

We begin to improve on the previous step by creating a service that
fetches the data, instead of using HttpClient directly from the component.
It's still not perfect, though -- the component has to know how to deal
with a Response object instead of just getting data. We'd like to hide
that entirely (which is what we'll do in the next step).

Note: As of this writing, `providedIn` is still a relatively new
addition to Angular, and it's likely there will be questions about when
to use it vs. the older technique of listing a class in the `providers`
section of a component or a (now-obsolete) ngModule. Here's Angular core team
member Alex Rickabaugh's advice:

[When should I use providedIn when creating a service?](https://www.reddit.com/r/Angular2/comments/8kqdiu/when_should_i_use_providedin_when_creating_a/dzag7q1/)

...you should use it for 99% of the services in your app/library.
There are two exceptional cases where you might not want to use it:

- when you explicitly want the service to be scoped to a lazy
  injector, and not shared across the whole app

- when other services want to `@Optional`-ly inject your service,
  and thus its presence should be controlled by explicitly
  including a particular module.
