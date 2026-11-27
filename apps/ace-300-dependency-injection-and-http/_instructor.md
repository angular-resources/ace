#### Introduce HTTP and Dependency Injection

This shows a "motivated example" of using DI. The application needs to
fetch data from an API, and that requires using Angular's DI system to
inject HttpClient.

We start off injecting HttpClient directly into the root component of the
application, _but only for this step_ -- by the time this section is
complete, students will understand how to combine DI, services,
observables, RxJS operators, and the async pipe to do HTTP correctly.

- Show the injection of HttpClient into AppComponent, and use this to talk
  about the concept and value of Dependency Injection.

- Emphasize that this is not the end of the story! Subsequent steps will
  introduce several important techniques and refinements.
