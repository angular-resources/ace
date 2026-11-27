## Infinite Scrolling

This example demonstrates infinite scrolling, using a custom directive and rxjs operations.
As a person scrolls to the bottom of a page, a new set of data is appended to the end
of the current list of data.

Notes on Directives: https://angular.dev/guide/directives

This example is based on the code found at: https://netbasal.com/build-an-infinite-scroll-component-in-angular-a9c16907a94d

In order to observe when a person has reached the bottom of a page of information,
we use an Intersection Observer: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API The observer is set to detect intersections between the element
that the directive is applied to and a defined "trigger" element. When this intersection
occurs, a trigger event is sent from the directive.

When the EmployeesComponent receives the trigger event, it calls next on a Trigger Subject. The subject uses pagination techniques to request a chunk of employees (via the http call in
the EmployeesService). The list of employees received in the request is then piped into two observables, which give us the list of employees and a boolean stating whether there are still data points to be loaded on the server.
